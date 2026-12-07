<script>
  import { tick, untrack } from 'svelte'
  import AlgorithmIcon from '../lib/components/AlgorithmIcon.svelte'
  import AlgorithmTile from '../lib/components/AlgorithmTile.svelte'
  import AppHeader from '../lib/components/AppHeader.svelte'
  import RadarChart from '../lib/components/RadarChart.svelte'
  import TopicFilters from '../lib/components/TopicFilters.svelte'
  import {
    ICONS, createAlgorithm, deleteAlgorithm, getAlgorithm, newAlgorithmDraft, updateAlgorithm,
  } from '../lib/stores/algorithms.js'
  import { navigate } from '../lib/router.js'

  let { id } = $props()
  // The route is keyed by id, so a new visit starts with a fresh draft.
  let draft = $state(untrack(() => {
    const saved = id === null ? newAlgorithmDraft() : getAlgorithm(id)
    return saved ? structuredClone(saved) : null
  }))

  let iconPicker = $state()
  let iconSummary = $state()
  let topicsOpen = $state(false)
  let topicsTrigger = $state()
  let topicsCloseButton = $state()
  let deleteOpen = $state(false)
  let deleteTrigger = $state()
  let cancelButton = $state()
  let deleteButton = $state()

  function confirm(event) {
    event.preventDefault()
    if (!draft?.title.trim()) return

    const fields = {
      title: draft.title.trim(),
      description: draft.description.trim(),
      icon: draft.icon,
      tags: { ...draft.tags },
      topics: { ...draft.topics },
    }
    if (id === null) createAlgorithm(fields)
    else updateAlgorithm(id, fields)
    navigate('/')
  }

  function chooseIcon(icon) {
    draft.icon = icon
    iconPicker.open = false
    iconSummary.focus()
  }

  async function openTopics() {
    topicsOpen = true
    await tick()
    topicsCloseButton?.focus({ preventScroll: true })
  }

  async function closeTopics() {
    topicsOpen = false
    await tick()
    topicsTrigger?.focus({ preventScroll: true })
  }

  function handleTopicsKeys(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeTopics()
    }
    if (event.key === 'Tab') {
      const controls = event.currentTarget.querySelectorAll('button, input')
      const first = controls[0]
      const last = controls[controls.length - 1]
      if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
        event.preventDefault()
        const next = event.shiftKey ? last : first
        next.focus()
      }
    }
  }

  async function openDelete() {
    deleteOpen = true
    await tick()
    cancelButton?.focus({ preventScroll: true })
  }

  async function cancelDelete() {
    deleteOpen = false
    await tick()
    deleteTrigger?.focus({ preventScroll: true })
  }

  function handleDialogKeys(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      cancelDelete()
    }
    if (event.key === 'Tab') {
      event.preventDefault()
      const nextButton = document.activeElement === cancelButton ? deleteButton : cancelButton
      nextButton.focus()
    }
  }

  function remove() {
    deleteAlgorithm(id)
    navigate('/')
  }
</script>

<form onsubmit={confirm} inert={deleteOpen || topicsOpen}>
  <AppHeader prompt={id === null ? 'New Algorithm' : 'Edit Algorithm'}>
    <button type="submit" class="btn btn-primary" disabled={!draft?.title.trim()}>Confirm</button>
  </AppHeader>

  {#if draft}
    <div class="identity">
      <div class="preview" role="group" aria-labelledby="preview-label">
        <h2 id="preview-label" class="field-label">Preview</h2>
        <div class="preview-tile">
          <AlgorithmTile algorithm={draft} />
        </div>
      </div>
      <div class="fields">
        <label for="algorithm-title">Title</label>
        <input id="algorithm-title" bind:value={draft.title} required />

        <label for="algorithm-description">Description</label>
        <input id="algorithm-description" bind:value={draft.description} />

        <span id="icon-label" class="field-label">Icon</span>
        <details bind:this={iconPicker}>
          <summary bind:this={iconSummary} aria-labelledby="icon-label current-icon">
            <span id="current-icon">{draft.icon}</span>
            <AlgorithmIcon name={draft.icon} size={20} />
          </summary>
          <div class="icon-options">
            {#each ICONS as icon}
              <button type="button" aria-pressed={draft.icon === icon} onclick={() => chooseIcon(icon)}>
                <AlgorithmIcon name={icon} size={20} />
                <span>{icon}</span>
              </button>
            {/each}
          </div>
        </details>
      </div>
    </div>

    <div class="controls">
      <RadarChart bind:tags={draft.tags} />
      <button type="button" class="btn btn-secondary topics-trigger" aria-haspopup="dialog"
        bind:this={topicsTrigger} onclick={openTopics}>
        Topics
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 15 6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </div>
  {:else}
    <p class="missing">This algorithm could not be found.</p>
  {/if}

  <div class="footer">
    {#if draft && id !== null}
      <button type="button" class="btn btn-secondary delete-trigger" aria-label="Delete algorithm"
        bind:this={deleteTrigger} onclick={openDelete}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5" />
        </svg>
      </button>
    {/if}
    <button type="button" class="btn btn-secondary home-button" onclick={() => navigate('/')}>Home</button>
  </div>
</form>

{#if draft && topicsOpen}
  <div class="overlay sheet-overlay">
    <button type="button" class="sheet-backdrop" aria-label="Close Topics"
      tabindex="-1" onclick={closeTopics}></button>
    <dialog open class="topics-sheet" aria-modal="true" aria-labelledby="topics-heading"
      onkeydown={handleTopicsKeys}>
      <header class="sheet-header">
        <h2 id="topics-heading">Topics</h2>
        <button type="button" class="btn btn-secondary" bind:this={topicsCloseButton} onclick={closeTopics}>Close</button>
      </header>
      <div class="sheet-content">
        <TopicFilters bind:topics={draft.topics} />
      </div>
    </dialog>
  </div>
{/if}

{#if deleteOpen}
  <div class="overlay">
    <dialog open aria-modal="true" aria-labelledby="delete-heading" aria-describedby="delete-message"
      onkeydown={handleDialogKeys}>
      <h2 id="delete-heading">Delete algorithm?</h2>
      <p id="delete-message">“{getAlgorithm(id)?.title}” will be removed from Home. This cannot be undone.</p>
      <div class="dialog-actions">
        <button type="button" class="btn btn-secondary" bind:this={cancelButton} onclick={cancelDelete}>Cancel</button>
        <button type="button" class="btn btn-danger" bind:this={deleteButton} onclick={remove}>Delete</button>
      </div>
    </dialog>
  </div>
{/if}

<style>
  form {
    display: flex;
    flex: 1;
    flex-direction: column;
  }

  .identity {
    display: grid;
    grid-template-columns: calc((100% - var(--tile-gap)) / 2) minmax(0, 1fr);
    gap: 0.125rem;
  }

  .preview {
    align-self: center;
  }

  .preview-tile {
    height: var(--tile-height);
    transform: scale(0.88);
    transform-origin: left center;
  }

  .fields {
    display: grid;
    gap: 0.25rem;
    margin-inline-start: -0.125rem;
  }

  label, .field-label {
    font-size: 0.875rem;
    font-weight: 600;
  }

  input, summary, .icon-options {
    min-width: 0;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    background: var(--surface);
  }

  input, summary {
    min-height: 2.5rem;
    padding: 0.35rem 0.55rem;
  }

  input {
    margin-bottom: 0.25rem;
  }

  details {
    position: relative;
  }

  summary {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    cursor: pointer;
    font-size: 0.875rem;
  }

  summary span {
    margin-right: auto;
    text-transform: capitalize;
  }

  summary::after {
    content: '▾';
  }

  .icon-options {
    position: absolute;
    z-index: 1;
    inset-inline: 0;
    top: calc(100% + 0.25rem);
    display: grid;
    max-height: 11rem;
    overflow-y: auto;
    padding: 0.25rem;
    box-shadow: var(--shadow);
  }

  .icon-options button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 2.5rem;
    padding: 0.25rem 0.5rem;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    cursor: pointer;
    text-transform: capitalize;
  }

  .icon-options button:hover, .icon-options button[aria-pressed='true'] {
    background: var(--accent-soft);
    color: var(--accent-strong);
  }

  .controls {
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: space-evenly;
    gap: 0.75rem;
    padding-top: 1.25rem;
  }
  .topics-trigger {
    align-self: center;
    min-width: 10rem;
  }

  .missing {
    margin-top: 1.25rem;
  }

  .footer {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: auto;
    padding: 1.5rem 0 1rem;
  }

  .home-button {
    min-width: min(12rem, 60%);
  }

  .delete-trigger {
    position: absolute;
    left: 0;
    bottom: 1rem;
    padding-inline: 0.7rem;
    min-height: 44px;
    color: var(--danger);
  }

  .overlay {
    position: fixed;
    z-index: 3;
    inset: var(--modal-inset, 0px);
    border-radius: var(--screen-radius, 0px);
    display: grid;
    place-items: center;
    padding: 1rem;
    background: rgb(29 27 36 / 55%);
  }

  dialog {
    position: static;
    width: min(100%, 22rem);
    padding: 1.25rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
    color: var(--text);
    box-shadow: var(--shadow-lg);
  }

  dialog p {
    margin-top: 0.5rem;
    color: var(--text-muted);
    overflow-wrap: anywhere;
  }

  .sheet-overlay {
    align-items: end;
    justify-items: stretch;
    overflow: hidden;
    padding: 0;
  }

  .sheet-backdrop {
    position: absolute;
    inset: 0;
    border: 0;
    background: transparent;
  }

  .topics-sheet {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%;
    max-height: min(82dvh, 100%);
    margin: 0;
    padding: 0;
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    animation: slide-up 0.2s ease-out;
  }

  .sheet-header {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: space-between;
    padding: 0.75rem 1.25rem;
    border-bottom: 1px solid var(--border);
  }

  .sheet-content {
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 1rem 1.25rem max(1rem, env(safe-area-inset-bottom));
  }

  :global(html:has(dialog.topics-sheet[open])) {
    overflow: hidden;
  }

  @keyframes slide-up {
    from { transform: translateY(100%); }
  }

  .dialog-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    margin-top: 1rem;
  }
</style>

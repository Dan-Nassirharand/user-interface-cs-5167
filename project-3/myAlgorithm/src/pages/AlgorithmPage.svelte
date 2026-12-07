<script>
  // Minimal draft integration for Person 3's controls. Person 2 owns the rest
  // of this editor, including title/description/icon fields, creation and deletion.
  import { untrack } from 'svelte'
  import AppHeader from '../lib/components/AppHeader.svelte'
  import AlgorithmTile from '../lib/components/AlgorithmTile.svelte'
  import RadarChart from '../lib/components/RadarChart.svelte'
  import TopicFilters from '../lib/components/TopicFilters.svelte'
  import { getAlgorithm, newAlgorithmDraft, updateAlgorithm } from '../lib/stores/algorithms.js'
  import { navigate } from '../lib/router.js'

  let { id } = $props()
  // App.svelte keys this page by id, so each visit starts with a fresh copy.
  let draft = $state(untrack(() => {
    const saved = id === null ? newAlgorithmDraft() : getAlgorithm(id)
    return saved ? structuredClone(saved) : null
  }))

  function confirm() {
    if (!draft || id === null) return
    updateAlgorithm(id, { tags: { ...draft.tags }, topics: { ...draft.topics } })
    navigate('/')
  }
</script>

<AppHeader prompt={id === null ? 'New Algorithm' : 'Edit Algorithm'}>
  <button type="button" class="btn btn-primary" disabled={!draft || id === null} onclick={confirm}>Confirm</button>
</AppHeader>

{#if draft}
  <div class="preview">
    <AlgorithmTile algorithm={draft} />
  </div>
  {#if id === null}
    <p class="todo">New algorithm details are coming soon. To save preferences now, customize an existing algorithm from Home.</p>
  {/if}
  <div class="controls">
    <RadarChart bind:tags={draft.tags} />
    <TopicFilters bind:topics={draft.topics} />
  </div>
{:else}
  <p class="todo">This algorithm doesn't exist. It may have been deleted.</p>
{/if}

<div class="footer">
  <button type="button" class="btn btn-secondary" onclick={() => navigate('/')}>Home</button>
</div>

<style>
  .preview {
    width: 50%;
  }
  .controls {
    margin-top: 1.5rem;
  }
  .todo {
    margin-top: 1.5rem;
    color: var(--text-muted);
  }
  .footer {
    display: flex;
    justify-content: center;
    margin-top: 2rem;
  }
</style>

<script>
  // Home page: the logo, the "What do you want to see?" prompt, and the saved algorithms.
  import RobotLogo from '../lib/components/RobotLogo.svelte'
  import AlgorithmCard from '../lib/components/AlgorithmCard.svelte'
  import { algorithms, createAlgorithm } from '../lib/stores/algorithms.js'
  import { promptToAlgorithm } from '../lib/promptToAlgorithm.js'
  import { navigate } from '../lib/router.js'

  const VIEW_KEY = 'myAlgorithm.homeView'
  const VIEWS = [
    { value: 'large', label: 'Large cards' },
    { value: 'medium', label: 'Medium cards' },
    { value: 'small', label: 'List' },
  ]
  const SUGGESTIONS = [
    'Something funny and short',
    'Learn something new about science',
    'Calm videos to wind down before bed',
    'Hype workout music',
  ]

  let prompt = $state('')
  let view = $state(localStorage.getItem(VIEW_KEY) ?? 'large')

  $effect(() => {
    localStorage.setItem(VIEW_KEY, view)
  })

  function create(text) {
    const trimmed = text.trim()
    if (!trimmed) return
    const id = createAlgorithm(promptToAlgorithm(trimmed))
    navigate(`/algorithm/${encodeURIComponent(id)}`)
  }

  function onSubmit(event) {
    event.preventDefault()
    create(prompt)
  }
</script>

<section class="hero">
  <div class="logo">
    <RobotLogo size={96} />
  </div>
  <h1>What do you want to see?</h1>
  <p class="subtitle">Describe your mood or the content you want, and we'll build an algorithm for it.</p>

  <form onsubmit={onSubmit}>
    <label for="prompt" class="visually-hidden">Describe what you want to see</label>
    <input
      id="prompt"
      type="text"
      placeholder="e.g. funny short videos, no AI content"
      autocomplete="off"
      bind:value={prompt}
    />
    <button type="submit" disabled={!prompt.trim()} aria-label="Create algorithm">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  </form>

  <ul class="suggestions" aria-label="Suggestions">
    {#each SUGGESTIONS as suggestion}
      <li><button type="button" onclick={() => create(suggestion)}>{suggestion}</button></li>
    {/each}
  </ul>
</section>

<section class="saved" id="my-algorithms" aria-labelledby="saved-title">
  <div class="saved-header">
    <h2 id="saved-title">My algorithms <span class="count">{$algorithms.length}</span></h2>
    <div class="view-toggle" role="group" aria-label="Card size">
      {#each VIEWS as v}
        <button
          type="button"
          aria-pressed={view === v.value}
          aria-label={v.label}
          title={v.label}
          onclick={() => (view = v.value)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            {#if v.value === 'large'}
              <rect x="4" y="4" width="16" height="16" rx="2" />
            {:else if v.value === 'medium'}
              <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
              <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
              <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
              <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
            {:else}
              <path d="M4 6h16M4 12h16M4 18h16" />
            {/if}
          </svg>
        </button>
      {/each}
    </div>
  </div>

  {#if $algorithms.length}
    <ul class="cards {view}">
      {#each $algorithms as algorithm (algorithm.id)}
        <li><AlgorithmCard {algorithm} size={view} /></li>
      {/each}
    </ul>
  {:else}
    <div class="empty">
      <p>You have no saved algorithms yet.</p>
      <p>Type what you want to see above, or tap <strong>+</strong> below to start from scratch.</p>
    </div>
  {/if}
</section>

<style>
  .hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 2rem 0 2.5rem;
  }
  .logo {
    display: grid;
    place-items: center;
    width: 140px;
    height: 140px;
    margin-bottom: 1.25rem;
    border-radius: 50%;
    color: var(--accent);
    background: var(--accent-soft);
  }
  h1 {
    font-size: 1.75rem;
    line-height: 1.2;
  }
  .subtitle {
    margin-top: 0.5rem;
    color: var(--text-muted);
    font-size: 0.95rem;
  }

  form {
    display: flex;
    width: 100%;
    margin-top: 1.5rem;
    padding: 0.3rem 0.3rem 0.3rem 1.1rem;
    border: 2px solid var(--border);
    border-radius: 999px;
    background: var(--surface);
    box-shadow: var(--shadow);
  }
  form:focus-within {
    border-color: var(--accent);
  }
  input {
    flex: 1;
    min-width: 0;
    border: none;
    background: none;
    outline: none;
    font-size: 1rem;
  }
  form button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    border: none;
    border-radius: 50%;
    color: #fff;
    background: var(--accent-gradient);
    cursor: pointer;
  }
  form button:disabled {
    background: var(--border);
    cursor: not-allowed;
  }

  .suggestions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
    margin: 1rem 0 0;
    padding: 0;
    list-style: none;
  }
  .suggestions button {
    padding: 0.35rem 0.85rem;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--surface);
    color: var(--text-muted);
    font-size: 0.85rem;
    cursor: pointer;
  }
  .suggestions button:hover {
    color: var(--accent-strong);
    border-color: var(--accent);
    background: var(--accent-soft);
  }

  .saved {
    scroll-margin-top: 4rem;
  }
  .saved-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.9rem;
  }
  h2 {
    font-size: 1.2rem;
  }
  .count {
    margin-left: 0.25rem;
    color: var(--text-muted);
    font-weight: 500;
  }

  .view-toggle {
    display: flex;
    padding: 0.2rem;
    border-radius: var(--radius-sm);
    background: var(--surface-muted);
  }
  .view-toggle button {
    display: grid;
    place-items: center;
    width: 34px;
    height: 30px;
    border: none;
    border-radius: 6px;
    background: none;
    color: var(--text-muted);
    cursor: pointer;
  }
  .view-toggle button[aria-pressed='true'] {
    background: var(--surface);
    color: var(--accent);
    box-shadow: var(--shadow);
  }

  .cards {
    display: grid;
    gap: 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .cards.medium {
    grid-template-columns: 1fr 1fr;
  }
  .cards.small {
    gap: 0.4rem;
  }

  .empty {
    padding: 2rem 1rem;
    text-align: center;
    color: var(--text-muted);
    border: 2px dashed var(--border);
    border-radius: var(--radius);
  }
</style>

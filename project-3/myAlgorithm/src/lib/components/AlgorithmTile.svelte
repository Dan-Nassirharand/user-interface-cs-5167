<script>
  // An algorithm tile: title, icon and short description (final home sketch).
  // On the home page it is a button that selects the algorithm. Without onclick it is a plain
  // tile, which the per-algorithm page can use as its live preview.
  import AlgorithmIcon from './AlgorithmIcon.svelte'

  let { algorithm, selected = false, onclick = undefined } = $props()
</script>

{#snippet content()}
  {#if selected}
    <span class="check" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12l5 5 9-10" />
      </svg>
    </span>
  {/if}
  <span class="title">{algorithm.title || 'Untitled'}</span>
  <span class="icon"><AlgorithmIcon name={algorithm.icon} size={30} /></span>
  <span class="description">{algorithm.description}</span>
{/snippet}

{#if onclick}
  <button type="button" class="tile interactive" class:selected aria-pressed={selected} {onclick}>
    {@render content()}
  </button>
{:else}
  <div class="tile" class:selected>
    {@render content()}
  </div>
{/if}

<style>
  .tile {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    width: 100%;
    height: 100%;
    min-height: 8.5rem;
    padding: 0.85rem 0.6rem;
    text-align: center;
    color: var(--text);
    background: var(--surface);
    border: 2px solid var(--border);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    font: inherit;
  }
  .interactive {
    cursor: pointer;
    transition:
      border-color 0.15s,
      transform 0.15s;
  }
  .interactive:hover {
    border-color: var(--accent-muted);
  }
  .interactive:active {
    transform: scale(0.97);
  }
  .selected,
  .selected:hover {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }

  .check {
    position: absolute;
    top: 0.45rem;
    right: 0.45rem;
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    color: #fff;
    background: var(--accent);
    animation: pop 0.2s ease-out;
  }
  @keyframes pop {
    from {
      transform: scale(0.4);
      opacity: 0;
    }
  }

  .title {
    font-weight: 700;
    font-size: 0.95rem;
    line-height: 1.25;
    /* Leave room for the check mark, and keep long titles to two lines. */
    padding: 0 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    overflow-wrap: anywhere;
  }
  .icon {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border-radius: var(--radius-sm);
    color: var(--accent);
    background: var(--accent-soft);
    transition:
      background 0.15s,
      color 0.15s;
  }
  .selected .icon {
    color: #fff;
    background: var(--accent);
  }
  .description {
    color: var(--text-muted);
    font-size: 0.8rem;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    overflow-wrap: anywhere;
  }
</style>

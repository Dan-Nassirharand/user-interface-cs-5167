<script>
  import { TOPICS, DEFAULT_TOPICS } from '../stores/algorithms.js'

  // Bind this to an editable draft. Saving remains the parent page's responsibility.
  let { topics = $bindable({ ...DEFAULT_TOPICS }) } = $props()
  const id = $props.id()
  let expanded = $state(false)

  function valueFor(topic) {
    const value = topics?.[topic]
    return Number.isFinite(value) ? Math.round(Math.max(-100, Math.min(100, value))) : 0
  }

  function signed(value) {
    return value > 0 ? `+${value}` : String(value)
  }

  function preference(value) {
    if (value === -100) return 'Completely filter out'
    if (value === 100) return 'Strongly prefer'
    if (value < 0) return 'Filter out'
    if (value > 0) return 'Prefer'
    return 'Neutral'
  }

  function updateTopic(topic, event) {
    topics = { ...topics, [topic]: event.currentTarget.valueAsNumber }
  }
</script>

<section class="topic-filters" aria-label="Topic filters">
  <button
    type="button"
    class="btn btn-secondary topics-button"
    aria-expanded={expanded}
    aria-controls="{id}-panel"
    onclick={() => (expanded = !expanded)}
  >
    Topics
    <svg class:expanded width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>

  <div id="{id}-panel" class="topics-panel" hidden={!expanded}>
    <p class="hint" id="{id}-hint">Move left to filter out, or right to prefer.</p>

    {#each TOPICS as topic, index (topic)}
      {@const value = valueFor(topic)}
      <div class="topic-row">
        <div class="topic-label">
          <label for="{id}-topic-{index}">{topic}</label>
          <output for="{id}-topic-{index}" aria-live="off">
            {signed(value)} · {preference(value)}
          </output>
        </div>
        <input
          id="{id}-topic-{index}"
          type="range"
          min="-100"
          max="100"
          step="1"
          {value}
          style:--progress="{(value + 100) / 2}%"
          aria-describedby="{id}-hint"
          aria-valuetext="{signed(value)}: {preference(value)}"
          oninput={(event) => updateTopic(topic, event)}
        />
      </div>
    {/each}
  </div>
</section>

<style>
  .topic-filters {
    --track-height: 6px;
    --thumb-size: 18px;
    width: 100%;
  }

  .topics-button {
    display: flex;
    min-width: 10rem;
    min-height: 44px;
    margin: 0 auto;
  }

  .topics-button svg {
    flex: none;
    transition: transform 0.15s;
  }

  .topics-button svg.expanded {
    transform: rotate(180deg);
  }

  .topics-panel {
    margin-top: 0.75rem;
    padding: 0.875rem 1rem 0.5rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    background: var(--surface);
    box-shadow: var(--shadow);
  }

  .topic-label {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.125rem 0.5rem;
    /* Whole-pixel row spacing also keeps the tracks aligned at common display scales. */
    line-height: 20px;
  }

  .hint {
    margin: 0 0 0.75rem;
    color: var(--text-muted);
    font-size: 0.9rem;
    line-height: 20px;
  }

  label {
    font-weight: 600;
    font-size: 0.9rem;
  }

  output {
    color: var(--text-muted);
    font-size: 0.8rem;
    font-variant-numeric: tabular-nums;
  }

  input[type='range'] {
    -webkit-appearance: none;
    appearance: none;
    display: block;
    width: 100%;
    min-width: 0;
    height: 44px;
    /* Bring the track closer to its label while retaining the 44px input target. */
    margin: -8px 0 0;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: transparent;
    cursor: pointer;
    touch-action: pan-y;
  }

  /* Style the native controls explicitly so pressed and dragged thumbs stay
     solid purple, with no browser-provided white border, grip or color change. */
  input[type='range']::-webkit-slider-runnable-track {
    box-sizing: border-box;
    height: var(--track-height);
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: linear-gradient(to right,
      var(--accent) 0 var(--progress),
      var(--surface-muted) var(--progress) 100%);
    box-shadow: none;
  }

  input[type='range']::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    box-sizing: border-box;
    width: var(--thumb-size);
    height: var(--thumb-size);
    margin-top: calc((var(--track-height) - var(--thumb-size)) / 2);
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: none;
  }

  input[type='range']::-moz-range-track {
    box-sizing: border-box;
    height: var(--track-height);
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: var(--surface-muted);
    box-shadow: none;
  }

  input[type='range']::-moz-range-progress {
    box-sizing: border-box;
    height: var(--track-height);
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: var(--accent);
    box-shadow: none;
  }

  input[type='range']::-moz-range-thumb {
    box-sizing: border-box;
    width: var(--thumb-size);
    height: var(--thumb-size);
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: none;
  }

  input[type='range']:focus:not(:focus-visible) {
    outline: none;
  }
</style>

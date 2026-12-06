<script>
  // One saved algorithm. Sizes from the 10+10 sketches:
  //   large  - title, description, topics and a preview of every setting
  //   medium - title and description
  //   small  - one row of a list
  import { SETTINGS } from '../stores/algorithms.js'

  let { algorithm, size = 'large' } = $props()

  let href = $derived(`#/algorithm/${encodeURIComponent(algorithm.id)}`)
</script>

<a class="card {size}" {href}>
  <div class="heading">
    <h3>{algorithm.title}</h3>
    {#if algorithm.blockAI && size !== 'small'}
      <span class="badge" title="AI-generated content is hidden">No AI</span>
    {/if}
  </div>

  {#if algorithm.description}
    <p class="description">{algorithm.description}</p>
  {/if}

  {#if size === 'large'}
    {#if algorithm.topics.length}
      <ul class="topics" aria-label="Topics">
        {#each algorithm.topics as topic}
          <li>{topic}</li>
        {/each}
      </ul>
    {/if}

    <dl class="settings">
      {#each SETTINGS as s}
        {@const value = algorithm.settings[s.key]}
        <div class="setting">
          <dt>{s.label}</dt>
          <dd>
            <span class="bar" aria-hidden="true"><span style:width="{value}%"></span></span>
            <span class="value">{value > 60 ? s.maxLabel : value < 40 ? s.minLabel : 'Balanced'}</span>
          </dd>
        </div>
      {/each}
    </dl>
  {/if}
</a>

<style>
  .card {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    color: inherit;
    text-decoration: none;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    transition:
      transform 0.15s,
      box-shadow 0.15s;
  }
  .card:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }

  .large {
    padding: 1.1rem;
  }
  .medium {
    padding: 0.9rem;
    min-height: 7.5rem;
  }
  .small {
    flex-direction: row;
    align-items: baseline;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    border-radius: var(--radius-sm);
    box-shadow: none;
  }
  .small:hover {
    transform: none;
    background: var(--surface-muted);
  }

  .heading {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 0.5rem;
  }
  h3 {
    font-size: 1.05rem;
    line-height: 1.3;
  }
  .small h3 {
    font-size: 0.95rem;
    flex-shrink: 0;
  }

  .badge {
    flex-shrink: 0;
    font-size: 0.7rem;
    font-weight: 600;
    padding: 0.1rem 0.5rem;
    border-radius: 999px;
    color: var(--accent-strong);
    background: var(--accent-soft);
  }

  .description {
    color: var(--text-muted);
    font-size: 0.9rem;
  }
  .medium .description {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .small .description {
    flex: 1;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 0.85rem;
  }

  .topics {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .topics li {
    font-size: 0.75rem;
    padding: 0.15rem 0.6rem;
    border-radius: 999px;
    background: var(--surface-muted);
  }

  .settings {
    display: grid;
    gap: 0.3rem;
    margin: 0.25rem 0 0;
  }
  .setting {
    display: grid;
    grid-template-columns: 5.5rem 1fr;
    align-items: center;
    font-size: 0.78rem;
  }
  dt {
    color: var(--text-muted);
  }
  dd {
    display: grid;
    grid-template-columns: 1fr 6.5rem;
    align-items: center;
    gap: 0.5rem;
    margin: 0;
  }
  .bar {
    height: 6px;
    border-radius: 999px;
    background: var(--surface-muted);
    overflow: hidden;
  }
  .bar span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--accent-gradient);
  }
  .value {
    color: var(--text-muted);
  }
</style>

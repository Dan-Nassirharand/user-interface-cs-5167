<script>
  // Placeholder for Person 2's per-algorithm page (settings, live preview, save/delete).
  // Person 3's radar chart and topic filters go here too.
  import { algorithms } from '../lib/stores/algorithms.js'

  let { id } = $props()
  let algorithm = $derived($algorithms.find((a) => a.id === id))
</script>

{#if algorithm}
  <h1>{algorithm.title}</h1>
  <p>{algorithm.description}</p>
  <pre>{JSON.stringify(algorithm, null, 2)}</pre>
{:else}
  <h1>Algorithm not found</h1>
  <a href="#/">Back to home</a>
{/if}

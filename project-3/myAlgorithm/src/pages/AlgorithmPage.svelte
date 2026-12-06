<script>
  // Placeholder for the per-algorithm page (Person 2), shown for both
  //   #/algorithm/new  (id is null: create a new algorithm)
  //   #/algorithm/<id> (edit an existing one)
  // Person 3's radar chart (TAGS) and Topics sliders (TOPICS) go on this page too.
  // See design/data-model.md for the functions to save and delete.
  import AppHeader from '../lib/components/AppHeader.svelte'
  import AlgorithmTile from '../lib/components/AlgorithmTile.svelte'
  import { algorithms, newAlgorithmDraft } from '../lib/stores/algorithms.js'
  import { navigate } from '../lib/router.js'

  let { id } = $props()
  let algorithm = $derived(id === null ? newAlgorithmDraft() : $algorithms.find((a) => a.id === id))
</script>

<AppHeader prompt={id === null ? 'New Algorithm' : 'Edit Algorithm'}>
  <button type="button" class="btn btn-primary" disabled>Confirm</button>
</AppHeader>

{#if algorithm}
  <div class="preview">
    <AlgorithmTile {algorithm} />
  </div>
  <p class="todo">The editor for this algorithm is coming soon.</p>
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

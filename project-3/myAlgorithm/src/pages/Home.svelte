<script>
  // Home page (final home sketch): pick today's algorithm from pages of tiles, then
  // Create a new one or Customize the selected one.
  import AppHeader from '../lib/components/AppHeader.svelte'
  import AlgorithmTile from '../lib/components/AlgorithmTile.svelte'
  import { algorithms, selectedId, selectAlgorithm } from '../lib/stores/algorithms.js'
  import { navigate } from '../lib/router.js'

  const PER_PAGE = 6 // 2 columns x 3 rows

  let pager = $state()
  let currentPage = $state(0)

  let pages = $derived(
    Array.from({ length: Math.ceil($algorithms.length / PER_PAGE) }, (_, i) =>
      $algorithms.slice(i * PER_PAGE, (i + 1) * PER_PAGE),
    ),
  )
  let selected = $derived($algorithms.find((a) => a.id === $selectedId))

  // Open on the page that holds the selected algorithm.
  $effect(() => {
    const index = $algorithms.findIndex((a) => a.id === $selectedId)
    if (index >= PER_PAGE && pager) goToPage(Math.floor(index / PER_PAGE), 'instant')
  })

  function onScroll() {
    currentPage = Math.round(pager.scrollLeft / pager.clientWidth)
  }

  function goToPage(i, behavior = 'smooth') {
    pager.scrollTo({ left: i * pager.clientWidth, behavior })
    currentPage = i
  }

  // Mouse dragging, so pages can be swiped on a laptop too. Touch screens and trackpads
  // already swipe through the browser's own scrolling.
  let drag = null
  let dragging = $state(false)
  let justDragged = false
  const DRAG_START = 6 // px moved before a press counts as a drag instead of a tap
  const PAGE_TURN = 50 // px dragged to move to the next page

  function onPointerDown(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    drag = { id: event.pointerId, x: event.clientX, left: pager.scrollLeft, page: currentPage }
  }

  function onPointerMove(event) {
    if (!drag || event.pointerId !== drag.id) return
    const dx = event.clientX - drag.x
    if (!dragging && Math.abs(dx) > DRAG_START) {
      dragging = true
      pager.setPointerCapture(event.pointerId)
    }
    if (dragging) pager.scrollLeft = drag.left - dx
  }

  function onPointerUp(event) {
    if (!drag || event.pointerId !== drag.id) return
    if (dragging) {
      const dx = event.clientX - drag.x
      const step = dx < -PAGE_TURN ? 1 : dx > PAGE_TURN ? -1 : 0
      dragging = false
      goToPage(Math.min(Math.max(drag.page + step, 0), pages.length - 1))
      // The click that ends a drag must not select the tile under the pointer.
      justDragged = true
      setTimeout(() => (justDragged = false))
    }
    drag = null
  }

  function onKeydown(event) {
    if (event.key === 'ArrowRight' && currentPage < pages.length - 1) goToPage(currentPage + 1)
    if (event.key === 'ArrowLeft' && currentPage > 0) goToPage(currentPage - 1)
  }
</script>

<AppHeader prompt="Which algorithm today?">
  <button type="button" class="btn btn-primary" onclick={() => navigate('/algorithm/new')}>
    Create
  </button>
</AppHeader>

{#if $algorithms.length}
  <!-- A scrollable region can take focus so keyboard users can page with the arrow keys. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
  <div
    class="pager"
    bind:this={pager}
    class:dragging
    onscroll={onScroll}
    onkeydown={onKeydown}
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    onpointercancel={onPointerUp}
    tabindex="0"
    role="region"
    aria-label="Saved algorithms. Use the arrow keys or swipe to see more."
  >
    {#each pages as page, i}
      <ul class="page" aria-label="Page {i + 1} of {pages.length}">
        {#each page as algorithm (algorithm.id)}
          <li>
            <AlgorithmTile
              {algorithm}
              selected={algorithm.id === $selectedId}
              onclick={() => justDragged || selectAlgorithm(algorithm.id)}
            />
          </li>
        {/each}
      </ul>
    {/each}
  </div>

  {#if pages.length > 1}
    <div class="dots">
      {#each pages as _, i}
        <button
          type="button"
          class="dot"
          aria-label="Page {i + 1}"
          aria-current={i === currentPage ? 'true' : undefined}
          onclick={() => goToPage(i)}
        ></button>
      {/each}
    </div>
  {/if}
{:else}
  <div class="empty">
    <p>You have no saved algorithms yet.</p>
    <p>Tap <strong>Create</strong> to make your first one.</p>
  </div>
{/if}

<div class="footer">
  <button
    type="button"
    class="btn btn-secondary customize"
    disabled={!selected}
    onclick={() => navigate(`/algorithm/${encodeURIComponent(selected.id)}`)}
  >
    Customize
  </button>
  <p class="hint" aria-live="polite">
    {#if selected}
      Using <strong>{selected.title}</strong>
    {:else if $algorithms.length}
      Tap an algorithm to select it
    {/if}
  </p>
</div>

<style>
  .pager {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    /* Each page has 6px of padding so the selection ring is not clipped; this cancels it out. */
    margin: -6px;
  }
  .pager.dragging {
    scroll-snap-type: none;
    cursor: grabbing;
    user-select: none;
  }
  .pager::-webkit-scrollbar {
    display: none;
  }
  .page {
    flex: 0 0 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: repeat(3, auto);
    align-content: start;
    gap: 0.8rem;
    margin: 0;
    padding: 6px;
    list-style: none;
    scroll-snap-align: start;
  }

  .dots {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 1rem;
  }
  .dot {
    width: 10px;
    height: 10px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: var(--border);
    cursor: pointer;
    transition:
      width 0.2s,
      background 0.2s;
  }
  .dot[aria-current='true'] {
    width: 24px;
    border-radius: 999px;
    background: var(--accent);
  }

  .empty {
    padding: 3rem 1rem;
    text-align: center;
    color: var(--text-muted);
    border: 2px dashed var(--border);
    border-radius: var(--radius);
  }

  .footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    margin-top: 1.5rem;
  }
  .customize {
    min-width: 12rem;
  }
  .hint {
    min-height: 1.5em;
    color: var(--text-muted);
    font-size: 0.9rem;
  }
</style>

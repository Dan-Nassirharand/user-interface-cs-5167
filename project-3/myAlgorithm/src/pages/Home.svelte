<script>
  import { untrack } from 'svelte'
  import { flip } from 'svelte/animate'
  import { on } from 'svelte/events'
  // Home page (final home sketch): pick today's algorithm from pages of tiles, then
  // Create a new one or Customize the selected one.
  import AppHeader from '../lib/components/AppHeader.svelte'
  import AlgorithmTile from '../lib/components/AlgorithmTile.svelte'
  import { algorithms, moveAlgorithm, reorderAlgorithms, selectedId, selectAlgorithm } from '../lib/stores/algorithms.js'
  import { navigate } from '../lib/router.js'

  const PER_PAGE = 6 // 2 columns x 3 rows

  let pager = $state()
  let currentPage = $state(0)

  let selected = $derived($algorithms.find((a) => a.id === $selectedId))

  // Open on the page that holds the selected algorithm.
  $effect(() => {
    const id = $selectedId
    const index = untrack(() => $algorithms.findIndex((a) => a.id === id))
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
  let movingId = $state(null)
  let movingAlgorithm = $derived($algorithms.find((algorithm) => algorithm.id === movingId))
  let dragPreview = $state(null)
  let dropPosition = $state(null)
  let displayedAlgorithms = $derived(dropPosition === null
    ? $algorithms
    : reorderAlgorithms($algorithms, movingId, dropPosition))
  let pages = $derived(
    Array.from({ length: Math.ceil(displayedAlgorithms.length / PER_PAGE) }, (_, i) =>
      displayedAlgorithms.slice(i * PER_PAGE, (i + 1) * PER_PAGE),
    ),
  )
  let holdTimer
  let edgeTimer
  let edgeDirection = 0
  let stopTouchScroll
  let justDragged = false
  const HOLD_DELAY = 450
  const EDGE_WIDTH = 24
  const EDGE_DELAY = 450
  const DRAG_START = 6 // px moved before a press counts as a drag instead of a tap
  const PAGE_TURN = 50 // px dragged to move to the next page
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

  $effect(() => () => {
    clearTimeout(holdTimer)
    clearTimeout(edgeTimer)
    stopTouchScroll?.()
  })

  function onPointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return
    const tile = event.target.closest('[data-algorithm]')
    drag = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      left: pager.scrollLeft, page: currentPage,
    }
    if (!tile) return
    if (event.pointerType === 'touch') {
      // Touch events keep their original target even when it moves to another page.
      stopTouchScroll = on(event.target, 'touchmove', (event) => {
        if (movingId && event.cancelable) event.preventDefault()
      }, { passive: false })
    }

    holdTimer = setTimeout(() => {
      const bounds = tile.getBoundingClientRect()
      dragPreview = {
        width: bounds.width,
        height: bounds.height,
        x: bounds.left,
        y: bounds.top,
        offsetX: event.clientX - bounds.left,
        offsetY: event.clientY - bounds.top,
      }
      movingId = tile.dataset.algorithm
      dropPosition = Number(tile.dataset.position)
      pager.setPointerCapture(event.pointerId)
    }, HOLD_DELAY)
  }

  function slotAt(x, y) {
    if (!pager.contains(document.elementFromPoint(x, y))) return null
    const page = pager.children[currentPage]
    const bounds = page.getBoundingClientRect()
    const localX = x - bounds.left
    const localY = y - bounds.top
    // Layout offsets stay anchored to the grid while the tiles animate between slots.
    const index = Array.from(page.children).findIndex((slot) =>
      localX >= slot.offsetLeft && localX < slot.offsetLeft + slot.offsetWidth &&
      localY >= slot.offsetTop && localY < slot.offsetTop + slot.offsetHeight,
    )
    return index < 0 ? null : currentPage * PER_PAGE + index
  }

  function queueEdgeTurn(x, y) {
    const bounds = pager.getBoundingClientRect()
    let direction = 0
    if (y >= bounds.top && y <= bounds.bottom) {
      if (x >= bounds.left && x < bounds.left + EDGE_WIDTH) direction = -1
      if (x <= bounds.right && x > bounds.right - EDGE_WIDTH) direction = 1
    }
    if (direction === edgeDirection) return

    clearTimeout(edgeTimer)
    edgeDirection = direction
    const nextPage = currentPage + direction
    if (!direction || nextPage < 0 || nextPage >= pages.length) return

    edgeTimer = setTimeout(() => {
      goToPage(nextPage, 'instant')
      const position = slotAt(dragPreview.x + dragPreview.offsetX, dragPreview.y + dragPreview.offsetY)
      if (position !== null) dropPosition = position
    }, EDGE_DELAY)
  }

  function onPointerMove(event) {
    if (!drag || event.pointerId !== drag.id) return
    if (movingId) {
      dragPreview.x = event.clientX - dragPreview.offsetX
      dragPreview.y = event.clientY - dragPreview.offsetY
      const hit = document.elementFromPoint(event.clientX, event.clientY)
      const dot = hit?.closest('[data-page]')
      if (dot) goToPage(Number(dot.dataset.page), 'instant')
      queueEdgeTurn(event.clientX, event.clientY)
      const position = slotAt(event.clientX, event.clientY)
      if (position !== null) dropPosition = position
      return
    }

    const dx = event.clientX - drag.x
    const dy = event.clientY - drag.y
    if (Math.hypot(dx, dy) > DRAG_START) clearTimeout(holdTimer)
    if (event.pointerType !== 'mouse') return
    if (!dragging && Math.abs(dx) > DRAG_START && Math.abs(dx) > Math.abs(dy)) {
      dragging = true
      pager.setPointerCapture(event.pointerId)
    }
    if (dragging) pager.scrollLeft = drag.left - dx
  }

  function onPointerUp(event) {
    if (!drag || event.pointerId !== drag.id) return
    clearTimeout(holdTimer)
    clearTimeout(edgeTimer)
    edgeDirection = 0
    stopTouchScroll?.()
    stopTouchScroll = undefined
    const canceled = event.type === 'pointercancel'
    if (movingId && !canceled) {
      const position = slotAt(event.clientX, event.clientY)
      if (position !== null) moveAlgorithm(movingId, position)
    } else if (dragging && !canceled) {
      const dx = event.clientX - drag.x
      const step = dx < -PAGE_TURN ? 1 : dx > PAGE_TURN ? -1 : 0
      goToPage(Math.min(Math.max(drag.page + step, 0), pages.length - 1))
    }
    if (movingId || dragging) {
      // The click that ends a drag must not select the tile under the pointer.
      justDragged = true
      setTimeout(() => (justDragged = false))
    }
    movingId = null
    dragPreview = null
    dropPosition = null
    dragging = false
    drag = null
  }

  function onContextMenu(event) {
    if (drag && event.target.closest('[data-algorithm]')) event.preventDefault()
  }

  function showDragPreview(element) {
    element.showPopover()
  }

  function onKeydown(event) {
    if (event.key === 'ArrowRight' && currentPage < pages.length - 1) goToPage(currentPage + 1)
    if (event.key === 'ArrowLeft' && currentPage > 0) goToPage(currentPage - 1)
  }
</script>

<svelte:window onpointerup={onPointerUp} onpointercancel={onPointerUp} />

{#if movingAlgorithm && dragPreview}
  <div
    class="drag-preview"
    popover="manual"
    aria-hidden="true"
    use:showDragPreview
    style:left="{dragPreview.x}px"
    style:top="{dragPreview.y}px"
    style:width="{dragPreview.width}px"
    style:height="{dragPreview.height}px"
  >
    <AlgorithmTile algorithm={movingAlgorithm} selected={movingId === $selectedId} />
  </div>
{/if}

<AppHeader>
  <button type="button" class="btn btn-primary" onclick={() => navigate('/algorithm/new')}>
    Create
  </button>
</AppHeader>

<section class="intro" aria-labelledby="home-title">
  <h1 id="home-title">Which algorithm today?</h1>
  <p class="hint" aria-live="polite">
    {#if selected}
      Using <strong>{selected.title}</strong>
    {:else if $algorithms.length}
      Tap an algorithm to select it
    {/if}
  </p>
</section>

{#if $algorithms.length}
  <!-- A scrollable region can take focus so keyboard users can page with the arrow keys. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
  <div
    class="pager"
    bind:this={pager}
    class:dragging
    class:reordering={movingId !== null}
    onscroll={onScroll}
    onkeydown={onKeydown}
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerleave={() => clearTimeout(holdTimer)}
    oncontextmenu={onContextMenu}
    tabindex="0"
    role="region"
    aria-label="Saved algorithms. Swipe or use the arrow keys to see more. Press and hold a tile to reorder."
  >
    {#each pages as page, i}
      <ul class="page" aria-label="Page {i + 1} of {pages.length}">
        {#each page as algorithm, j (algorithm.id)}
          <li
            data-algorithm={algorithm.id}
            data-position={i * PER_PAGE + j}
            class:destination={movingId === algorithm.id}
            aria-hidden={movingId === algorithm.id ? 'true' : undefined}
            animate:flip={{ duration: reducedMotion.matches ? 0 : 160 }}
          >
            <AlgorithmTile
              {algorithm}
              selected={algorithm.id === $selectedId}
              onclick={() => justDragged || selectAlgorithm(algorithm.id === $selectedId ? null : algorithm.id)}
            />
          </li>
        {/each}
        {#each Array(PER_PAGE - page.length) as _}
          <li aria-hidden="true"></li>
        {/each}
      </ul>
    {/each}
  </div>

{:else}
  <div class="empty">
    <p>You have no saved algorithms yet.</p>
    <p>Tap <strong>Create</strong> to make your first one.</p>
  </div>
{/if}

<div class="footer">
  {#if pages.length > 1}
    <div class="dots">
      {#each pages as _, i}
        <button
          type="button"
          class="dot"
          data-page={i}
          aria-label="Page {i + 1}"
          aria-current={i === currentPage ? 'true' : undefined}
          onclick={() => goToPage(i)}
        ></button>
      {/each}
    </div>
  {/if}
  <button
    type="button"
    class="btn btn-secondary customize"
    disabled={!selected}
    onclick={() => navigate(`/algorithm/${encodeURIComponent(selected.id)}`)}
  >
    Customize
  </button>
</div>

<style>
  .pager {
    display: flex;
    flex-shrink: 0;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    user-select: none;
    -webkit-touch-callout: none;
    scrollbar-width: none;
    /* Each page has 6px of padding so the selection ring is not clipped; this cancels it out. */
    margin: -6px;
  }
  .pager.reordering, .reordering :global(button) {
    cursor: grabbing;
  }
  .drag-preview {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--radius);
    background: transparent;
    box-shadow: var(--shadow-lg);
    overflow: visible;
    pointer-events: none;
    scale: 1.04;
  }
  .destination {
    background: var(--accent-soft);
    border-radius: var(--radius);
    outline: 2px dashed var(--accent-muted);
    outline-offset: -2px;
  }
  .destination :global(button) {
    visibility: hidden;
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
    position: relative;
    flex: 0 0 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: var(--tile-height);
    align-content: start;
    gap: var(--tile-gap);
    margin: 0;
    padding: 6px;
    list-style: none;
    scroll-snap-align: start;
  }

  .dots {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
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
    position: sticky;
    bottom: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    margin-top: auto;
    padding: 1rem 0;
    background: var(--bg);
  }
  .customize {
    min-width: 12rem;
  }
  .intro {
    display: grid;
    gap: 0.375rem;
    padding-top: 0.875rem;
    margin-bottom: auto;
    padding-bottom: 1rem;
  }
  .intro h1 {
    font-size: 1.6rem;
    line-height: 1.2;
  }
  .hint {
    color: var(--text-muted);
    font-size: 0.9rem;
    text-align: start;
  }
  .hint:empty {
    display: none;
  }
</style>

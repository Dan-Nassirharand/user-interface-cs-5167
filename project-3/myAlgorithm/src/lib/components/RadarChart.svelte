<script>
  import { TAGS, DEFAULT_TAGS } from '../stores/algorithms.js'

  // Only edit the parent's draft. The page decides when to save it.
  let { tags = $bindable({ ...DEFAULT_TAGS }) } = $props()
  const id = $props.id()
  const center = { x: 200, y: 144 }
  const radius = 104
  const levels = [25, 50, 75, 100]
  const axes = TAGS.map((tag, index) => {
    const angle = (index * 2 * Math.PI) / TAGS.length - Math.PI / 2
    return { ...tag, x: Math.cos(angle), y: Math.sin(angle) }
  })

  let svg = $state()
  let dragging = $state(null)
  let pointerId = null

  function pointerPosition(event) {
    const matrix = svg?.getScreenCTM()
    return matrix ? new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse()) : null
  }

  function valueFor(key) {
    const value = tags?.[key]
    return Number.isFinite(value) ? Math.round(Math.max(0, Math.min(100, value))) : DEFAULT_TAGS[key]
  }

  function point(axis, value) {
    return {
      x: center.x + axis.x * radius * value / 100,
      y: center.y + axis.y * radius * value / 100,
    }
  }

  function polygon(valueForAxis) {
    return axes.map((axis) => {
      const p = point(axis, valueForAxis(axis))
      return `${p.x},${p.y}`
    }).join(' ')
  }

  function update(key, value) {
    tags = { ...tags, [key]: Math.round(Math.max(0, Math.min(100, value))) }
  }

  function move(event, axis) {
    // Convert viewport pixels to SVG coordinates, including the responsive scale.
    const p = pointerPosition(event)
    if (!p) return
    const distance = (p.x - center.x) * axis.x + (p.y - center.y) * axis.y
    update(axis.key, distance / radius * 100)
  }

  function startDrag(event, axis) {
    if (pointerId !== null || !event.isPrimary || event.button !== 0) return
    event.preventDefault()
    // Generous touch targets can overlap. Always give the nearest visible dot
    // priority over the SVG paint order, while keeping axis taps available.
    const p = pointerPosition(event)
    if (!p) return
    let nearestDistance = Infinity
    for (const candidate of axes) {
      const node = point(candidate, valueFor(candidate.key))
      const distance = Math.hypot(p.x - node.x, p.y - node.y)
      if (distance < 14 && distance < nearestDistance) {
        axis = candidate
        nearestDistance = distance
      }
    }
    svg.querySelector(`[data-tag="${axis.key}"]`)?.focus({ preventScroll: true })
    event.currentTarget.setPointerCapture(event.pointerId)
    pointerId = event.pointerId
    dragging = axis.key
    move(event, axis)
  }

  function drag(event) {
    if (event.pointerId === pointerId) {
      const axis = axes.find((candidate) => candidate.key === dragging)
      if (axis) move(event, axis)
    }
  }

  function stopDrag(event) {
    if (event.pointerId !== pointerId) return
    pointerId = null
    dragging = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  function onKeydown(event, axis) {
    const value = valueFor(axis.key)
    const next = {
      ArrowUp: value + 1,
      ArrowRight: value + 1,
      ArrowDown: value - 1,
      ArrowLeft: value - 1,
      PageUp: value + 10,
      PageDown: value - 10,
      Home: 0,
      End: 100,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    update(axis.key, next)
  }
</script>

<section class="radar-chart" aria-label="Content preferences">
  <svg bind:this={svg} viewBox="0 0 400 302" role="group" aria-label="Content preference radar chart">
    <g class="grid" aria-hidden="true">
      {#each levels as level}
        <polygon points={polygon(() => level)} />
      {/each}
      {#each axes as axis}
        {@const end = point(axis, 100)}
        <line x1={center.x} y1={center.y} x2={end.x} y2={end.y} />
      {/each}
    </g>

    <polygon class="preferences" points={polygon((axis) => valueFor(axis.key))} aria-hidden="true" />

    {#each axes as axis (axis.key)}
      {@const value = valueFor(axis.key)}
      {@const node = point(axis, value)}
      {@const end = point(axis, 100)}
      {@const label = point(axis, 128)}
      <g
        class="tag-control"
        data-tag={axis.key}
        class:dragging={dragging === axis.key}
        role="slider"
        tabindex="0"
        aria-label={axis.label}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={value}
        aria-valuetext="{value} out of 100"
        aria-describedby="{id}-keys"
        onpointerdown={(event) => startDrag(event, axis)}
        onpointermove={drag}
        onpointerup={stopDrag}
        onpointercancel={stopDrag}
        onlostpointercapture={stopDrag}
        onkeydown={(event) => onKeydown(event, axis)}
      >
        <!-- Tapping an axis also sets its value, so zero-valued dots can be separated. -->
        <line class="axis-target" x1={center.x} y1={center.y} x2={end.x} y2={end.y} />
        <circle class="touch-target" cx={node.x} cy={node.y} r="26" />
        <circle class="focus-ring" cx={node.x} cy={node.y} r="14" />
        <circle class="node" cx={node.x} cy={node.y} r="8" />
        <text
          x={label.x}
          y={label.y}
          text-anchor={axis.x > 0.8 ? 'start' : axis.x < -0.8 ? 'end' : 'middle'}
          aria-hidden="true"
        >
          <tspan>{axis.label}</tspan>
          <tspan class="value" x={label.x} dy="18">{value}%</tspan>
        </text>
      </g>
    {/each}
  </svg>

  <p class="visually-hidden" id="{id}-keys">
    Drag a dot or tap its axis. Use Tab and arrow keys to adjust.
    Values range from 0 (less) to 100 (more). Page Up and Page Down change by 10.
    Home sets 0; End sets 100. New adjusts familiar versus new content; Long adjusts content length.
  </p>
</section>

<style>
  .radar-chart {
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
  }
  svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }
  .grid {
    fill: none;
    stroke: var(--accent-muted);
    stroke-width: 1.5;
  }
  .preferences {
    fill: var(--accent-muted);
    fill-opacity: 0.45;
    stroke: var(--accent);
    stroke-width: 4;
    stroke-linejoin: round;
    pointer-events: none;
  }
  .tag-control {
    cursor: grab;
    touch-action: none;
    user-select: none;
  }
  .tag-control.dragging {
    cursor: grabbing;
  }
  .axis-target {
    stroke: transparent;
    stroke-width: 20;
    pointer-events: stroke;
  }
  .touch-target {
    fill: transparent;
  }
  .node {
    fill: var(--accent);
  }
  .focus-ring {
    fill: var(--accent-soft);
    stroke: var(--accent-strong);
    stroke-width: 2;
    opacity: 0;
    pointer-events: none;
  }
  .tag-control:focus,
  .tag-control:focus-visible {
    outline: none;
  }
  .tag-control:focus-visible .focus-ring,
  .tag-control.dragging .focus-ring {
    opacity: 1;
  }
  text {
    fill: var(--accent-strong);
    font-size: 16px;
    font-weight: 600;
  }
  .value {
    fill: var(--text-muted);
    font-size: 13px;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
  }
</style>

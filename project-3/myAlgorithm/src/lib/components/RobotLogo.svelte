<script>
  // The MyAlgorithm robot: two antennas, bracket sides, a "-" eye, a "+" eye and a smile.
  let { size = 48, label = 'MyAlgorithm logo' } = $props()
</script>

<svg
  width={size}
  height={size}
  viewBox="0 0 64 64"
  role="img"
  aria-label={label}
  fill="none"
  stroke="currentColor"
  stroke-width="3.5"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <!-- antennas -->
  <path d="M24 18 L19 7" />
  <circle cx="19" cy="6" r="2.5" fill="currentColor" />
  <path d="M40 18 L45 7" />
  <circle cx="45" cy="6" r="2.5" fill="currentColor" />
  <!-- bracket sides -->
  <path d="M18 18 H10 V54 H18" />
  <path d="M46 18 H54 V54 H46" />
  <!-- eyes: minus and plus -->
  <path d="M20 32 H28" />
  <path d="M36 32 H44 M40 28 V36" />
  <!-- smile -->
  <path d="M26 43 Q32 48 38 43" />
</svg>

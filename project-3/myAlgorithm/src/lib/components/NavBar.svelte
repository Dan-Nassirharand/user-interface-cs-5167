<script>
  // Pill-shaped bottom navigation (from the 10+10 sketches), shown on every page.
  import { path, navigate } from '../router.js'
  import { createAlgorithm } from '../stores/algorithms.js'

  function newAlgorithm() {
    navigate(`/algorithm/${encodeURIComponent(createAlgorithm())}`)
  }

  // Goes home, then scrolls to the saved algorithms once the home page has rendered.
  function goToSaved(event) {
    event.preventDefault()
    navigate('/')
    setTimeout(() => document.getElementById('my-algorithms')?.scrollIntoView({ behavior: 'smooth' }), 50)
  }
</script>

<nav aria-label="Main">
  <a href="#/" class="item" aria-current={$path === '/' ? 'page' : undefined}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
    </svg>
    <span>Home</span>
  </a>
  <button type="button" class="create" onclick={newAlgorithm} aria-label="New algorithm">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  </button>
  <a href="#/" class="item" onclick={goToSaved}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
    <span>Saved</span>
  </a>
</nav>

<style>
  nav {
    position: fixed;
    bottom: 1rem;
    left: 50%;
    z-index: 10;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 1.75rem;
    padding: 0.4rem 1.5rem;
    border-radius: 999px;
    background: var(--text);
    color: #fff;
    box-shadow: var(--shadow-lg);
  }
  .item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.1rem;
    color: rgb(255 255 255 / 65%);
    text-decoration: none;
    font-size: 0.7rem;
  }
  .item:hover,
  .item[aria-current='page'] {
    color: #fff;
  }
  .create {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    border: none;
    border-radius: 50%;
    background: var(--accent-gradient);
    color: #fff;
    cursor: pointer;
    transition: transform 0.15s;
  }
  .create:hover {
    transform: scale(1.08);
  }
</style>

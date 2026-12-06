<script>
  // Header shown on every page. It slides away when scrolling down and comes back when
  // scrolling up, so it does not take space from the content (from the 10+10 sketches).
  import RobotLogo from './RobotLogo.svelte'
  import { resetToSamples } from '../stores/algorithms.js'
  import { navigate } from '../router.js'

  let hidden = $state(false)
  let lastY = 0
  let dialog

  function onScroll() {
    const y = window.scrollY
    hidden = y > lastY && y > 80
    lastY = y
  }

  function reset() {
    if (confirm('Replace all of your algorithms with the three sample algorithms?')) {
      resetToSamples()
      dialog.close()
      navigate('/')
    }
  }
</script>

<svelte:window onscroll={onScroll} />

<header class:hidden>
  <a class="brand" href="#/" aria-label="MyAlgorithm home">
    <RobotLogo size={28} label="" />
    <span>MyAlgorithm</span>
  </a>
  <button type="button" class="icon-button" aria-label="Settings" onclick={() => dialog.showModal()}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  </button>
</header>

<dialog bind:this={dialog} aria-labelledby="settings-title">
  <h2 id="settings-title">Settings</h2>
  <p>Your algorithms are saved in this browser only.</p>
  <div class="actions">
    <button type="button" class="danger" onclick={reset}>Reset to sample algorithms</button>
    <button type="button" class="secondary" onclick={() => dialog.close()}>Close</button>
  </div>
</dialog>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 480px;
    margin: 0 auto;
    padding: 0.6rem 1rem;
    background: rgb(250 249 252 / 92%);
    backdrop-filter: blur(8px);
    transition: transform 0.25s;
  }
  header.hidden {
    transform: translateY(-100%);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--text);
    text-decoration: none;
    font-weight: 700;
    font-size: 1.1rem;
  }

  .icon-button {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border: none;
    border-radius: 50%;
    background: none;
    color: var(--text-muted);
    cursor: pointer;
  }
  .icon-button:hover {
    background: var(--surface-muted);
    color: var(--text);
  }

  dialog {
    width: min(90vw, 360px);
    border: none;
    border-radius: var(--radius-lg);
    padding: 1.5rem;
    box-shadow: var(--shadow-lg);
  }
  dialog::backdrop {
    background: rgb(29 27 36 / 40%);
  }
  dialog h2 {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
  }
  dialog p {
    color: var(--text-muted);
    font-size: 0.9rem;
  }
  .actions {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-top: 1.25rem;
  }
  .actions button {
    padding: 0.6rem 1rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    cursor: pointer;
  }
  .danger {
    color: var(--danger);
    background: var(--surface);
  }
  .secondary {
    background: var(--surface-muted);
  }
</style>

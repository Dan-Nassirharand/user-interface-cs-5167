<script>
  import { path, matchRoute } from './lib/router.js'
  import Home from './pages/Home.svelte'
  import AlgorithmPage from './pages/AlgorithmPage.svelte'

  let route = $derived(matchRoute($path))
  let screen = $state()

  // Start each page at the top. On a computer the page scrolls inside the phone frame.
  $effect(() => {
    $path
    window.scrollTo(0, 0)
    if (screen) screen.scrollTop = 0
  })
</script>

<!-- My Algorithm is a mobile interface. On a phone it fills the screen; on a computer it is
     shown inside a phone frame (see the styles below). -->
<div class="device">
  <div class="screen" bind:this={screen}>
    <main>
      {#if route.name === 'home'}
        <Home />
      {:else if route.name === 'algorithm'}
        {#key route.params.id}
          <AlgorithmPage id={route.params.id} />
        {/key}
      {:else}
        <section class="not-found">
          <h1>Page not found</h1>
          <a href="#/">Back to home</a>
        </section>
      {/if}
    </main>
  </div>
</div>

<style>
  main {
    max-width: 480px;
    margin: 0 auto;
    padding: 0 1rem 2rem;
  }
  .not-found {
    text-align: center;
    padding-top: 4rem;
  }

  /* Phone frame on screens that are wide and tall enough to show it. */
  @media (min-width: 640px) and (min-height: 640px) {
    :global(body) {
      display: grid;
      place-items: center;
      min-height: 100vh;
      background:
        radial-gradient(circle at 30% 20%, var(--accent-soft), transparent 60%),
        var(--surface-muted);
    }

    .device {
      position: relative;
      width: 414px;
      height: min(860px, calc(100vh - 48px));
      padding: 12px;
      border-radius: 56px;
      background: #17151c;
      box-shadow:
        0 0 0 2px #3a3642,
        0 30px 80px rgb(29 27 36 / 35%);
    }
    /* Camera cutout at the top of the screen. */
    .device::before {
      content: '';
      position: absolute;
      top: 24px;
      left: 50%;
      z-index: 2;
      width: 96px;
      height: 28px;
      border-radius: 999px;
      background: #17151c;
      transform: translateX(-50%);
    }

    .screen {
      height: 100%;
      overflow-y: auto;
      border-radius: 44px;
      background: var(--bg);
      scrollbar-width: none;
      /* Makes position: fixed elements (such as popups) stay inside the phone screen. */
      transform: translateZ(0);
    }
    .screen::-webkit-scrollbar {
      display: none;
    }

    main {
      padding-top: 2.25rem;
    }
  }
</style>

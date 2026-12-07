<script>
  import { path, matchRoute } from './lib/router.js'
  import AlgorithmIcon from './lib/components/AlgorithmIcon.svelte'
  import { algorithms, selectedId } from './lib/stores/algorithms.js'
  import Home from './pages/Home.svelte'
  import AlgorithmPage from './pages/AlgorithmPage.svelte'

  let route = $derived(matchRoute($path))
  let selected = $derived($algorithms.find((algorithm) => algorithm.id === $selectedId))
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
<div class="device" class:has-footer={route.name === 'home' || route.name === 'algorithm'}>
  <div class="island" class:expanded={!!selected} aria-hidden="true">
    {#if selected}
      <span class="island-icon"><AlgorithmIcon name={selected.icon} size={16} /></span>
    {/if}
  </div>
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
    padding: 0 clamp(1.125rem, 6vw, 1.5rem) 2rem;
  }
  .screen,
  .has-footer main {
    min-height: 99dvh;
  }
  .has-footer main {
    display: flex;
    flex-direction: column;
    padding-bottom: 0;
  }
  .not-found {
    text-align: center;
    padding-top: 4rem;
  }
  .island {
    display: none;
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
      --modal-inset: 12px;
      --screen-radius: 44px;
      position: relative;
      width: 414px;
      height: min(860px, calc(100vh - 48px));
      padding: var(--modal-inset);
      border-radius: 56px;
      background: #17151c;
      box-shadow:
        0 0 0 2px #3a3642,
        0 30px 80px rgb(29 27 36 / 35%);
      /* Anchor fixed overlays to the frame instead of its scrolling content. */
      transform: translateZ(0);
    }
    /* Expand horizontally around the center of the camera cutout. */
    .island {
      position: absolute;
      top: 24px;
      left: 50%;
      z-index: 2;
      width: 96px;
      height: 28px;
      display: flex;
      align-items: center;
      border-radius: 999px;
      background: #17151c;
      color: var(--accent-muted);
      pointer-events: none;
      transform: translateX(-50%);
      transition: width 0.2s ease;
    }

    .island.expanded {
      width: 144px;
    }

    .island-icon {
      display: grid;
      place-items: center;
      width: 24px;
      margin-left: 4px;
    }

    .screen {
      height: 100%;
      min-height: 0;
      overflow-y: auto;
      border-radius: var(--screen-radius);
      background: var(--bg);
      scrollbar-width: none;
    }
    .has-footer main {
      min-height: 100%;
    }
    .screen:has(:global(dialog[open])) {
      overflow-y: hidden;
    }
    .screen::-webkit-scrollbar {
      display: none;
    }

    main {
      padding-top: 2.25rem;
    }
  }
</style>

<script>
  import { path, matchRoute } from './lib/router.js'
  import AppHeader from './lib/components/AppHeader.svelte'
  import NavBar from './lib/components/NavBar.svelte'
  import Home from './pages/Home.svelte'
  import AlgorithmPage from './pages/AlgorithmPage.svelte'

  let route = $derived(matchRoute($path))

  // Start each page at the top.
  $effect(() => {
    $path
    window.scrollTo(0, 0)
  })
</script>

<AppHeader />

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

<NavBar />

<style>
  main {
    max-width: 480px;
    margin: 0 auto;
    padding: 0 1rem 7rem;
  }
  .not-found {
    text-align: center;
    padding-top: 4rem;
  }
</style>

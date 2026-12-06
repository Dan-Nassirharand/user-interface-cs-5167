<script>
  // Header from the final sketches: logo and name, one action button on the right
  // (Create on Home, Confirm on the per-algorithm page), and a prompt line underneath.
  import RobotLogo from './RobotLogo.svelte'

  let { prompt, children } = $props()
</script>

<header>
  <div class="bar">
    <a class="brand" href="#/" aria-label="My Algorithm home">
      <RobotLogo size={30} label="" />
      <span>My Algorithm</span>
    </a>
    {@render children?.()}
  </div>
  {#if prompt}
    <h1 class="prompt">{prompt}</h1>
  {/if}
</header>

<style>
  header {
    padding: 0.9rem 0 1rem;
  }
  .bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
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
  .brand :global(svg) {
    color: var(--accent);
  }
  .prompt {
    margin-top: 1rem;
    font-size: 1.6rem;
    line-height: 1.2;
  }
</style>

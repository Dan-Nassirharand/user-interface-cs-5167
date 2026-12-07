# My Algorithm: Shared Data and Routing

All algorithm data lives in one Svelte store. Every page reads and writes through it, so the
home page, the per-algorithm page, the radar chart and the topics always show the same data.
The data follows the [final sketches](./sketching.md#final-sketches).

- Store: `myAlgorithm/src/lib/stores/algorithms.js`
- Router: `myAlgorithm/src/lib/router.js`

Data is saved to `localStorage` automatically, so it survives a page refresh. Eight sample
algorithms are loaded the first time the app opens, so the home page has two pages to swipe.

## The algorithm object

```js
{
  id: 'sample-fun-fast',          // string, unique. New ones get a random UUID.
  title: 'Fun & Fast',            // string
  description: 'Short, funny clips', // string, a few words (it must fit on a tile)
  icon: 'smile',                  // one of ICONS
  tags: {                         // radar chart values, 0 (none) to 100 (a lot)
    funny: 90,
    long: 10,
    new: 60,                      // new vs. familiar content (requirement 2)
    informative: 15,
    romance: 20,
  },
  topics: {                       // -100 (filter out) to 0 (neutral) to 100 (prefer)
    Political: -100,
    AI: -100,                     // filtering out AI content (soft requirement 995)
    '18+': 0,
    Fragrance: 0,
    Sports: 0,
    Gaming: 40,
    Music: 0,
    Cooking: 0,
  },
  createdAt: 1764950400000,       // number, ms timestamp (set by the store)
  updatedAt: 1764950400000,       // number, ms timestamp (set by the store)
}
```

## What the store exports

| Export | What it is |
|---|---|
| `algorithms` | Writable store holding the array of algorithms, in display order. Read it in a component with `$algorithms`. |
| `selectedId` | Writable store holding the id of the algorithm selected on the home page, or `null`. |
| `TAGS` | Array of `{ key, label }`. **Use this for the radar chart's axes** instead of hard-coding them. |
| `TOPICS` | Array of topic names. **Use this for the Topics dropdown.** |
| `ICONS` | Array of icon names. **Use this for the icon dropdown**, and draw each with `AlgorithmIcon.svelte`. |
| `DEFAULT_TAGS`, `DEFAULT_TOPICS` | Every tag at 50, every topic at 0. |
| `newAlgorithmDraft()` | An unsaved algorithm with default values, to start the create page from. |
| `getAlgorithm(id)` | Returns one algorithm, or `undefined`. |
| `createAlgorithm(fields)` | Saves a new algorithm, selects it and returns its new `id`. Any field left out gets a default. |
| `updateAlgorithm(id, changes)` | Saves changes. `tags` and `topics` are merged key by key, so `{ tags: { funny: 70 } }` changes only Funny. |
| `deleteAlgorithm(id)` | Removes an algorithm. If it was selected, nothing is selected afterwards. |
| `selectAlgorithm(id)` | Selects an algorithm. Pass `null` to clear the selection. |
| `moveAlgorithm(id, position)` | Moves an algorithm to a zero-based position in the saved list. A drop in an unused slot on the final page moves it to the end. |
| `resetToSamples()` | Puts the eight sample algorithms back (handy for demos and testing). |

## Shared components and styles

| File | Use it for |
|---|---|
| `src/lib/components/AppHeader.svelte` | The header on every page: logo, a prompt line, and one action button passed as children. |
| `src/lib/components/AlgorithmTile.svelte` | An algorithm tile. With `onclick` it is a button (home page); without, a plain tile, for the **live preview** on the per-algorithm page. |
| `src/lib/components/AlgorithmIcon.svelte` | Draws an icon from `ICONS`: `<AlgorithmIcon name="book" size={24} />` |
| `src/app.css` | Colors, sizes and shadows as CSS variables, and the button classes `btn btn-primary`, `btn btn-secondary` and `btn btn-danger`. |

### Phone frame

On a computer, the whole app is shown inside a phone frame (`App.svelte`), and pages scroll
inside the frame, not the browser window. Keep this in mind for:

- **Popups** (such as the delete confirmation): anchor the fixed overlay to the phone frame
  using `inset: var(--modal-inset, 0px)`. On mobile it covers the viewport. The frame stays in
  place when the content scrolls. A dialog opened with `showModal()` would cover the whole
  browser window on desktop.
- **Scrolling from code**: scroll the element, not `window`.

Example of the per-algorithm page using these:

```svelte
<script>
  import AppHeader from '../lib/components/AppHeader.svelte'
  import AlgorithmTile from '../lib/components/AlgorithmTile.svelte'
  import { getAlgorithm, newAlgorithmDraft, createAlgorithm, updateAlgorithm } from '../lib/stores/algorithms.js'
  import { navigate } from '../lib/router.js'

  let { id } = $props() // null when creating a new algorithm
  let draft = $state(structuredClone(id === null ? newAlgorithmDraft() : getAlgorithm(id)))

  function confirm() {
    if (id === null) createAlgorithm(draft)
    else updateAlgorithm(id, draft)
    navigate('/')
  }
</script>

<AppHeader prompt={id === null ? 'New Algorithm' : 'Edit Algorithm'}>
  <button class="btn btn-primary" onclick={confirm}>Confirm</button>
</AppHeader>

<AlgorithmTile algorithm={draft} />  <!-- updates as the user types -->
<input bind:value={draft.title} />
```

To change the data shape, talk to the team first, since every page depends on it.

## Routing

The app uses hash URLs, because GitHub Pages has no server routing and the repo's `404.html`
already belongs to project-2.

| URL | Page | File |
|---|---|---|
| `#/` | Home | `src/pages/Home.svelte` |
| `#/algorithm/new` | Create an algorithm (`id` is `null`) | `src/pages/AlgorithmPage.svelte` |
| `#/algorithm/<id>` | Edit an algorithm | `src/pages/AlgorithmPage.svelte` |

- Go to a page from code: `import { navigate } from '../lib/router.js'`, then `navigate('/')`.
- New page: add a pattern in `matchRoute()` in `router.js` and a branch in `App.svelte`.

## Deployment

Pushing to `main` builds and publishes the app at
https://dan-nassirharand.github.io/user-interface-cs-5167/project-3/

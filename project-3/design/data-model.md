# MyAlgorithm: Shared Data and Routing

All algorithm data lives in one Svelte store. Every page reads and writes through it, so the
home page, the per-algorithm page, the radar chart and the filters always show the same data.

- Store: `myAlgorithm/src/lib/stores/algorithms.js`
- Router: `myAlgorithm/src/lib/router.js`

Data is saved to `localStorage` automatically, so it survives a page refresh. Three sample
algorithms are loaded the first time the app opens.

## The algorithm object

```js
{
  id: 'sample-fun-fast',          // string, unique. New ones get a random UUID.
  title: 'Fun & Fast',            // string
  description: 'Short, funny clips for a quick break.', // string, one short line
  topics: ['Comedy', 'Gaming'],   // strings, each one from TOPICS
  settings: {                     // numbers from 0 to 100
    humor: 90,                    // 0 = Serious,       100 = Funny
    length: 15,                   // 0 = Short,         100 = Long
    novelty: 60,                  // 0 = Familiar,      100 = New
    mood: 80,                     // 0 = Calm,          100 = Energetic
    education: 10,                // 0 = Entertainment, 100 = Educational
  },
  blockAI: true,                  // boolean: hide AI-generated content
  createdAt: 1764950400000,       // number, ms timestamp (set by the store)
  updatedAt: 1764950400000,       // number, ms timestamp (set by the store)
}
```

The settings come from our interviews: people wanted to control humor, video length, how much
new versus familiar content they see, and their mood, and to block AI content.

## What the store exports

| Export | What it is |
|---|---|
| `algorithms` | Writable store holding the array of algorithms. Read it in a component with `$algorithms`. |
| `SETTINGS` | Array of `{ key, label, minLabel, maxLabel }`, one per setting. **Use this for slider labels and the radar chart's axes** instead of hard-coding them. |
| `TOPICS` | Array of topic names. **Use this for the topic filters.** |
| `DEFAULT_SETTINGS` | Every setting at 50. |
| `getAlgorithm(id)` | Returns one algorithm, or `undefined`. |
| `createAlgorithm(fields?)` | Adds an algorithm and returns its new `id`. Any field left out gets a default. |
| `updateAlgorithm(id, changes)` | Saves changes. `settings` are merged key by key, so `{ settings: { humor: 70 } }` changes only humor. |
| `deleteAlgorithm(id)` | Removes an algorithm. |
| `resetToSamples()` | Puts the three sample algorithms back (handy for demos and testing). |

Example:

```svelte
<script>
  import { algorithms, SETTINGS, updateAlgorithm, deleteAlgorithm } from '../lib/stores/algorithms.js'

  let { id } = $props()
  let algorithm = $derived($algorithms.find((a) => a.id === id))
</script>

{#each SETTINGS as s}
  <label>
    {s.minLabel}
    <input type="range" min="0" max="100" value={algorithm.settings[s.key]}
      oninput={(e) => updateAlgorithm(id, { settings: { [s.key]: +e.target.value } })} />
    {s.maxLabel}
  </label>
{/each}
```

To change the data shape, talk to Person 1 first, since every page depends on it.

## Routing

The app uses hash URLs, because GitHub Pages has no server routing and the repo's `404.html`
already belongs to project-2.

| URL | Page | File |
|---|---|---|
| `#/` | Home | `src/pages/Home.svelte` (Person 1) |
| `#/algorithm/<id>` | One algorithm | `src/pages/AlgorithmPage.svelte` (Person 2; Person 3's radar chart and filters go here too) |

- Link to a page with a normal link: `<a href="#/algorithm/{id}">`.
- Go to a page from code: `import { navigate } from '../lib/router.js'`, then `navigate('/')`.
- New page: add a pattern in `matchRoute()` in `router.js` and a branch in `App.svelte`.

## Deployment

Pushing to `main` builds and publishes the app at
https://dan-nassirharand.github.io/user-interface-cs-5167/project-3/

// Shared data for every page. See project-3/design/data-model.md for the contract.
import { writable, get } from 'svelte/store'

const ALGORITHMS_KEY = 'myAlgorithm.algorithms.v2'
const SELECTED_KEY = 'myAlgorithm.selectedId.v2'

// Radar chart axes, from the final per-algorithm sketch. Each is 0 (none) to 100 (a lot).
export const TAGS = [
  { key: 'funny', label: 'Funny' },
  { key: 'long', label: 'Long' },
  { key: 'new', label: 'New' },
  { key: 'informative', label: 'Informative' },
  { key: 'romance', label: 'Romance' },
]

// Topics to prefer or filter out. Each is -100 (filter out) to 0 (neutral) to 100 (prefer).
export const TOPICS = ['Political', 'AI', '18+', 'Fragrance', 'Sports', 'Gaming', 'Music', 'Cooking']

// Icon names for algorithm tiles. AlgorithmIcon.svelte draws each one.
export const ICONS = ['smile', 'book', 'leaf', 'bolt', 'gamepad', 'heart', 'music', 'star']

export const DEFAULT_TAGS = Object.fromEntries(TAGS.map((t) => [t.key, 50]))
export const DEFAULT_TOPICS = Object.fromEntries(TOPICS.map((t) => [t, 0]))

const CREATED = 1764950400000

function sample(id, title, description, icon, tags, topics) {
  return {
    id,
    title,
    description,
    icon,
    tags: { ...DEFAULT_TAGS, ...tags },
    topics: { ...DEFAULT_TOPICS, ...topics },
    createdAt: CREATED,
    updatedAt: CREATED,
  }
}

const SAMPLE_ALGORITHMS = [
  sample('sample-fun-fast', 'Fun & Fast', 'Short, funny clips', 'smile',
    { funny: 90, long: 10, new: 60, informative: 15, romance: 20 },
    { Political: -100, AI: -100, Gaming: 40 }),
  sample('sample-study', 'Study Mode', 'Learn something new', 'book',
    { funny: 25, long: 75, new: 80, informative: 95, romance: 5 },
    { Political: -50, AI: -60, '18+': -100 }),
  sample('sample-wind-down', 'Wind Down', 'Calm and familiar', 'leaf',
    { funny: 45, long: 55, new: 15, informative: 30, romance: 40 },
    { Political: -100, Music: 70, Cooking: 40 }),
  sample('sample-gym', 'Gym Hype', 'Workouts and energy', 'bolt',
    { funny: 30, long: 30, new: 50, informative: 50, romance: 5 },
    { Sports: 100, Music: 50, AI: -100 }),
  sample('sample-gaming', 'Gaming Night', 'Clips and highlights', 'gamepad',
    { funny: 70, long: 40, new: 55, informative: 20, romance: 5 },
    { Gaming: 100, Political: -100 }),
  sample('sample-date-night', 'Date Night', 'Romance and recipes', 'heart',
    { funny: 50, long: 50, new: 40, informative: 20, romance: 90 },
    { Cooking: 80, Fragrance: 50, Political: -100 }),
  sample('sample-music', 'Music Discovery', 'New artists to try', 'music',
    { funny: 20, long: 45, new: 95, informative: 40, romance: 30 },
    { Music: 100, AI: -100 }),
  sample('sample-weekend', 'Weekend Mix', 'A bit of everything', 'star',
    { funny: 60, long: 50, new: 70, informative: 40, romance: 35 },
    {}),
]

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw !== null) return JSON.parse(raw)
  } catch {
    // Unreadable or blocked storage: use the fallback.
  }
  return fallback
}

function persist(store, key) {
  store.subscribe((value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage full or blocked: keep working in memory.
    }
  })
}

// Every saved algorithm, in display order.
export const algorithms = writable(read(ALGORITHMS_KEY, structuredClone(SAMPLE_ALGORITHMS)))
persist(algorithms, ALGORITHMS_KEY)

// The algorithm the user has selected (tapped) on the home page, or null.
export const selectedId = writable(read(SELECTED_KEY, SAMPLE_ALGORITHMS[0].id))
persist(selectedId, SELECTED_KEY)

export function getAlgorithm(id) {
  return get(algorithms).find((a) => a.id === id)
}

// A new, unsaved algorithm with default values, for the create page to start from.
export function newAlgorithmDraft() {
  return {
    title: '',
    description: '',
    icon: ICONS[0],
    tags: { ...DEFAULT_TAGS },
    topics: { ...DEFAULT_TOPICS },
  }
}

// Saves a new algorithm at the end of the list, selects it and returns its id.
export function createAlgorithm(fields = {}) {
  const now = Date.now()
  const draft = newAlgorithmDraft()
  const algorithm = {
    ...draft,
    ...fields,
    tags: { ...draft.tags, ...fields.tags },
    topics: { ...draft.topics, ...fields.topics },
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  }
  algorithms.update((list) => [...list, algorithm])
  selectedId.set(algorithm.id)
  return algorithm.id
}

// Merges changes into an algorithm. Tags and topics are merged key by key.
export function updateAlgorithm(id, changes) {
  algorithms.update((list) =>
    list.map((a) =>
      a.id === id
        ? {
            ...a,
            ...changes,
            tags: { ...a.tags, ...changes.tags },
            topics: { ...a.topics, ...changes.topics },
            id: a.id,
            createdAt: a.createdAt,
            updatedAt: Date.now(),
          }
        : a,
    ),
  )
}

// Removes an algorithm. If it was selected, nothing is selected afterwards.
export function deleteAlgorithm(id) {
  algorithms.update((list) => list.filter((a) => a.id !== id))
  selectedId.update((current) => (current === id ? null : current))
}

export function selectAlgorithm(id) {
  selectedId.set(id)
}

export function reorderAlgorithms(list, id, position) {
  const from = list.findIndex((algorithm) => algorithm.id === id)
  const to = Math.min(position, list.length - 1)
  if (from < 0 || to < 0 || from === to) return list
  const reordered = [...list]
  const [algorithm] = reordered.splice(from, 1)
  reordered.splice(to, 0, algorithm)
  return reordered
}

export function moveAlgorithm(id, position) {
  algorithms.update((list) => reorderAlgorithms(list, id, position))
}

// For demos and testing: put the sample algorithms back.
export function resetToSamples() {
  algorithms.set(structuredClone(SAMPLE_ALGORITHMS))
  selectedId.set(SAMPLE_ALGORITHMS[0].id)
}

// Shared data for every page. See project-3/design/data-model.md for the contract.
import { writable, get } from 'svelte/store'

const STORAGE_KEY = 'myAlgorithm.algorithms.v1'

// Each setting is a 0-100 slider. The radar chart uses these as its axes, in this order.
export const SETTINGS = [
  { key: 'humor', label: 'Humor', minLabel: 'Serious', maxLabel: 'Funny' },
  { key: 'length', label: 'Length', minLabel: 'Short', maxLabel: 'Long' },
  { key: 'novelty', label: 'Novelty', minLabel: 'Familiar', maxLabel: 'New' },
  { key: 'mood', label: 'Mood', minLabel: 'Calm', maxLabel: 'Energetic' },
  { key: 'education', label: 'Education', minLabel: 'Entertainment', maxLabel: 'Educational' },
]

export const TOPICS = [
  'Comedy',
  'Education',
  'Sports',
  'Gaming',
  'Music',
  'Food',
  'Travel',
  'Tech',
  'Fitness',
  'News',
]

export const DEFAULT_SETTINGS = Object.fromEntries(SETTINGS.map((s) => [s.key, 50]))

const SAMPLE_ALGORITHMS = [
  {
    id: 'sample-fun-fast',
    title: 'Fun & Fast',
    description: 'Short, funny clips for a quick break.',
    topics: ['Comedy', 'Gaming'],
    settings: { humor: 90, length: 15, novelty: 60, mood: 80, education: 10 },
    blockAI: true,
    createdAt: 1764950400000,
    updatedAt: 1764950400000,
  },
  {
    id: 'sample-educational',
    title: 'Educational',
    description: 'Longer videos that teach something new.',
    topics: ['Education', 'Tech'],
    settings: { humor: 30, length: 75, novelty: 80, mood: 40, education: 90 },
    blockAI: true,
    createdAt: 1764950400000,
    updatedAt: 1764950400000,
  },
  {
    id: 'sample-wind-down',
    title: 'Wind Down',
    description: 'Calm, familiar content for the end of the day.',
    topics: ['Music', 'Travel', 'Food'],
    settings: { humor: 50, length: 50, novelty: 20, mood: 10, education: 30 },
    blockAI: false,
    createdAt: 1764950400000,
    updatedAt: 1764950400000,
  },
]

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // Unreadable or blocked storage: fall back to the samples.
  }
  return structuredClone(SAMPLE_ALGORITHMS)
}

export const algorithms = writable(load())

algorithms.subscribe((list) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    // Storage full or blocked: keep working in memory.
  }
})

export function getAlgorithm(id) {
  return get(algorithms).find((a) => a.id === id)
}

// Returns the new algorithm's id.
export function createAlgorithm(fields = {}) {
  const now = Date.now()
  const algorithm = {
    id: crypto.randomUUID(),
    title: 'Untitled algorithm',
    description: '',
    topics: [],
    blockAI: true,
    ...fields,
    settings: { ...DEFAULT_SETTINGS, ...fields.settings },
    createdAt: now,
    updatedAt: now,
  }
  algorithms.update((list) => [algorithm, ...list])
  return algorithm.id
}

// Merges changes into the algorithm; settings are merged key by key.
export function updateAlgorithm(id, changes) {
  algorithms.update((list) =>
    list.map((a) =>
      a.id === id
        ? {
            ...a,
            ...changes,
            settings: { ...a.settings, ...changes.settings },
            id: a.id,
            createdAt: a.createdAt,
            updatedAt: Date.now(),
          }
        : a,
    ),
  )
}

export function deleteAlgorithm(id) {
  algorithms.update((list) => list.filter((a) => a.id !== id))
}

// For demos and testing: put the sample algorithms back.
export function resetToSamples() {
  algorithms.set(structuredClone(SAMPLE_ALGORITHMS))
}

// Turns the home page prompt ("something funny and short") into the fields of a new algorithm.
// This is a keyword match that stands in for a real AI model in the prototype.
import { TOPICS, DEFAULT_SETTINGS } from './stores/algorithms.js'

// Each rule sets one setting when any of its words appears in the prompt.
const SETTING_RULES = [
  { key: 'humor', value: 85, words: ['funny', 'fun', 'laugh', 'meme', 'comedy', 'humor', 'jokes'] },
  { key: 'humor', value: 20, words: ['serious', 'no jokes'] },
  { key: 'length', value: 15, words: ['short', 'quick', 'fast', 'clip'] },
  { key: 'length', value: 85, words: ['long', 'deep dive', 'documentary', 'podcast'] },
  { key: 'novelty', value: 85, words: ['new', 'different', 'explore', 'discover', 'surprise'] },
  { key: 'novelty', value: 20, words: ['familiar', 'usual', 'favorite', 'comfort'] },
  { key: 'mood', value: 15, words: ['calm', 'chill', 'relax', 'sleep', 'bed', 'cozy', 'wind down'] },
  { key: 'mood', value: 85, words: ['hype', 'energy', 'energetic', 'pumped', 'exciting', 'workout'] },
  { key: 'education', value: 85, words: ['learn', 'educational', 'teach', 'study', 'smart', 'how to'] },
]

// Extra words that point to a topic, on top of the topic's own name.
const TOPIC_WORDS = {
  Comedy: ['funny', 'laugh', 'meme', 'jokes'],
  Education: ['learn', 'study', 'teach', 'science', 'history'],
  Sports: ['basketball', 'football', 'soccer', 'nba', 'nfl'],
  Gaming: ['game', 'games', 'fortnite', 'minecraft'],
  Music: ['song', 'songs', 'concert', 'band'],
  Food: ['cooking', 'recipe', 'recipes', 'baking'],
  Travel: ['trip', 'travel', 'places', 'nature'],
  Tech: ['coding', 'programming', 'computer', 'gadgets'],
  Fitness: ['gym', 'workout', 'exercise', 'yoga'],
  News: ['current events', 'politics', 'world'],
}

function hasWord(text, word) {
  return new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(text)
}

function titleFromPrompt(prompt) {
  const words = prompt.trim().replace(/\s+/g, ' ').split(' ').slice(0, 4).join(' ')
  const title = (words.charAt(0).toUpperCase() + words.slice(1)).replace(/[\s,.;:!?-]+$/, '')
  return prompt.trim().split(/\s+/).length > 4 ? `${title}…` : title
}

export function promptToAlgorithm(prompt) {
  const text = prompt.toLowerCase()

  const settings = { ...DEFAULT_SETTINGS }
  for (const rule of SETTING_RULES) {
    if (rule.words.some((w) => hasWord(text, w))) settings[rule.key] = rule.value
  }

  const topics = TOPICS.filter((topic) =>
    [topic.toLowerCase(), ...(TOPIC_WORDS[topic] ?? [])].some((w) => hasWord(text, w)),
  )

  return {
    title: titleFromPrompt(prompt),
    description: prompt.trim(),
    topics,
    settings,
    blockAI: true, // every interviewee who brought up AI content wanted it gone
  }
}

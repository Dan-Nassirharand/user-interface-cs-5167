// Hash routing (#/, #/algorithm/new, #/algorithm/<id>). GitHub Pages has no server-side
// routing, and the repo's 404.html already belongs to project-2, so paths live in the hash.
import { readable } from 'svelte/store'

function currentPath() {
  return location.hash.slice(1) || '/'
}

export const path = readable(currentPath(), (set) => {
  const onChange = () => set(currentPath())
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
})

export function navigate(to) {
  location.hash = to
}

// Turns a path into { name, params }. Add new routes here.
export function matchRoute(p) {
  if (p === '/') return { name: 'home', params: {} }
  if (p === '/algorithm/new') return { name: 'algorithm', params: { id: null } }
  const algorithm = p.match(/^\/algorithm\/([^/]+)$/)
  if (algorithm) return { name: 'algorithm', params: { id: decodeURIComponent(algorithm[1]) } }
  return { name: 'notFound', params: {} }
}

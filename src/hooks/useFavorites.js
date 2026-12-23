import { useCallback, useMemo, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'seasonone.favourites.v1'
const EMPTY = new Set()

function readStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set()
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return new Set()
    return new Set(parsed.filter((id) => typeof id === 'string'))
  } catch {
    return new Set()
  }
}

let favourites = typeof window !== 'undefined' ? readStorage() : new Set()
const listeners = new Set()

function emit() {
  listeners.forEach((listener) => listener())
}

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...favourites]))
  } catch {
    // Storage can be full or blocked; favourites still work for this visit.
  }
}

function update(next) {
  favourites = next
  persist()
  emit()
}

export function toggleFavourite(id) {
  if (!id) return
  const next = new Set(favourites)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  update(next)
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return favourites
}

// Keep tabs in sync when localStorage changes elsewhere.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return
    favourites = readStorage()
    emit()
  })
}

/**
 * Favourite dishes store.
 * Persists in localStorage and exposes a stable snapshot so every heart stays in sync.
 */
export default function useFavorites() {
  const stored = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY)

  const isFavourite = useCallback((id) => stored.has(id), [stored])
  const toggle = useCallback((id) => toggleFavourite(id), [])

  return useMemo(
    () => ({
      favourites: stored,
      count: stored.size,
      isFavourite,
      toggle,
    }),
    [stored, isFavourite, toggle],
  )
}

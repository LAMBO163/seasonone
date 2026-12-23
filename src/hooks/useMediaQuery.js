import { useSyncExternalStore } from 'react'

/** Reactive matchMedia hook. */
export function useMediaQuery(query) {
  const subscribe = (callback) => {
    if (typeof window === 'undefined' || !window.matchMedia) return () => {}
    const media = window.matchMedia(query)
    media.addEventListener('change', callback)
    return () => media.removeEventListener('change', callback)
  }
  const getSnapshot = () => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia(query).matches
  }
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}

/** True on mouse/trackpad devices. Cursor effects are disabled on touch. */
export function useFinePointer() {
  return useMediaQuery('(hover: hover) and (pointer: fine)')
}

/** Matches the desktop header breakpoint in components.css. */
export function useIsDesktop() {
  return useMediaQuery('(min-width: 960px)')
}

import { useSyncExternalStore } from 'react'
import { store } from './storage'

/**
 * The pixel background moves for everyone, including visitors whose system
 * asks for reduced motion (its icons only flip between two frames). The
 * dock's pause button stops it, and the choice is remembered.
 */
const KEY = 'cz-motion'
const EVENT = 'cz-motion'

export const motionPaused = () => store.get(KEY) === 'paused'

export function setMotionPaused(paused: boolean) {
  store.set(KEY, paused ? 'paused' : 'on')
  window.dispatchEvent(new Event(EVENT))
}

export function onMotionChange(listener: () => void) {
  window.addEventListener(EVENT, listener)
  window.addEventListener('storage', listener)
  return () => {
    window.removeEventListener(EVENT, listener)
    window.removeEventListener('storage', listener)
  }
}

export const useMotionPaused = () => useSyncExternalStore(onMotionChange, motionPaused, () => false)

/** Wake one of the margin icons by name (see PixelField), or let it rest again with null. */
export const WAKE_EVENT = 'cz-wake'
export const wakeIcon = (name: string | null) => window.dispatchEvent(new CustomEvent<string | null>(WAKE_EVENT, { detail: name }))

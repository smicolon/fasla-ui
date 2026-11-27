/**
 * A page can drive the "On this page" list (components/docs-toc.tsx): the Free
 * blocks page sets the family it shows, or the one in view, and the list
 * highlights it instead of reading the scroll position itself. `undefined`
 * hands the list back to its own scroll rule (every other page).
 */
type Listener = (id: string | undefined) => void

let current: string | undefined
const listeners = new Set<Listener>()

/** The item the page wants highlighted, or undefined when the list follows the scroll itself. */
export function tocActive(): string | undefined {
  return current
}

/** Sets the highlighted item (undefined: give the list back its own rule). */
export function setTocActive(id: string | undefined): void {
  if (id === current) return
  current = id
  for (const listener of listeners) listener(id)
}

/** Calls `listener` whenever the page changes the highlighted item; returns the unsubscribe. */
export function subscribeTocActive(listener: Listener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

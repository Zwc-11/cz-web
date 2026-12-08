/**
 * Opening a project grows the clicked card's cover into the project page's
 * video, and Back shrinks it home again (View Transitions). When the system
 * asks for reduced motion the pages only cross-fade. Browsers without View
 * Transitions switch at once, as before.
 */
type TransitionDoc = Document & {
  startViewTransition?: (update: () => Promise<void> | void) => { finished: Promise<void> }
}

export const MORPH = 'case-media'

export const canTransition = () => typeof document !== 'undefined' && typeof (document as TransitionDoc).startViewTransition === 'function'
export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Run a DOM update inside a view transition; the class marks <html> while it runs. */
export function withTransition(update: () => Promise<void> | void, className: string) {
  const doc = document as TransitionDoc
  if (!canTransition()) { void update(); return }
  const root = document.documentElement
  root.classList.add(className)
  if (reducedMotion()) root.classList.add('vt-reduce')
  const t = doc.startViewTransition!(update)
  t.finished.finally(() => root.classList.remove(className, 'vt-reduce'))
}

/** The cover to grow from: the card's own cover, or the clip at the start of a row. */
export const coverOf = (el: HTMLElement | null | undefined) =>
  (el?.querySelector<HTMLElement>('.op-cover') ?? null)

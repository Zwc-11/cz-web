import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Site } from './components/Site'
import { IconCheck } from './components/icons'
import { useProjectRoute } from './hooks/useProjectRoute'
import { RouteBoundary, RouteLoading } from './components/RouteBoundary'
import { profile } from './content/profile'
import { useTheme } from './hooks/useTheme'
import { coverOf, MORPH, reducedMotion, withTransition } from './lib/viewTransition'

// Loaded once the page is idle, so the first project opens without a loading screen.
type CaseStudyView = typeof import('./components/ProjectCaseStudy').default
const loadCaseStudy = () => import('./components/ProjectCaseStudy').then(m => m.default)

export default function App() {
  const { theme, toggle } = useTheme()
  const projectRoute = useProjectRoute()
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef(0)
  const [CaseStudy, setCaseStudy] = useState<CaseStudyView | null>(null)
  const cover = useRef<HTMLElement | null>(null)

  const ensureCaseStudy = useCallback(async () => {
    const view = await loadCaseStudy()
    setCaseStudy(() => view)
    return view
  }, [])
  useEffect(() => {
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback
    if (idle) idle(() => { void ensureCaseStudy() })
    else window.setTimeout(() => { void ensureCaseStudy() }, 1200)
  }, [ensureCaseStudy])
  useEffect(() => { if (projectRoute.project && !CaseStudy) void ensureCaseStudy() }, [projectRoute.project, CaseStudy, ensureCaseStudy])

  const openProject = useCallback((id: string, from?: HTMLElement | null) => {
    const start = coverOf(from)
    cover.current = start
    const grow = start && !reducedMotion()
    if (grow) start.style.viewTransitionName = MORPH
    withTransition(async () => {
      const view = await ensureCaseStudy()
      if (start) start.style.viewTransitionName = ''
      flushSync(() => { setCaseStudy(() => view); projectRoute.open(id) })
    }, grow ? 'vt-case' : 'vt-page')
  }, [ensureCaseStudy, projectRoute])

  const closeProject = useCallback(() => {
    const home = cover.current?.isConnected ? cover.current : null
    const shrink = !!home && !reducedMotion()
    withTransition(() => new Promise<void>(resolve => {
      let done = false
      const settle = () => {
        if (done) return
        done = true
        window.removeEventListener('popstate', settle)
        window.removeEventListener('portfolio:navigate', settle)
        flushSync(() => {})
        if (shrink && home) home.style.viewTransitionName = MORPH
        resolve()
      }
      window.addEventListener('popstate', settle)
      window.addEventListener('portfolio:navigate', settle)
      window.setTimeout(settle, 600)
      projectRoute.close()
    }).then(() => { if (home) requestAnimationFrame(() => requestAnimationFrame(() => { home.style.viewTransitionName = '' })) }), shrink ? 'vt-case' : 'vt-page')
  }, [projectRoute])

  const say = useCallback((msg: string) => {
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2200)
  }, [])

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      say('Email copied')
    } catch {
      say(profile.email)
    }
  }, [say])

  // T toggles the theme anywhere
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (e.metaKey || e.ctrlKey || e.altKey || t?.closest('input,textarea')) return
      if (e.key.toLowerCase() === 't') toggle()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle])

  return (
    <>
      <Site theme={theme} onTheme={toggle} onCopy={copyEmail} onProjectOpen={openProject} />
      {projectRoute.project && <RouteBoundary key={projectRoute.project.id} onClose={closeProject}>
        {CaseStudy
          ? <CaseStudy project={projectRoute.project} onClose={closeProject} onRestoreFocus={projectRoute.restoreFocus} />
          : <RouteLoading onClose={closeProject} />}
      </RouteBoundary>}

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[calc(32px+env(safe-area-inset-bottom,0px))] z-[65] flex justify-center">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              className="pointer-events-auto flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-[13.5px] font-medium text-bg shadow-[var(--shadow)] select-text"
            >
              <IconCheck size={15} /> {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

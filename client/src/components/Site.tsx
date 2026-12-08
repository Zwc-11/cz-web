import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import { caseStudies } from '../content/caseStudies'
import { hackathonProjects, personalProjects } from '../content/onepage'
import { works } from '../content/portfolio'
import { profile } from '../content/profile'
import { setMotionPaused, useMotionPaused } from '../lib/motion'
import type { Theme } from '../hooks/useTheme'
import { usePage } from '../hooks/usePage'
import { legacyTarget, pageHref, pages, type PageId } from '../lib/pages'
import { CommandMenu, commandKeyLabel, type Command } from './CommandMenu'
import { Dock, ThemeGlyph, type DockItem } from './Dock'
import { IconArrowUpRight, IconBriefcase, IconCopy, IconDevpost, IconGitHub, IconHome, IconLayers, IconLinkedIn, IconMail, IconPause, IconPlay, IconSearch, IconTrophy, IconX } from './icons'
import { isPlainClick, SiteNavContext } from './parts'
import { PixelField } from './PixelField'
import { ThemeToggle } from './ThemeToggle'
import { HackathonsPage } from './pages/HackathonsPage'
import { HomePage } from './pages/HomePage'
import { ProjectsPage } from './pages/ProjectsPage'
import { WorkPage } from './pages/WorkPage'
import '../styles/onepage.css'

const ease = [0.22, 0.8, 0.2, 1] as const

/** One page of the site. Lands on its #anchor, and takes focus after a tab switch. */
function PageFrame({ id, focus, children }: { id: PageId; focus: boolean; children: React.ReactNode }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1))
    const target = hash && document.getElementById(hash)
    if (focus) ref.current?.focus({ preventScroll: true })
    if (target) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }))
  }, [focus])
  return <motion.main ref={ref} id="main" tabIndex={-1} className="op-main" data-page={id}
    initial={!focus ? false : reduce ? { opacity: 0 } : { opacity: 0, y: 10, filter: 'blur(4px)' }}
    animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: reduce ? 0.2 : 0.42, ease } }}
    exit={reduce ? { opacity: 0, transition: { duration: 0.12 } } : { opacity: 0, y: -6, filter: 'blur(2px)', transition: { duration: 0.16, ease: 'easeIn' } }}>
    {children}
  </motion.main>
}

export function Site({ theme, onTheme, onCopy, onProjectOpen }: {
  theme: Theme
  onTheme: (o?: { x: number; y: number }) => void
  onCopy: () => void
  onProjectOpen: (id: string, from?: HTMLElement | null) => void
}) {
  const { page, navigate } = usePage()
  const navigated = useRef(false)
  const paused = useMotionPaused()
  const [menu, setMenu] = useState(false)

  // ⌘K / Ctrl K toggles the menu anywhere; "/" opens it when not typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') { e.preventDefault(); setMenu(m => !m); return }
      const t = e.target as HTMLElement | null
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !t?.closest('input,textarea,[contenteditable="true"]')) { e.preventDefault(); setMenu(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Old one-page links (#projects, #ecobee, #before, ?tab=projects) land on
  // their new page; #takeone still opens its case study.
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const redirect = () => {
      const url = new URL(window.location.href)
      const target = legacyTarget(url)
      if (target) {
        url.pathname = target.path
        url.hash = target.hash
        url.searchParams.delete('tab')
        navigated.current = true
        window.history.replaceState(null, '', url)
        window.dispatchEvent(new Event('portfolio:navigate'))
      } else if (url.hash === '#takeone') onProjectOpen('takeone')
    }
    redirect()
    window.addEventListener('hashchange', redirect)
    return () => window.removeEventListener('hashchange', redirect)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    document.title = pages.find(p => p.id === page)!.title
  }, [page])
  useEffect(() => {
    const onPop = () => { navigated.current = true }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const nav = useMemo(() => ({
    page,
    navigate: (id: PageId, hash = '') => { navigated.current = true; navigate(id, hash) },
    openProject: onProjectOpen,
  }), [page, navigate, onProjectOpen])

  const go = (id: PageId) => ({
    href: pageHref(id),
    onClick: (e: MouseEvent<HTMLElement>) => { if (!isPlainClick(e)) return; e.preventDefault(); nav.navigate(id) },
  })

  const commands = useMemo<Command[]>(() => {
    const keywords = (id: string) => { const w = works.find(x => x.id === id); return w ? [w.category, w.event, w.award, ...w.tags].filter(Boolean).join(' ') : '' }
    const external = (href: string) => () => { window.open(href, '_blank', 'noopener,noreferrer') }
    const pageIcons = { home: <IconHome size={17} />, work: <IconBriefcase size={17} />, projects: <IconLayers size={17} />, hackathons: <IconTrophy size={17} /> }
    return [
      ...pages.map(p => ({ id: `page-${p.id}`, group: 'Pages', label: p.label, hint: p.id === page ? 'You’re here' : undefined, icon: pageIcons[p.id], run: () => nav.navigate(p.id) })),
      ...personalProjects.map(p => ({ id: `project-${p.id}`, group: 'Projects', label: p.name, hint: caseStudies[p.id].overview, keywords: keywords(p.id), icon: <IconLayers size={17} />, run: () => onProjectOpen(p.id) })),
      ...hackathonProjects.map(({ hackathon: h, card: p }) => ({ id: `hack-${p.id}`, group: 'Hackathon projects', label: p.name, hint: [h.name, h.award].filter(Boolean).join(' · '), keywords: `${keywords(p.id)} ${caseStudies[p.id].overview}`, icon: <IconTrophy size={17} />, run: () => onProjectOpen(p.id) })),
      { id: 'copy-email', group: 'Do', label: 'Copy my email', hint: profile.email, keywords: 'contact mail', icon: <IconCopy size={16} />, run: onCopy },
      { id: 'resume', group: 'Do', label: 'Ask for my résumé', hint: 'Opens an email', keywords: 'resume cv', icon: <IconMail size={17} />, run: () => { window.location.href = `mailto:${profile.email}?subject=Resume%20request` } },
      { id: 'theme', group: 'Do', label: theme === 'dark' ? 'Switch to light' : 'Switch to dark', hint: 'T', keywords: 'theme dark light mode', icon: <ThemeGlyph theme={theme} />, run: () => onTheme() },
      { id: 'motion', group: 'Do', label: paused ? 'Play the pixel background' : 'Pause the pixel background', keywords: 'motion animation stop', icon: paused ? <IconPlay size={16} /> : <IconPause size={16} />, run: () => setMotionPaused(!paused) },
      { id: 'github', group: 'Elsewhere', label: 'GitHub', hint: 'Zwc-11', icon: <IconGitHub size={17} />, run: external(profile.socials[0].href) },
      { id: 'linkedin', group: 'Elsewhere', label: 'LinkedIn', icon: <IconLinkedIn size={17} />, run: external(profile.socials[1].href) },
      { id: 'x', group: 'Elsewhere', label: 'X', hint: '@Quant_cz', keywords: 'twitter', icon: <IconX size={16} />, run: external(profile.socials[3].href) },
      { id: 'devpost', group: 'Elsewhere', label: 'Devpost', icon: <IconArrowUpRight size={16} />, run: external(profile.socials[2].href) },
    ]
  }, [page, nav, onProjectOpen, onCopy, onTheme, theme, paused])

  const dock: DockItem[][] = [
    [
      { id: 'home', label: 'Home', icon: <IconHome size={19} />, active: page === 'home', ...go('home') },
      { id: 'work', label: 'Work', icon: <IconBriefcase size={19} />, active: page === 'work', ...go('work') },
      { id: 'projects', label: 'Projects', icon: <IconLayers size={19} />, active: page === 'projects', ...go('projects') },
      { id: 'hackathons', label: 'Hackathons', icon: <IconTrophy size={19} />, active: page === 'hackathons', ...go('hackathons') },
    ],
    [
      { id: 'email', label: 'Copy email', icon: <IconMail size={19} />, onClick: onCopy },
      { id: 'github', label: 'GitHub', icon: <IconGitHub size={19} />, href: profile.socials[0].href },
      { id: 'linkedin', label: 'LinkedIn', icon: <IconLinkedIn size={19} />, href: profile.socials[1].href },
      { id: 'x', label: 'X', icon: <IconX size={18} />, href: profile.socials[3].href },
      { id: 'devpost', label: 'Devpost', icon: <IconDevpost size={19} />, href: profile.socials[2].href },
    ],
    [
      { id: 'search', label: `Search  ${commandKeyLabel()}`, icon: <IconSearch size={19} />, onClick: () => setMenu(true) },
      { id: 'motion', label: paused ? 'Play background' : 'Pause background', icon: paused ? <IconPlay size={18} /> : <IconPause size={18} />, pressed: paused, onClick: () => setMotionPaused(!paused) },
      {
        id: 'theme', label: theme === 'dark' ? 'Light mode  T' : 'Dark mode  T', icon: <ThemeGlyph theme={theme} />,
        onClick: e => { const r = e.currentTarget.getBoundingClientRect(); onTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 }) },
      },
    ],
  ]

  return <SiteNavContext.Provider value={nav}>
    <PixelField />
    <div className="op-shell">
      <a href="#main" className="portfolio-skip" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
      <header className="op-header">
        <div className="op-header-top">
          <a className="op-name" {...go('home')}>Caesar Zhou</a>
          <div className="op-nav">
            <button type="button" className="op-cmd-hint" onClick={() => setMenu(true)} aria-label="Search pages and projects" title="Search pages and projects"><IconSearch size={13} /><span>{commandKeyLabel()}</span></button>
            <a href={`mailto:${profile.email}?subject=Resume%20request`} className="op-nav-link">Résumé</a>
            <ThemeToggle theme={theme} onToggle={onTheme} />
          </div>
        </div>
        <LayoutGroup id="tabs">
          <nav className="op-tabs" aria-label="Pages">
            {pages.map(p => <a key={p.id} className="op-tab" aria-current={page === p.id ? 'page' : undefined} {...go(p.id)}>
              {p.label}
              {page === p.id && <motion.span layoutId="tab-pixels" className="op-tab-pixels" aria-hidden="true" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
            </a>)}
          </nav>
        </LayoutGroup>
      </header>

      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <PageFrame key={page} id={page} focus={navigated.current}>
          {page === 'home' && <HomePage onCopy={onCopy} first={!navigated.current} />}
          {page === 'work' && <WorkPage />}
          {page === 'projects' && <ProjectsPage />}
          {page === 'hackathons' && <HackathonsPage />}
        </PageFrame>
      </AnimatePresence>

      <footer className="op-footer">
        <a href={`mailto:${profile.email}`} className="op-footer-mail">{profile.email}</a>
        <span>Toronto &amp; Waterloo</span>
      </footer>
      <Dock groups={dock} />
      <CommandMenu open={menu} onOpenChange={setMenu} commands={commands} />
    </div>
  </SiteNavContext.Provider>
}

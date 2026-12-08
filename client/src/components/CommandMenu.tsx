import * as Dialog from '@radix-ui/react-dialog'
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import '../styles/command.css'

/**
 * ⌘K (Ctrl K on Windows and Linux) or "/" opens it anywhere: every page,
 * every project, and the small things (copy email, switch theme, pause the
 * background). Type to filter, arrows to move, Enter to go.
 */
export type Command = {
  id: string
  group: string
  label: string
  hint?: string
  keywords?: string
  icon?: ReactNode
  run: () => void
}

export const isMac = () => typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
export const commandKeyLabel = () => (isMac() ? '⌘K' : 'Ctrl K')

/** Every typed word must appear; label matches rank above hint and keyword matches. */
function rank(c: Command, words: string[]) {
  const label = c.label.toLowerCase(), rest = `${c.hint ?? ''} ${c.keywords ?? ''} ${c.group}`.toLowerCase()
  let score = 0
  for (const w of words) {
    if (label.startsWith(w)) score += 4
    else if (label.split(/[\s·-]+/).some(part => part.startsWith(w))) score += 3
    else if (label.includes(w)) score += 2
    else if (rest.includes(w)) score += 1
    else return -1
  }
  return score
}

export function CommandMenu({ open, onOpenChange, commands }: { open: boolean; onOpenChange: (open: boolean) => void; commands: Command[] }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const list = useRef<HTMLDivElement>(null)
  const listId = useId()

  const results = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return commands
    return commands
      .map((c, i) => ({ c, i, s: rank(c, words) }))
      .filter(r => r.s >= 0)
      .sort((a, b) => b.s - a.s || a.i - b.i)
      .map(r => r.c)
  }, [commands, query])

  useEffect(() => { setActive(0) }, [query])
  useEffect(() => { if (!open) setQuery('') }, [open])
  useEffect(() => {
    list.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active, results])

  const run = (c: Command | undefined) => {
    if (!c) return
    onOpenChange(false)
    // After the dialog has closed and handed focus back.
    window.setTimeout(c.run, 0)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const last = results.length - 1
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => (a >= last ? 0 : a + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => (a <= 0 ? last : a - 1)) }
    else if (e.key === 'Home' && e.ctrlKey) { e.preventDefault(); setActive(0) }
    else if (e.key === 'End' && e.ctrlKey) { e.preventDefault(); setActive(last) }
    else if (e.key === 'Enter') { e.preventDefault(); run(results[active]) }
  }

  const grouped = !query.trim()
  const optionId = (i: number) => `${listId}-o${i}`

  return <Dialog.Root open={open} onOpenChange={onOpenChange}>
    <Dialog.Portal>
      <Dialog.Overlay className="cmd-overlay" />
      <Dialog.Content className="cmd" aria-describedby={undefined}>
        <Dialog.Title className="sr-only">Go to a page or project</Dialog.Title>
        <div className="cmd-field">
          <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></svg>
          <input
            autoFocus
            className="cmd-input"
            placeholder="Search projects, pages, or try “robot”"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[active] ? optionId(active) : undefined}
            aria-autocomplete="list"
            spellCheck={false}
          />
          <kbd className="cmd-kbd">esc</kbd>
        </div>
        <div className="cmd-list" ref={list} id={listId} role="listbox" aria-label="Results">
          {results.length === 0 && <p className="cmd-empty">Nothing called that. Try “markets” or “robot”.</p>}
          {results.map((c, i) => <div key={c.id} role="presentation">
            {grouped && (i === 0 || results[i - 1].group !== c.group) && <p className="cmd-group" role="presentation">{c.group}</p>}
            <div
              id={optionId(i)}
              role="option"
              aria-selected={i === active}
              data-active={i === active}
              className="cmd-item"
              onPointerMove={() => { if (i !== active) setActive(i) }}
              onClick={() => run(c)}
            >
              <span className="cmd-icon" aria-hidden="true">{c.icon}</span>
              <span className="cmd-label">{c.label}</span>
              {c.hint && <span className="cmd-hint">{c.hint}</span>}
            </div>
          </div>)}
        </div>
        <div className="cmd-foot" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
          <span><kbd>↵</kbd> open</span>
          <span className="cmd-foot-right"><kbd>{commandKeyLabel()}</kbd> anywhere</span>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
}

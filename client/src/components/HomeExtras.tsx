import { useEffect, useState, type ReactNode } from 'react'
import { now, offClock } from '../content/onepage'
import { hackathons } from '../content/onepage'
import { wakeIcon } from '../lib/motion'
import { ICONS, type IconName } from '../lib/pixelIcons'
import { usePageLink } from './parts'

/** One of the margin's pixel icons, small, as an inline SVG. */
export function PixelGlyph({ name, cell = 2 }: { name: IconName; cell?: number }) {
  const rows = ICONS[name].rows
  const w = Math.max(...rows.map(r => r.length)), h = rows.length
  const rects: ReactNode[] = []
  rows.forEach((line, y) => [...line].forEach((ch, x) => {
    if (ch !== '.') rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} className={ch === 'o' ? 'px-accent' : 'px-ink'} />)
  }))
  return <span className="px-slot" aria-hidden="true">
    <svg className="px-glyph" width={w * cell} height={h * cell} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges">{rects}</svg>
  </span>
}

/** Props that wake a margin icon while the pointer or focus is on an element. */
const wakes = (name: IconName) => ({
  onPointerEnter: () => wakeIcon(name),
  onPointerLeave: () => wakeIcon(null),
  onFocus: () => wakeIcon(name),
  onBlur: () => wakeIcon(null),
})

const clock = new Intl.DateTimeFormat('en-CA', { timeZone: now.timeZone, hour: 'numeric', minute: '2-digit', hour12: true })
const parts = new Intl.DateTimeFormat('en-CA', { timeZone: now.timeZone, weekday: 'short', hour: 'numeric', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit' })

/** What I'm probably doing at this hour in Toronto. Edit the wording in content/onepage.ts (`now`). */
export function statusAt(date: Date) {
  const p = Object.fromEntries(parts.formatToParts(date).map(x => [x.type, x.value]))
  const hour = Number(p.hour) % 24
  const weekend = p.weekday === 'Sat' || p.weekday === 'Sun'
  const day = `${p.year}-${p.month}-${p.day}`
  if (hour < 7) return now.status.night
  if (!weekend && hour >= 9 && hour < 17) return day <= now.dayJob.until ? now.status.work : now.status.afterJob
  if (weekend && hour >= 9 && hour < 19) return now.status.weekend
  return now.status.evening
}

export function TorontoNow() {
  const [date, setDate] = useState(() => new Date())
  useEffect(() => {
    let timer = 0
    const tickToNextMinute = () => {
      setDate(new Date())
      timer = window.setTimeout(tickToNextMinute, 60_000 - (Date.now() % 60_000) + 50)
    }
    timer = window.setTimeout(tickToNextMinute, 60_000 - (Date.now() % 60_000) + 50)
    return () => window.clearTimeout(timer)
  }, [])
  const time = clock.format(date).replace(/\s?([ap])\.?m\.?/i, (_, m: string) => ` ${m.toLowerCase()}m`)
  return <p className="op-now" {...wakes('maple')} tabIndex={-1}>
    <span className="op-now-dot" aria-hidden="true" />
    <span>It’s <time dateTime={date.toISOString()}>{time}</time> in {now.place}. {statusAt(date)}</span>
  </p>
}

const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']

export function OffTheClock() {
  const pageLink = usePageLink()
  const count = words[hackathons.length] ?? String(hackathons.length)
  return <div className="op-off">
    <h2 className="op-recent-label">Off the clock</h2>
    <ul className="op-off-list">
      {offClock.map(line => <li key={line.icon} {...wakes(line.icon)}>
        <PixelGlyph name={line.icon} />
        <span>{line.text}</span>
      </li>)}
      <li {...wakes('trophy')}>
        <PixelGlyph name="trophy" />
        <span>I’ve done {count} hackathons. <a className="op-off-link" {...pageLink('hackathons')}>All of them are here</a>.</span>
      </li>
    </ul>
  </div>
}

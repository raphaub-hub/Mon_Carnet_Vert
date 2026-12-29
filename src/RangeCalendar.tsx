import { useState } from 'react'
import { addDays, dayNum, fmt, fmtRange, slotEnd, type Slot } from './model'

const DAYS = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.']
const shift = (month: string, n: number) => {
  const i = +month.slice(0, 4) * 12 + +month.slice(5, 7) - 1 + n
  return `${Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}`
}
/** Un calendrier : premier jour, dernier jour, la plage s'affiche, on valide. Un seul jour touché = une journée. */
export function RangeCalendar({ today, initial, taken, submit, onCancel, onSelect }: {
  today: string; initial?: Slot; taken: Slot[]; submit: (start: string, end: string) => void; onCancel?: () => void; onSelect: (busy: boolean) => void
}) {
  const [start, setStart] = useState(initial?.date ?? '')
  const [end, setEnd] = useState(initial ? slotEnd(initial) : '')
  const [month, setMonth] = useState((initial && initial.date > today ? initial.date : today).slice(0, 7))
  const set = (a: string, b: string) => { setStart(a); setEnd(b); onSelect(!!a) }
  const tap = (d: string) => (start && !end && d >= start ? set(start, d) : set(d, ''))
  const first = month + '-01'
  const lead = (dayNum(first) + 3) % 7
  const count = dayNum(shift(month, 1) + '-01') - dayNum(first)
  const last = end || start
  return <div className="cal">
    <div className="calhead">
      <button type="button" aria-label="Mois précédent" disabled={month <= today.slice(0, 7)} onClick={() => setMonth(shift(month, -1))}>‹</button>
      <h2 aria-live="polite">{fmt(first, { month: 'long', year: 'numeric' })}</h2>
      <button type="button" aria-label="Mois suivant" onClick={() => setMonth(shift(month, 1))}>›</button>
    </div>
    <div className="days">
      {DAYS.map(d => <span key={d}>{d}</span>)}
      {Array.from({ length: count }, (_, i) => {
        const d = addDays(first, i)
        const inside = !!start && d >= start && d <= last
        const cls = [inside && 'in', d === start && 'from', inside && d === last && 'to', d === today && 'now', taken.some(s => d >= s.date && d <= slotEnd(s)) && 'taken'].filter(Boolean).join(' ')
        return <button type="button" key={d} data-day={d} className={cls} disabled={d < today} aria-pressed={inside} style={i ? undefined : { gridColumnStart: lead + 1 }}
          aria-label={fmt(d, { weekday: 'long', day: 'numeric', month: 'long' })} onClick={() => tap(d)}><b>{i + 1}</b></button>
      })}
    </div>
    <p role="status">{!start ? 'Touchez le premier jour, puis le dernier.' : <><strong>{fmtRange(start, last)}</strong>{!end && ' : touchez le dernier jour, ou validez pour une seule journée.'}</>}</p>
    <div className="btns">
      <button type="button" className="main" disabled={!start || last < today} onClick={() => submit(start, last)}>Valider</button>
      {onCancel ? <button type="button" className="link" onClick={onCancel}>Annuler</button> : start && <button type="button" className="link" onClick={() => set('', '')}>Effacer</button>}
    </div>
  </div>
}

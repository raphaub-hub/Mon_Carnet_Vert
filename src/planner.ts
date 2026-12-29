import { addDays, dayNum, type Check, type Plant, type Slot, type TaskDef } from './model'

export interface Occurrence { id: string; plant: Plant; task: TaskDef; start: string; end: string }
export interface Planned extends Occurrence {
  /** 'ok' dans la période, 'early'/'after' juste à côté, 'late' période déjà finie aujourd'hui */
  fit: 'ok' | 'early' | 'after' | 'late'
  /** jours d'écart avec la période */
  gap: number
  /** dernière disponibilité passée où la tâche aurait pu être faite et ne l'a pas été */
  missedOn?: string
}
export interface SlotPlan { slot: Slot; items: Planned[]; used: number }
export interface Plan { slots: SlotPlan[]; unplaced: (Occurrence & { reason: 'no-slot' | 'full'; late: boolean })[] }

/** Au-delà de cet écart, mieux vaut signaler la tâche que la placer hors période. */
export const MAX_GAP = 21

const validEnd = (y: number, md: string) => {
  // 29 février hors année bissextile
  const last = new Date(Date.UTC(y, +md.slice(0, 2), 0)).getUTCDate()
  return `${y}-${md.slice(0, 2)}-${String(Math.min(+md.slice(3), last)).padStart(2, '0')}`
}

/** Toutes les occurrences encore ouvertes qui commencent au plus tard à `until`, retards compris. */
export function openOccurrences(plants: Plant[], checks: Check[], today: string, until: string): Occurrence[] {
  const closed = new Set(checks.filter(c => !c.deletedAt).map(c => c.id))
  const out: Occurrence[] = []
  for (const plant of plants) {
    if (plant.deletedAt) continue
    for (const task of plant.tasks) {
      const list: Occurrence[] = []
      for (let y = +plant.addedOn.slice(0, 4) - 1; y <= +until.slice(0, 4); y++) {
        const start = validEnd(y, task.start)
        const end = validEnd(task.end < task.start ? y + 1 : y, task.end)
        // Une période finie avant l'arrivée de la plante n'est pas un retard.
        if (end < plant.addedOn || start > until) continue
        list.push({ id: `${plant.id}:${task.id}:${y}`, plant, task, start, end })
      }
      // Un retard reste dû jusqu'à l'ouverture de la même tâche l'année suivante.
      list.forEach((o, i) => {
        const superseded = o.end < today && list[i + 1] && list[i + 1].start <= today
        if (!superseded && !closed.has(o.id)) out.push(o)
      })
    }
  }
  return out.sort((a, b) => a.end.localeCompare(b.end) || a.start.localeCompare(b.start) || a.id.localeCompare(b.id))
}

/**
 * Répartit les tâches ouvertes sur les disponibilités à venir.
 * 1. Dans la bonne période, échéance la plus proche d'abord, au plus tôt : il reste ainsi une marge pour un report.
 * 2. Le reste va sur la disponibilité la plus proche de la période (MAX_GAP jours au plus).
 * 3. Ce qui ne tient nulle part est rendu dans `unplaced`, jamais ignoré.
 * Rien n'est mémorisé : une tâche non cochée est simplement encore ouverte au calcul suivant, donc reportée.
 */
export function plan(plants: Plant[], allSlots: Slot[], checks: Check[], today: string): Plan {
  const live = allSlots.filter(s => !s.deletedAt).sort((a, b) => a.date.localeCompare(b.date))
  const slots: SlotPlan[] = live.filter(s => s.date >= today).map(slot => ({ slot, items: [], used: 0 }))
  const past = live.filter(s => s.date < today)
  const last = slots.at(-1)?.slot.date ?? today
  const occs = openOccurrences(plants, checks, today, addDays(last, MAX_GAP))

  const put = (sp: SlotPlan, o: Occurrence) => {
    const d = sp.slot.date
    const late = o.end < today
    const gap = d < o.start ? dayNum(o.start) - dayNum(d) : d > o.end ? dayNum(d) - dayNum(o.end) : 0
    const missedOn = past.filter(s => s.date >= o.start && s.date >= o.plant.addedOn).at(-1)?.date
    sp.items.push({ ...o, gap, missedOn, fit: late ? 'late' : gap === 0 ? 'ok' : d < o.start ? 'early' : 'after' })
    sp.used += o.task.minutes
  }
  const fits = (sp: SlotPlan, o: Occurrence) => sp.used + o.task.minutes <= sp.slot.minutes

  const rest: Occurrence[] = []
  for (const o of occs) {
    const late = o.end < today
    const sp = slots.find(s => fits(s, o) && (late || (s.slot.date >= o.start && s.slot.date <= o.end)))
    sp ? put(sp, o) : rest.push(o)
  }
  const unplaced: Plan['unplaced'] = []
  for (const o of rest) {
    const dist = (s: SlotPlan) =>
      Math.max(dayNum(o.start) - dayNum(s.slot.date), dayNum(s.slot.date) - dayNum(o.end), 0)
    const near = slots.filter(s => dist(s) <= MAX_GAP).sort((a, b) => dist(a) - dist(b))
    const sp = near.find(s => fits(s, o))
    if (sp) put(sp, o)
    else unplaced.push({ ...o, late: o.end < today, reason: near.length || (o.end < today && slots.length) ? 'full' : 'no-slot' })
  }
  return { slots, unplaced }
}

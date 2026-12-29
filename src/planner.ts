import { addDays, dayNum, slotEnd, type Check, type Plant, type Slot, type TaskDef } from './model'

export interface Occurrence { id: string; plant: Plant; task: TaskDef; start: string; end: string }
export interface Planned extends Occurrence {
  /** 'ok' dans la période, 'early'/'after' juste à côté, 'late' période déjà finie aujourd'hui */
  fit: 'ok' | 'early' | 'after' | 'late'
  /** jours d'écart avec la période */
  gap: number
  /** dernière disponibilité passée où la tâche aurait pu être faite et ne l'a pas été */
  missedOn?: Slot
}
export interface SlotPlan { slot: Slot; items: Planned[] }
export interface Plan { slots: SlotPlan[]; unplaced: (Occurrence & { late: boolean })[] }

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
 * Répartit les tâches ouvertes sur les disponibilités (des plages de jours) à venir.
 * 1. Sur la première plage qui touche la bonne période : il reste ainsi une marge pour un report.
 * 2. Sinon sur la plage la plus proche de la période (MAX_GAP jours au plus).
 * 3. Une tâche en retard va sur la toute première plage.
 * 4. Ce qui n'a pas de plage est rendu dans `unplaced`, jamais ignoré.
 * Rien n'est mémorisé : une tâche non cochée est simplement encore ouverte au calcul suivant, donc reportée.
 */
export function plan(plants: Plant[], allSlots: Slot[], checks: Check[], today: string): Plan {
  const live = allSlots.filter(s => !s.deletedAt).sort((a, b) => a.date.localeCompare(b.date))
  const slots: SlotPlan[] = live.filter(s => slotEnd(s) >= today).map(slot => ({ slot, items: [] }))
  const past = live.filter(s => slotEnd(s) < today).sort((a, b) => slotEnd(a).localeCompare(slotEnd(b)))
  const last = slots.reduce((m, s) => (slotEnd(s.slot) > m ? slotEnd(s.slot) : m), today)
  const unplaced: Plan['unplaced'] = []

  for (const o of openOccurrences(plants, checks, today, addDays(last, MAX_GAP))) {
    const late = o.end < today
    // Écart entre la plage (ce qu'il en reste à partir d'aujourd'hui) et la période : négatif avant, positif après.
    const gap = ({ slot }: SlotPlan) => {
      const from = slot.date > today ? slot.date : today
      return slotEnd(slot) < o.start ? dayNum(slotEnd(slot)) - dayNum(o.start) : from > o.end ? dayNum(from) - dayNum(o.end) : 0
    }
    const near = slots.filter(s => Math.abs(gap(s)) <= MAX_GAP).sort((a, b) => Math.abs(gap(a)) - Math.abs(gap(b)))
    const sp = late ? slots[0] : near[0]
    if (!sp) { unplaced.push({ ...o, late }); continue }
    const g = gap(sp)
    const missedOn = past.filter(s => slotEnd(s) >= o.start && slotEnd(s) >= o.plant.addedOn).at(-1)
    sp.items.push({ ...o, gap: Math.abs(g), missedOn, fit: late ? 'late' : g === 0 ? 'ok' : g < 0 ? 'early' : 'after' })
  }
  return { slots, unplaced }
}

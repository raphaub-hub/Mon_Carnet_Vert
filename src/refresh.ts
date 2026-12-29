import { CATALOG, CATALOG_V } from './catalog'
import type { Plant, TaskDef } from './model'

/** Ce qu'une plante déjà au jardin gagnerait à suivre le catalogue actuel. */
export interface Refresh { plant: Plant; added: TaskDef[]; moved: TaskDef[]; next: Plant }

/**
 * Une période modifiée à la main n'a plus de `src` : on n'y touche pas. Une tâche absente du jardin n'est ajoutée
 * que si elle est arrivée au catalogue après la plante (`v`) : sinon, c'est qu'elle a été supprimée exprès.
 * Nom et fréquence d'une tâche existante restent ceux du jardin.
 */
export function refresh(plant: Plant): Refresh | null {
  const entry = plant.catalogKey && CATALOG.find(c => c.key === plant.catalogKey)
  const from = plant.catalogV ?? 1
  if (!entry || plant.deletedAt || from >= CATALOG_V) return null
  const moved: TaskDef[] = []
  const tasks = plant.tasks.map(t => {
    const c = t.src && entry.tasks.find(x => x.id === t.id)
    if (!c || (c.start === t.start && c.end === t.end && c.src === t.src && c.note === t.note)) return t
    const n = { ...t, start: c.start, end: c.end, src: c.src, note: c.note }
    if (c.start !== t.start || c.end !== t.end) moved.push(n)
    return n
  })
  const added = entry.tasks.filter(c => (c.v ?? 1) > from && !tasks.some(t => t.id === c.id))
  return { plant, added, moved, next: { ...plant, catalogV: CATALOG_V, tasks: [...tasks, ...added] } }
}

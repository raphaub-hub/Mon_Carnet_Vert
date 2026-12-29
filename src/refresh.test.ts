import { expect, test } from 'vitest'
import { CATALOG, CATALOG_V, FACTS } from './catalog'
import type { Plant } from './model'
import { refresh } from './refresh'

const entry = CATALOG.find(c => c.tasks.length > 1 && c.tasks.every(t => !t.v))!
const plant = (over: Partial<Plant>): Plant => ({ id: 'p', name: 'x', variety: '', place: '', addedOn: '2026-01-01', updatedAt: 0, catalogKey: entry.key, tasks: entry.tasks, ...over })

test('période du catalogue corrigée, nom et fréquence du jardin conservés', () => {
  const old = { ...entry.tasks[0], start: '01-01', end: '01-02', label: 'Mon nom', freq: 'Tous les 5 ans' }
  const r = refresh(plant({ tasks: [old] }))!
  expect(r.next.tasks[0]).toMatchObject({ start: entry.tasks[0].start, end: entry.tasks[0].end, label: 'Mon nom', freq: 'Tous les 5 ans' })
  expect(r.moved).toHaveLength(1)
  expect(refresh(r.next)).toBeNull()
})
test('période modifiée à la main et tâche supprimée : intactes', () => {
  const mine = { ...entry.tasks[0], start: '01-01', end: '01-02', src: undefined }
  const r = refresh(plant({ tasks: [mine] }))!
  expect(r.next.tasks).toEqual([mine])
  expect(r.moved.length + r.added.length).toBe(0)
})
test('soin arrivé au catalogue après la plante : ajouté une fois', () => {
  const e = CATALOG.find(c => c.tasks.some(t => t.v === CATALOG_V))
  if (!e) return
  const r = refresh(plant({ catalogKey: e.key, tasks: e.tasks.filter(t => !t.v) }))!
  expect(r.added).toEqual(e.tasks.filter(t => t.v))
})
test('plante hors catalogue ou déjà à jour : rien', () => {
  expect(refresh(plant({ catalogKey: undefined }))).toBeNull()
  expect(refresh(plant({ catalogV: CATALOG_V }))).toBeNull()
})
test('infos « à savoir » rattachées à des plantes existantes', () => {
  expect(Object.keys(FACTS).filter(k => !CATALOG.some(c => c.key === k))).toEqual([])
})

import { openDB, type IDBPDatabase } from 'idb'
import { useSyncExternalStore } from 'react'
import type { Check, Plant, Slot } from './model'

export interface Data { plants: Plant[]; slots: Slot[]; checks: Check[] }
type Table = keyof Data
const TABLES: Table[] = ['plants', 'slots', 'checks']

let db: IDBPDatabase | null = null
let data: Data = { plants: [], slots: [], checks: [] }
let error = ''
const subs = new Set<() => void>()
const emit = () => subs.forEach(f => f())

export async function load(seed?: () => Data) {
  try {
    db = await openDB('mon-carnet-vert', 1, { upgrade: d => TABLES.forEach(t => d.createObjectStore(t, { keyPath: 'id' })) })
    const [plants, slots, checks] = await Promise.all(TABLES.map(t => db!.getAll(t)))
    data = { plants, slots, checks }
    navigator.storage?.persist?.().catch(() => {})
  } catch { error = 'Ce navigateur refuse l’enregistrement : rien ne sera gardé après fermeture.' }
  if (seed && !data.plants.length && !data.slots.length) await replaceAll(seed())
  emit()
}

const write = async (f: () => Promise<unknown>) => {
  if (!db) return
  try { await f() } catch { error = 'La dernière modification n’a pas pu être enregistrée.'; emit() }
}
export function put<T extends Table>(table: T, row: Data[T][number]) {
  const r = { ...row, updatedAt: Date.now() } as Data[T][number]
  const rows = data[table] as { id: string }[]
  data = { ...data, [table]: rows.some(x => x.id === r.id) ? rows.map(x => (x.id === r.id ? r : x)) : [...rows, r] }
  emit()
  return write(() => db!.put(table, r))
}
/** Suppression douce : la ligne reste, datée, pour une synchronisation future. */
export const remove = <T extends Table>(table: T, row: Data[T][number]) => put(table, { ...row, deletedAt: Date.now() })

export async function replaceAll(d: Data) {
  data = d
  emit()
  await write(async () => {
    const tx = db!.transaction(TABLES, 'readwrite')
    for (const t of TABLES) { tx.objectStore(t).clear(); for (const r of d[t]) tx.objectStore(t).put(r) }
    await tx.done
  })
}
export const exportJson = () => JSON.stringify({ app: 'mon-carnet-vert', version: 1, ...data }, null, 1)
export function parseBackup(text: string): Data {
  const d = JSON.parse(text)
  const date = /^\d{4}-\d\d-\d\d$/, md = /^\d\d-\d\d$/
  const ok = d?.app === 'mon-carnet-vert' && d.version === 1 && TABLES.every(t => Array.isArray(d[t]) && d[t].every((r: any) => typeof r?.id === 'string'))
    && d.plants.every((p: any) => typeof p.name === 'string' && date.test(p.addedOn) && Array.isArray(p.tasks)
      && p.tasks.every((t: any) => typeof t.label === 'string' && md.test(t.start) && md.test(t.end)))
    && d.slots.every((s: any) => date.test(s.date) && (s.end === undefined || (date.test(s.end) && s.end >= s.date)))
  if (!ok) throw new Error('format')
  return { plants: d.plants, slots: d.slots, checks: d.checks }
}
const sub = (f: () => void) => (subs.add(f), () => void subs.delete(f))
export const useData = () => useSyncExternalStore(sub, () => data)
export const useStoreError = () => useSyncExternalStore(sub, () => error)

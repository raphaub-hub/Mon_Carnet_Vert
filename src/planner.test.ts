import { expect, test } from 'vitest'
import { fmt, fmtRange, type Check, type Plant, type Slot, type TaskDef } from './model'
import { openOccurrences, plan } from './planner'
import { CATALOG, repotTask, matchCatalog } from './catalog'

const task = (id: string, start: string, end: string): TaskDef => ({ id, label: id, kind: 'taille', start, end })
const plant = (id: string, tasks: TaskDef[], addedOn = '2026-01-01'): Plant => ({ id, name: id, variety: '', place: '', addedOn, tasks, updatedAt: 0 })
const slot = (date: string, end?: string): Slot => ({ id: date, date, end, updatedAt: 0 })
const done = (id: string): Check => ({ id, status: 'done', on: '2026-03-01', updatedAt: 0 })
const ids = (p: ReturnType<typeof plan>) => p.slots.map(s => s.items.map(i => i.id))

test('période à cheval sur deux années', () => {
  const o = openOccurrences([plant('p', [task('t', '12-01', '02-29')])], [], '2027-01-10', '2027-01-20')
  expect(o.map(x => [x.start, x.end])).toEqual([['2026-12-01', '2027-02-28']])
})
test('non coché : reporté à la dispo suivante et signalé', () => {
  const p = [plant('a', [task('t', '03-01', '04-30')]), plant('b', [task('t', '03-01', '04-30')])]
  const r = plan(p, [slot('2026-03-07'), slot('2026-04-04')], [done('a:t:2026')], '2026-03-08')
  expect(ids(r)).toEqual([['b:t:2026']])
  expect(r.slots[0].items[0]).toMatchObject({ missedOn: { date: '2026-03-07' }, fit: 'ok' })
})
test('plage de jours : première qui touche la période, même en cours', () => {
  const p = [plant('p', [task('t', '02-05', '04-08')])]
  const s = [slot('2026-02-02', '2026-02-06'), slot('2026-04-05', '2026-04-10')]
  expect(ids(plan(p, s, [], '2026-01-10'))).toEqual([['p:t:2026'], []])
  expect(ids(plan(p, s, [], '2026-02-06'))).toEqual([['p:t:2026'], []])
  const r = plan(p, s, [], '2026-02-07')
  expect(r.slots[0].items[0]).toMatchObject({ fit: 'ok', missedOn: { date: '2026-02-02' } })
  // le 9 avril la plage court encore mais la période est finie : retard, toujours visible
  expect(plan(p, s, [], '2026-04-09').slots[0].items[0].fit).toBe('late')
})
test('ancienne disponibilité avec des heures : lue comme un seul jour', () => {
  const old = { id: 'x', date: '2026-03-07', minutes: 120, updatedAt: 0 } as Slot
  expect(ids(plan([plant('p', [task('t', '03-01', '03-31')])], [old], [], '2026-03-01'))).toEqual([['p:t:2026']])
})
test('retard toujours dû, placé et marqué', () => {
  const r = plan([plant('p', [task('t', '03-01', '03-31')])], [slot('2026-06-01')], [], '2026-05-20')
  expect(r.slots[0].items[0].fit).toBe('late')
})
test("pas de retard hérité d'avant l'ajout de la plante", () => {
  expect(openOccurrences([plant('p', [task('t', '03-01', '03-31')], '2026-05-01')], [], '2026-05-20', '2026-12-31')).toEqual([])
})
test('hors période : dispo la plus proche, sinon signalée', () => {
  const p = [plant('p', [task('t', '03-10', '03-20')])]
  const r = plan(p, [slot('2026-02-25'), slot('2026-03-25')], [], '2026-02-01')
  expect(r.slots[1].items[0]).toMatchObject({ fit: 'after', gap: 5 })
  expect(plan(p, [slot('2026-06-01')], [], '2026-02-01').unplaced).toHaveLength(1)
})
test('rien ne disparaît : chaque tâche ouverte est placée ou signalée', () => {
  const p = CATALOG.map(c => plant(c.key, c.tasks))
  const slots = [5, 40, 80, 130, 200, 280].map((n, i) => slot(new Date(Date.UTC(2026, 0, 1 + n)).toISOString().slice(0, 10), new Date(Date.UTC(2026, 0, 1 + n + i)).toISOString().slice(0, 10)))
  for (const today of ['2026-01-01', '2026-04-15', '2026-09-01']) {
    const r = plan(p, slots, [], today)
    const seen = [...ids(r).flat(), ...r.unplaced.map(o => o.id)]
    const last = r.slots.at(-1)!.slot.end!
    const open = openOccurrences(p, [], today, new Date(Date.parse(last) + 21 * 864e5).toISOString().slice(0, 10)).map(o => o.id)
    expect(seen.sort()).toEqual(open.sort())
    expect(new Set(seen).size).toBe(seen.length)
  }
})
test('catalogue valide et rapprochement des noms scientifiques', () => {
  expect(new Set(CATALOG.map(c => c.key)).size).toBe(CATALOG.length)
  for (const c of CATALOG) {
    expect(new Set(c.tasks.map(t => t.id)).size, c.key).toBe(c.tasks.length)
    for (const t of c.tasks) for (const d of [t.start, t.end]) expect(d, c.key).toMatch(/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/)
  }
  expect(matchCatalog('Hydrangea paniculata')?.key).toBe('hortensia-panicule')
  expect(matchCatalog('Hydrangea macrophylla')?.key).toBe('hortensia')
  expect(repotTask('olivier')).toMatchObject({ kind: 'rempotage', start: '02-15' })
  expect(matchCatalog('Rosa gallica')?.key).toBe('rosier')
  for (const [l, k] of [['Zantedeschia aethiopica', 'arum'], ['Musa basjoo', 'bananier'], ['Canna indica', 'canna'], ['Anemone hupehensis', 'anemone-japon'], ['Anemone coronaria', 'anemone-printemps'], ['Olea europaea', 'olivier']])
    expect(matchCatalog(l)?.key).toBe(k)
  expect(matchCatalog('Quercus robur')).toBeUndefined()
})
test('dates en français', () => {
  expect(fmt('2026-03-01')).toBe('1er mars')
  expect(fmtRange('2026-02-02', '2026-02-06')).toBe('du 2 au 6 février')
  expect(fmtRange('2026-02-28', '2026-03-01')).toBe('du 28 février au 1er mars')
  expect(fmtRange('2026-03-01', '2026-03-01')).toBe('le 1er mars')
  expect(fmt('2026-03-21')).toBe('21 mars')
  expect(fmt('2026-03-01', { month: 'long', year: 'numeric' })).toBe('mars 2026')
})

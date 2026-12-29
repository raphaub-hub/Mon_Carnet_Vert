import { expect, test } from 'vitest'
import { CATALOG, matchCatalog } from './catalog'
import { ALIASES, searchCatalog } from './search'

const first = (q: string) => searchCatalog(q)[0]?.entry.key
test('noms courants, accents, petits mots, pluriels, ordre, fautes', () => {
  for (const [q, key] of Object.entries({
    "arum d'Éthiopie": 'arum', 'arum d’ethiopie': 'arum', 'arum ethiopie': 'arum', calla: 'arum', arums: 'arum', 'fatsia du Japon': 'fatsia', 'aralia du japon': 'fatsia',
    'anémones du japon': 'anemone-japon', bananiers: 'bananier', balisier: 'canna', oliviers: 'olivier', olivié: 'olivier', hortensias: 'hortensia', hortansia: 'hortensia',
    'japon anemone': 'anemone-japon', tulipes: 'bulbes-printemps', 'Olea europaea': 'olivier', bouganvillier: 'bougainvillier', rhododendrom: 'rhododendron', 'lauriers roses': 'laurier-rose',
    'laurier sauce': 'laurier-sauce', potimarron: 'courge', geranium: 'pelargonium', cassis: 'cassissier', 'pommes de terre': 'pomme-de-terre',
  })) expect(first(q), q).toBe(key)
  expect(searchCatalog('potimarron')[0].name).toMatch(/potimarron/)
  expect(searchCatalog('tulipe')[0].name).toBe('Tulipe')
  expect(searchCatalog('xyzabc')).toEqual([])
  expect(searchCatalog('du')).toEqual([])
})
test('chaque plante et chaque autre nom se retrouve par son propre nom', () => {
  for (const c of CATALOG) for (const n of [c.name, ...(ALIASES[c.key] ?? [])])
    expect(searchCatalog(n).map(h => h.entry.key), n).toContain(c.key)
})
test('photo : chaque nom latin mène à sa plante', () => {
  for (const c of CATALOG) for (const l of c.latin) expect(matchCatalog(l)?.key, l).toBe(c.key)
})

test('variété inconnue : la plante est proposée quand même', () => {
  const names = (q: string) => searchCatalog(q).map(h => h.name)
  expect(names('Glycine du Japon')).toEqual(['Glycine du Japon'])
  expect(names('glycine blanche')).toEqual(['Glycine'])
  expect(names('arbre inconnu')).toEqual([])
})

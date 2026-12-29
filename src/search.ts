import { CATALOG, matchCatalog, type CatalogEntry } from './catalog'

/** Autres noms courants. Celui qui répond à la recherche devient le nom de la plante ajoutée. */
export const ALIASES: Record<string, string[]> = {
  "arum": ["Calla", "Zantedeschia", "Lis arum", "Arum blanc", "Arum des fleuristes", "Gouet"],
  "fatsia": ["Aralia du Japon", "Fatsia japonica"],
  "bananier": ["Bananier du Japon", "Musa basjoo", "Bananier d’Abyssinie"],
  "canna": ["Balisier"],
  "laurier-cerise": ["Laurière", "Laurelle", "Laurier du Caucase"],
  "laurier-rose": ["Oléandre"],
  "laurier-tin": ["Viorne tin"],
  "laurier-sauce": ["Laurier noble"],
  "buddleia": ["Buddleja", "Lilas d’été"],
  "hibiscus": ["Althéa", "Mauve en arbre", "Ketmie"],
  "cognassier-japon": ["Pommier du Japon"],
  "oranger-mexique": ["Choisya"],
  "pelargonium": ["Pélargonium", "Géranium lierre"],
  "vivaces": ["Géranium vivace", "Échinacée", "Rudbeckia", "Phlox", "Aster", "Népéta", "Campanule", "Marguerite"],
  "bulbes-printemps": ["Tulipe", "Narcisse", "Jonquille", "Crocus", "Muscari", "Jacinthe", "Perce-neige"],
  "graminees": ["Miscanthus", "Pennisetum", "Calamagrostis", "Panicum", "Herbe aux écouvillons"],
  "hellebore": ["Rose de Noël"],
  "strelitzia": ["Oiseau du paradis"],
  "palmier-chanvre": ["Palmier de Chine", "Palmier de Chusan"],
  "palmier-nain": ["Palmier doum"],
  "callistemon": ["Goupillon"],
  "colocasia": ["Taro"],
  "brugmansia": ["Datura"],
  "eucomis": ["Lis ananas"],
  "alstroemere": ["Lis du Pérou"],
  "gazon": ["Gazon", "Herbe"],
  "anemone-printemps": ["Anémone de Caen", "Anémone des fleuristes", "Anémone des bois", "Anémone blanda"],
  "anemone-japon": ["Anémone d’automne"],
  "passiflore": ["Fruit de la passion"],
  "mimosa": ["Mimosa d’hiver"],
  "jasmin-etoile": ["Faux jasmin", "Trachelospermum", "Rhyncospermum"],
  "weigelia": ["Weigela"],
  "seringat": ["Jasmin des poètes"],
  "troene": ["Haie de troène"],
  "thuya": ["Cyprès", "Leylandii", "Haie de thuyas"],
  "hetre": ["Charme", "Charmille", "Haie de charme"],
  "clematite-ete": ["Clématite"],
  "pivoine": ["Pivoine"],
  "hemerocalle": ["Lis d’un jour"],
  "crocosmia": ["Montbretia"],
  "agave": ["Aloès", "Aloe vera"],
  "bougainvillier": ["Bougainvillée"],
  "cerisier-japon": ["Cerisier à fleurs", "Prunus à fleurs"],
  "groseillier-maquereau": ["Groseille à maquereau"],
  "groseillier": ["Groseille"],
  "framboisier": ["Framboise"],
  "murier-ronce": ["Mûre", "Mûrier"],
  "cassissier": ["Cassis"],
  "menthe": ["Ciboulette"],
  "citronnier": ["Agrumes", "Citron"],
  "mandarinier": ["Oranger", "Kumquat", "Mandarinier", "Clémentinier", "Calamondin"],
  "prunier": ["Mirabellier", "Quetschier"],
  "sedum": ["Sédum"],
  "cotinus": ["Arbre à perruque"],
  "eleagnus": ["Chalef", "Olivier de Bohême"],
  "petunia": ["Surfinia", "Calibrachoa"],
  "courge": ["Potiron", "Potimarron", "Butternut"],
  "sureau": ["Sureau noir"],
  "kaki": ["Kaki"],
  "delphinium": ["Pied d’alouette"],
  "sauge": ["Sauge officinale", "Sauge arbustive"],
  "rose-tremiere": ["Rose trémière", "Passerose"],
  "berberis": ["Épine-vinette"],
  "plumbago": ["Dentelaire"],
  "bignone": ["Campsis", "Trompette de Virginie"],
  "bambou": ["Fargesia"],
  "hosta": ["Funkia"],
  "kiwi": ["Kiwaï"],
  "aubergine": ["Aubergine"],
  "poivron": ["Piment"],
  "rhododendron": ["Rhodo"],
  "dipladenia": ["Mandevilla"],
  "vigne": ["Vigne", "Raisin"],
  "glycine": ["Glycine du Japon", "Glycine de Chine", "Wisteria"],
  "romarin": ["Romarin rampant"],
  "tomate": ["Tomate cerise"],
  "ail": ["Échalote"],
}

const SMALL = new Set(['a', 'au', 'aux', 'd', 'de', 'des', 'du', 'en', 'et', 'l', 'la', 'le', 'les', 'ou'])
/** Trop vagues pour chercher une plante avec ce seul mot. */
const VAGUE = new Set(['arbre', 'arbuste', 'bulbe', 'faux', 'fausse', 'fleur', 'grand', 'grande', 'haie', 'herbe', 'petit', 'petite', 'plante', 'pied'])
const words = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/gi, 'oe').toLowerCase()
  .split(/[^a-z0-9]+/).filter(w => w && !SMALL.has(w)).map(w => (w.length > 3 ? w.replace(/[sx]$/, '') : w))

/** Nombre de fautes pour passer de `q` au début de `w` (une inversion de lettres compte pour une). */
function typos(q: string, w: string): number {
  let two: number[] = [], prev = Array.from({ length: w.length + 1 }, (_, j) => j)
  for (let i = 1; i <= q.length; i++) {
    const row = [i]
    for (let j = 1; j <= w.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (q[i - 1] === w[j - 1] ? 0 : 1))
      if (i > 1 && j > 1 && q[i - 1] === w[j - 2] && q[i - 2] === w[j - 1]) row[j] = Math.min(row[j], two[j - 2] + 1)
    }
    two = prev; prev = row
  }
  return Math.min(...prev)
}
const exact = (q: string, w: string) => w.startsWith(q)
const close = (q: string, w: string) => exact(q, w) || (q.length >= 4 && typos(q, w) <= (q.length >= 8 ? 2 : 1))

export interface Hit { entry: CatalogEntry; name: string }
/** Chaque mot tapé doit se retrouver, dans n'importe quel ordre. Les fautes ne sont tolérées que sans résultat exact. */
export function searchCatalog(text: string): Hit[] {
  const q = words(text)
  if (!q.length) return []
  for (const same of [exact, close]) {
    const has = (s: string) => { const ws = words(s); return q.every(x => ws.some(w => same(x, w))) }
    const hits = CATALOG.flatMap(entry => {
      const names = ALIASES[entry.key] ?? []
      if (has(entry.name)) return [{ entry, name: entry.name, rank: same(q[0], words(entry.name)[0]) ? 0 : 1 }]
      const alias = names.find(has)
      if (alias) return [{ entry, name: alias, rank: 1 }]
      return entry.latin.some(has) || has([entry.name, ...names, ...entry.latin].join(' ')) ? [{ entry, name: entry.name, rank: 2 }] : []
    })
    if (hits.length) return hits.sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name, 'fr')).map(({ entry, name }) => ({ entry, name }))
  }
  // Nom latin complet dont seul le genre est au catalogue.
  const entry = matchCatalog(text)
  if (entry) return [{ entry, name: entry.name }]
  // « glycine blanche », « rosier rouge » : le premier mot suffit quand le reste est inconnu.
  if (q.length < 2 || q[0].length < 4 || VAGUE.has(q[0])) return []
  return CATALOG.flatMap(entry => {
    const name = [entry.name, ...(ALIASES[entry.key] ?? [])].find(n => words(n)[0] === q[0])
    return name ? [{ entry, name }] : []
  })
}

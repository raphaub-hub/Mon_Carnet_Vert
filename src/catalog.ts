import type { TaskDef } from './model'

export interface CatalogEntry { key: string; name: string; latin: string[]; tasks: TaskDef[] }

/** D'où vient chaque période. « usage » : pas de source citée, à relire. */
export const SOURCES: Record<string, { name: string; url?: string }> = {
  gamma: { name: 'Calendrier des tailles GAMMA', url: 'https://www.gamma.be/fr/conseils-bricolage/a/calendrier-des-tailles' },
  consoglobe: { name: 'consoGlobe', url: 'https://www.consoglobe.com/calendrier-jardin-mois-par-mois-cg' },
  jardinermalin: { name: 'Jardiner Malin', url: 'https://www.jardiner-malin.fr/fiche/taille-arbuste-a-fleurs.html' },
  rhs: { name: 'Royal Horticultural Society', url: 'https://www.rhs.org.uk/plants/types/perennials/dividing' },
  plantura: { name: 'Plantura', url: 'https://plantura.garden/uk/?p=18565' },
  usage: { name: 'Usage courant, à vérifier pour votre jardin' },
}

/** Rempotage ajouté quand la plante est cultivée en pot. */
const REPOT: TaskDef = {
  id: 'rempoter', label: 'Rempoter', kind: 'rempotage', start: '03-01', end: '04-30', minutes: 30, freq: 'Tous les 2 à 3 ans',
  note: 'Les autres années, remplacez seulement les premiers centimètres de terreau.', src: 'jardinermalin',
}
const REPOT_FOR: Record<string, Partial<TaskDef>> = {
  'laurier-rose': { freq: 'Chaque année jusqu’à 1,50 m de haut, puis tous les 2 à 3 ans' },
  olivier: { start: '02-15', end: '03-31', freq: 'Tous les 2 à 3 ans, chaque année pour un jeune arbre', src: 'plantura' },
}
export const repotTask = (key?: string): TaskDef => ({ ...REPOT, ...(key && REPOT_FOR[key]) })
export const ALWAYS_POTTED = ['citronnier', 'pelargonium']

/** Rapproche un nom scientifique du catalogue : le nom d'espèce l'emporte sur le genre seul. */
export function matchCatalog(scientific: string): CatalogEntry | undefined {
  const s = scientific.toLowerCase().replace(/[×]/g, '').replace(/\s+/g, ' ').trim() + ' '
  let best: CatalogEntry | undefined, len = 0
  for (const c of CATALOG) for (const l of c.latin)
    if (s.startsWith(l.toLowerCase() + ' ') && l.length > len) { best = c; len = l.length }
  return best
}

export const CATALOG: CatalogEntry[] = [
  { key: "rosier", name: "Rosier", latin: ["Rosa"], tasks: [
    {"id": "taille-principale", "label": "Taille principale", "kind": "taille", "start": "03-01", "end": "03-31", "minutes": 20, "src": "gamma", "note": "Coupez au-dessus d’un œil tourné vers l’extérieur, hors gel."},
    {"id": "fleurs-fanees-et-taille-legere", "label": "Fleurs fanées et taille légère", "kind": "taille", "start": "08-01", "end": "10-15", "minutes": 10, "src": "gamma"},
    {"id": "engrais-rosier", "label": "Engrais rosier", "kind": "engrais", "start": "04-01", "end": "04-30", "minutes": 5, "src": "usage"},
  ] },
  { key: "hortensia", name: "Hortensia à grandes feuilles", latin: ["Hydrangea macrophylla", "Hydrangea serrata"], tasks: [
    {"id": "couper-les-fleurs-seches", "label": "Couper les fleurs sèches", "kind": "taille", "start": "03-15", "end": "04-15", "minutes": 15, "src": "gamma", "note": "Coupez juste au-dessus de la première paire de gros bourgeons."},
    {"id": "compost-au-pied", "label": "Compost au pied", "kind": "engrais", "start": "03-01", "end": "04-15", "minutes": 10, "src": "usage"},
    {"id": "paillage-frais-avant-lete", "label": "Paillage frais avant l’été", "kind": "protection", "start": "05-15", "end": "06-15", "minutes": 10, "src": "usage"},
  ] },
  { key: "hortensia-panicule", name: "Hortensia paniculé", latin: ["Hydrangea paniculata"], tasks: [
    {"id": "taille-courte", "label": "Taille courte", "kind": "taille", "start": "03-01", "end": "04-30", "minutes": 20, "src": "gamma"},
    {"id": "compost-au-pied", "label": "Compost au pied", "kind": "engrais", "start": "03-01", "end": "04-15", "minutes": 10, "src": "usage"},
  ] },
  { key: "hortensia-annabelle", name: "Hortensia Annabelle", latin: ["Hydrangea arborescens"], tasks: [
    {"id": "taille-courte", "label": "Taille courte", "kind": "taille", "start": "02-01", "end": "04-30", "minutes": 15, "src": "gamma"},
    {"id": "compost-au-pied", "label": "Compost au pied", "kind": "engrais", "start": "03-01", "end": "04-15", "minutes": 10, "src": "usage"},
  ] },
  { key: "hortensia-grimpant", name: "Hortensia grimpant", latin: ["Hydrangea petiolaris", "Hydrangea anomala"], tasks: [
    {"id": "taille-dentretien", "label": "Taille d’entretien", "kind": "taille", "start": "08-01", "end": "08-31", "minutes": 30, "src": "gamma"},
  ] },
  { key: "lavande", name: "Lavande", latin: ["Lavandula"], tasks: [
    {"id": "taille-de-printemps", "label": "Taille de printemps", "kind": "taille", "start": "03-15", "end": "04-15", "minutes": 10, "src": "gamma", "note": "Ne coupez pas dans le vieux bois."},
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "08-01", "end": "09-30", "minutes": 15, "src": "gamma"},
  ] },
  { key: "buddleia", name: "Arbre aux papillons", latin: ["Buddleja davidii", "Buddleja"], tasks: [
    {"id": "taille-courte", "label": "Taille courte", "kind": "taille", "start": "03-15", "end": "04-30", "minutes": 20, "src": "gamma"},
  ] },
  { key: "forsythia", name: "Forsythia", latin: ["Forsythia"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "05-01", "end": "05-31", "minutes": 30, "src": "gamma"},
  ] },
  { key: "lilas", name: "Lilas", latin: ["Syringa"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "06-01", "end": "07-31", "minutes": 30, "src": "gamma"},
  ] },
  { key: "seringat", name: "Seringat", latin: ["Philadelphus"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "07-01", "end": "07-31", "minutes": 25, "src": "gamma"},
  ] },
  { key: "groseillier-fleurs", name: "Groseillier à fleurs", latin: ["Ribes sanguineum"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "05-01", "end": "05-31", "minutes": 20, "src": "gamma"},
  ] },
  { key: "weigelia", name: "Weigelia", latin: ["Weigela"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "06-01", "end": "06-30", "minutes": 25, "src": "usage", "note": "Juste après la floraison de printemps."},
  ] },
  { key: "cognassier-japon", name: "Cognassier du Japon", latin: ["Chaenomeles"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "04-15", "end": "06-15", "minutes": 25, "src": "jardinermalin"},
  ] },
  { key: "camelia", name: "Camélia", latin: ["Camellia japonica", "Camellia"], tasks: [
    {"id": "taille-legere-apres-floraison", "label": "Taille légère après floraison", "kind": "taille", "start": "05-01", "end": "05-31", "minutes": 15, "src": "gamma"},
    {"id": "engrais-terre-de-bruyere", "label": "Engrais terre de bruyère", "kind": "engrais", "start": "03-15", "end": "04-30", "minutes": 5, "src": "usage"},
  ] },
  { key: "rhododendron", name: "Rhododendron", latin: ["Rhododendron"], tasks: [
    {"id": "fleurs-fanees-et-taille-legere", "label": "Fleurs fanées et taille légère", "kind": "taille", "start": "05-01", "end": "05-31", "minutes": 20, "src": "gamma"},
    {"id": "engrais-terre-de-bruyere", "label": "Engrais terre de bruyère", "kind": "engrais", "start": "03-15", "end": "04-30", "minutes": 5, "src": "usage"},
  ] },
  { key: "azalee", name: "Azalée", latin: ["Rhododendron molle", "Rhododendron simsii", "Rhododendron indicum", "Rhododendron japonicum"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "06-15", "end": "07-31", "minutes": 15, "src": "gamma"},
    {"id": "engrais-terre-de-bruyere", "label": "Engrais terre de bruyère", "kind": "engrais", "start": "03-15", "end": "04-30", "minutes": 5, "src": "usage"},
  ] },
  { key: "magnolia", name: "Magnolia", latin: ["Magnolia"], tasks: [
    {"id": "taille-legere-si-besoin", "label": "Taille légère, si besoin", "kind": "taille", "start": "06-01", "end": "06-15", "minutes": 20, "src": "gamma"},
  ] },
  { key: "erable-japon", name: "Érable du Japon", latin: ["Acer palmatum", "Acer japonicum"], tasks: [
    {"id": "taille-legere-si-besoin", "label": "Taille légère, si besoin", "kind": "taille", "start": "07-01", "end": "08-31", "minutes": 20, "src": "gamma"},
    {"id": "paillage-du-pied", "label": "Paillage du pied", "kind": "protection", "start": "05-01", "end": "06-15", "minutes": 10, "src": "usage"},
  ] },
  { key: "laurier-cerise", name: "Laurier-cerise (laurier palme)", latin: ["Prunus laurocerasus"], tasks: [
    {"id": "premiere-taille", "label": "Première taille", "kind": "taille", "start": "03-01", "end": "04-30", "minutes": 60, "src": "gamma"},
    {"id": "seconde-taille", "label": "Seconde taille", "kind": "taille", "start": "08-01", "end": "09-30", "minutes": 60, "src": "gamma"},
  ] },
  { key: "laurier-portugal", name: "Laurier du Portugal", latin: ["Prunus lusitanica"], tasks: [
    {"id": "premiere-taille", "label": "Première taille", "kind": "taille", "start": "03-01", "end": "04-30", "minutes": 60, "src": "gamma"},
    {"id": "seconde-taille", "label": "Seconde taille", "kind": "taille", "start": "08-01", "end": "09-30", "minutes": 60, "src": "gamma"},
  ] },
  { key: "laurier-tin", name: "Laurier-tin", latin: ["Viburnum tinus"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "03-01", "end": "04-30", "minutes": 30, "src": "gamma"},
  ] },
  { key: "laurier-rose", name: "Laurier-rose", latin: ["Nerium oleander"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-01", "end": "03-31", "minutes": 20, "src": "consoglobe", "note": "Plante toxique : portez des gants."},
    {"id": "protection-contre-le-gel", "label": "Protection contre le gel", "kind": "protection", "start": "11-01", "end": "12-15", "minutes": 15, "src": "usage"},
  ] },
  { key: "buis", name: "Buis", latin: ["Buxus"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "05-01", "end": "10-31", "minutes": 45, "src": "gamma"},
    {"id": "chercher-la-pyrale", "label": "Chercher la pyrale", "kind": "soin", "start": "03-15", "end": "05-15", "minutes": 10, "src": "usage", "note": "Inspectez l’intérieur du feuillage."},
  ] },
  { key: "troene", name: "Troène", latin: ["Ligustrum"], tasks: [
    {"id": "premiere-taille", "label": "Première taille", "kind": "taille", "start": "06-01", "end": "06-30", "minutes": 60, "src": "gamma"},
    {"id": "seconde-taille", "label": "Seconde taille", "kind": "taille", "start": "09-01", "end": "09-30", "minutes": 60, "src": "gamma"},
  ] },
  { key: "thuya", name: "Thuya ou cyprès de Leyland", latin: ["Thuja", "Cupressocyparis", "Hesperocyparis", "Cupressus"], tasks: [
    {"id": "premiere-taille", "label": "Première taille", "kind": "taille", "start": "06-01", "end": "06-15", "minutes": 60, "src": "gamma"},
    {"id": "seconde-taille", "label": "Seconde taille", "kind": "taille", "start": "08-01", "end": "09-30", "minutes": 60, "src": "gamma", "note": "Ne coupez jamais dans le bois nu."},
  ] },
  { key: "if", name: "If", latin: ["Taxus"], tasks: [
    {"id": "premiere-taille", "label": "Première taille", "kind": "taille", "start": "05-01", "end": "06-30", "minutes": 45, "src": "gamma"},
    {"id": "seconde-taille", "label": "Seconde taille", "kind": "taille", "start": "08-01", "end": "09-30", "minutes": 45, "src": "gamma"},
  ] },
  { key: "hetre", name: "Haie de hêtre", latin: ["Fagus"], tasks: [
    {"id": "premiere-taille", "label": "Première taille", "kind": "taille", "start": "06-01", "end": "06-30", "minutes": 60, "src": "gamma"},
    {"id": "seconde-taille", "label": "Seconde taille", "kind": "taille", "start": "09-01", "end": "10-31", "minutes": 60, "src": "gamma"},
  ] },
  { key: "houx", name: "Houx", latin: ["Ilex"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "04-01", "end": "04-30", "minutes": 30, "src": "gamma"},
  ] },
  { key: "oranger-mexique", name: "Oranger du Mexique", latin: ["Choisya"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-01", "end": "03-31", "minutes": 20, "src": "consoglobe"},
  ] },
  { key: "hibiscus", name: "Hibiscus de jardin (althéa)", latin: ["Hibiscus syriacus"], tasks: [
    {"id": "taille-courte", "label": "Taille courte", "kind": "taille", "start": "02-15", "end": "03-20", "minutes": 20, "src": "consoglobe"},
  ] },
  { key: "amelanchier", name: "Amélanchier", latin: ["Amelanchier"], tasks: [
    {"id": "taille-dhiver-si-besoin", "label": "Taille d’hiver, si besoin", "kind": "taille", "start": "12-01", "end": "02-28", "minutes": 25, "src": "gamma"},
  ] },
  { key: "glycine", name: "Glycine", latin: ["Wisteria"], tasks: [
    {"id": "taille-dhiver", "label": "Taille d’hiver", "kind": "taille", "start": "02-01", "end": "03-31", "minutes": 45, "src": "gamma"},
    {"id": "taille-dete", "label": "Taille d’été", "kind": "taille", "start": "07-01", "end": "08-31", "minutes": 45, "src": "gamma"},
  ] },
  { key: "clematite-ete", name: "Clématite à floraison estivale", latin: ["Clematis viticella", "Clematis"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "02-01", "end": "03-31", "minutes": 15, "src": "gamma"},
  ] },
  { key: "clematite-printemps", name: "Clématite de printemps", latin: ["Clematis montana", "Clematis alpina", "Clematis armandii"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "06-01", "end": "07-31", "minutes": 20, "src": "gamma"},
  ] },
  { key: "chevrefeuille", name: "Chèvrefeuille grimpant", latin: ["Lonicera"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-01", "end": "03-31", "minutes": 30, "src": "gamma"},
  ] },
  { key: "jasmin-etoile", name: "Jasmin étoilé", latin: ["Trachelospermum"], tasks: [
    {"id": "taille-de-printemps", "label": "Taille de printemps", "kind": "taille", "start": "03-20", "end": "04-10", "minutes": 20, "src": "gamma"},
    {"id": "taille-de-fin-dete", "label": "Taille de fin d’été", "kind": "taille", "start": "08-01", "end": "09-30", "minutes": 20, "src": "gamma"},
  ] },
  { key: "jasmin-hiver", name: "Jasmin d’hiver", latin: ["Jasminum nudiflorum"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "02-20", "end": "03-15", "minutes": 20, "src": "gamma"},
  ] },
  { key: "lierre", name: "Lierre", latin: ["Hedera"], tasks: [
    {"id": "taille-de-printemps", "label": "Taille de printemps", "kind": "taille", "start": "04-01", "end": "05-31", "minutes": 30, "src": "gamma"},
    {"id": "taille-de-fin-dete", "label": "Taille de fin d’été", "kind": "taille", "start": "08-01", "end": "09-30", "minutes": 30, "src": "gamma"},
  ] },
  { key: "bambou", name: "Bambou non traçant (Fargesia)", latin: ["Fargesia"], tasks: [
    {"id": "eclaircir-les-vieilles-cannes", "label": "Éclaircir les vieilles cannes", "kind": "taille", "start": "02-01", "end": "07-31", "minutes": 30, "src": "gamma"},
  ] },
  { key: "graminees", name: "Graminées caduques", latin: ["Miscanthus", "Pennisetum", "Calamagrostis", "Panicum"], tasks: [
    {"id": "rabattre-la-touffe", "label": "Rabattre la touffe", "kind": "taille", "start": "02-20", "end": "03-15", "minutes": 10, "src": "gamma"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-01", "end": "04-30", "minutes": 25, "src": "rhs", "freq": "Tous les 2 à 3 ans, si la touffe est serrée"},
  ] },
  { key: "pampa", name: "Herbe de la pampa", latin: ["Cortaderia"], tasks: [
    {"id": "rabattre-la-touffe", "label": "Rabattre la touffe", "kind": "taille", "start": "02-20", "end": "03-15", "minutes": 30, "src": "gamma", "note": "Feuilles coupantes : gants et manches longues."},
  ] },
  { key: "vivaces", name: "Vivaces caduques", latin: ["Geranium", "Echinacea", "Phlox", "Salvia nemorosa", "Aster", "Symphyotrichum", "Hylotelephium", "Nepeta"], tasks: [
    {"id": "rabattre-les-tiges-seches", "label": "Rabattre les tiges sèches", "kind": "taille", "start": "03-01", "end": "03-31", "minutes": 10, "src": "gamma"},
    {"id": "diviser", "label": "Diviser les touffes", "kind": "plantation", "start": "03-01", "end": "04-15", "minutes": 20, "src": "jardinermalin", "note": "Surtout si elles fleurissent moins ou se dégarnissent au centre.", "freq": "Tous les 3 à 5 ans"},
  ] },
  { key: "hosta", name: "Hosta", latin: ["Hosta"], tasks: [
    {"id": "surveiller-les-limaces", "label": "Surveiller les limaces", "kind": "soin", "start": "04-01", "end": "05-31", "minutes": 5, "src": "usage"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-01", "end": "04-15", "minutes": 20, "src": "jardinermalin", "note": "Un hosta peut aussi rester en place bien plus longtemps.", "freq": "Tous les 3 à 5 ans"},
  ] },
  { key: "agapanthe", name: "Agapanthe", latin: ["Agapanthus"], tasks: [
    {"id": "nettoyer-les-feuilles-abimees", "label": "Nettoyer les feuilles abîmées", "kind": "taille", "start": "03-01", "end": "03-31", "minutes": 10, "src": "gamma"},
    {"id": "couper-les-fleurs-fanees", "label": "Couper les fleurs fanées", "kind": "taille", "start": "08-01", "end": "09-30", "minutes": 5, "src": "gamma"},
    {"id": "paillage-dhiver", "label": "Paillage d’hiver", "kind": "protection", "start": "11-01", "end": "11-30", "minutes": 10, "src": "usage"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-15", "end": "04-30", "minutes": 20, "src": "jardinermalin", "note": "Ne divisez pas trop souvent.", "freq": "Pas plus d’une fois tous les 4 à 5 ans"},
  ] },
  { key: "hellebore", name: "Hellébore", latin: ["Helleborus"], tasks: [
    {"id": "couper-les-vieilles-feuilles", "label": "Couper les vieilles feuilles", "kind": "taille", "start": "01-20", "end": "02-15", "minutes": 10, "src": "gamma"},
  ] },
  { key: "dahlia", name: "Dahlia", latin: ["Dahlia"], tasks: [
    {"id": "planter-les-tubercules", "label": "Planter les tubercules", "kind": "plantation", "start": "04-15", "end": "05-15", "minutes": 15, "src": "usage"},
    {"id": "rentrer-ou-pailler-les-tubercules", "label": "Rentrer ou pailler les tubercules", "kind": "protection", "start": "10-20", "end": "11-20", "minutes": 20, "src": "usage"},
  ] },
  { key: "bulbes-printemps", name: "Bulbes de printemps", latin: ["Tulipa", "Narcissus", "Crocus", "Muscari", "Hyacinthus"], tasks: [
    {"id": "planter-les-bulbes", "label": "Planter les bulbes", "kind": "plantation", "start": "09-15", "end": "11-30", "minutes": 20, "src": "consoglobe"},
  ] },
  { key: "pommier", name: "Pommier", latin: ["Malus domestica", "Malus"], tasks: [
    {"id": "taille-dhiver", "label": "Taille d’hiver", "kind": "taille", "start": "12-01", "end": "02-28", "minutes": 60, "src": "gamma", "note": "Par temps sec et hors gel."},
    {"id": "taille-dete", "label": "Taille d’été", "kind": "taille", "start": "06-15", "end": "07-31", "minutes": 30, "src": "gamma"},
    {"id": "compost-ou-engrais-naturel", "label": "Compost ou engrais naturel", "kind": "engrais", "start": "04-01", "end": "04-30", "minutes": 10, "src": "consoglobe"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "08-25", "end": "10-31", "minutes": 45, "src": "usage"},
  ] },
  { key: "poirier", name: "Poirier", latin: ["Pyrus"], tasks: [
    {"id": "taille-dhiver", "label": "Taille d’hiver", "kind": "taille", "start": "12-01", "end": "02-28", "minutes": 60, "src": "gamma", "note": "Par temps sec et hors gel."},
    {"id": "taille-dete", "label": "Taille d’été", "kind": "taille", "start": "06-15", "end": "08-31", "minutes": 30, "src": "gamma"},
    {"id": "compost-ou-engrais-naturel", "label": "Compost ou engrais naturel", "kind": "engrais", "start": "04-01", "end": "04-30", "minutes": 10, "src": "consoglobe"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "08-01", "end": "10-15", "minutes": 45, "src": "usage"},
  ] },
  { key: "cerisier", name: "Cerisier", latin: ["Prunus avium", "Prunus cerasus"], tasks: [
    {"id": "taille-apres-recolte", "label": "Taille après récolte", "kind": "taille", "start": "06-15", "end": "08-31", "minutes": 45, "src": "gamma"},
    {"id": "compost-ou-engrais-naturel", "label": "Compost ou engrais naturel", "kind": "engrais", "start": "04-01", "end": "04-30", "minutes": 10, "src": "consoglobe"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "05-25", "end": "07-10", "minutes": 45, "src": "usage"},
  ] },
  { key: "cerisier-japon", name: "Cerisier du Japon", latin: ["Prunus serrulata"], tasks: [
    {"id": "taille-legere-si-besoin", "label": "Taille légère, si besoin", "kind": "taille", "start": "06-01", "end": "06-30", "minutes": 30, "src": "gamma"},
  ] },
  { key: "prunier", name: "Prunier", latin: ["Prunus domestica"], tasks: [
    {"id": "taille-apres-recolte", "label": "Taille après récolte", "kind": "taille", "start": "08-15", "end": "09-30", "minutes": 45, "src": "gamma"},
    {"id": "compost-ou-engrais-naturel", "label": "Compost ou engrais naturel", "kind": "engrais", "start": "04-01", "end": "04-30", "minutes": 10, "src": "consoglobe"},
  ] },
  { key: "figuier", name: "Figuier", latin: ["Ficus carica"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "12-01", "end": "02-28", "minutes": 30, "src": "gamma", "note": "Attendez la fin des gels en région froide."},
  ] },
  { key: "olivier", name: "Olivier", latin: ["Olea"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-01", "end": "04-30", "minutes": 45, "src": "gamma"},
    {"id": "protection-contre-le-gel", "label": "Protection contre le gel", "kind": "protection", "start": "11-01", "end": "12-15", "minutes": 15, "src": "usage"},
  ] },
  { key: "vigne", name: "Vigne", latin: ["Vitis"], tasks: [
    {"id": "taille-dhiver", "label": "Taille d’hiver", "kind": "taille", "start": "11-01", "end": "12-10", "minutes": 30, "src": "gamma"},
    {"id": "taille-en-vert", "label": "Taille en vert", "kind": "taille", "start": "06-01", "end": "08-31", "minutes": 30, "src": "gamma"},
  ] },
  { key: "framboisier", name: "Framboisier", latin: ["Rubus idaeus"], tasks: [
    {"id": "couper-les-cannes-qui-ont-fructifie", "label": "Couper les cannes qui ont fructifié", "kind": "taille", "start": "11-01", "end": "02-28", "minutes": 30, "src": "gamma"},
  ] },
  { key: "murier-ronce", name: "Mûrier ronce", latin: ["Rubus fruticosus", "Rubus"], tasks: [
    {"id": "couper-les-tiges-qui-ont-fructifie", "label": "Couper les tiges qui ont fructifié", "kind": "taille", "start": "10-01", "end": "01-31", "minutes": 30, "src": "gamma"},
  ] },
  { key: "groseillier", name: "Groseillier à grappes", latin: ["Ribes rubrum"], tasks: [
    {"id": "taille-dhiver", "label": "Taille d’hiver", "kind": "taille", "start": "11-01", "end": "12-31", "minutes": 20, "src": "gamma"},
    {"id": "taille-legere", "label": "Taille légère", "kind": "taille", "start": "05-20", "end": "06-15", "minutes": 15, "src": "gamma"},
  ] },
  { key: "groseillier-maquereau", name: "Groseillier à maquereau", latin: ["Ribes uva-crispa"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "12-01", "end": "02-10", "minutes": 20, "src": "gamma"},
  ] },
  { key: "cassissier", name: "Cassissier", latin: ["Ribes nigrum"], tasks: [
    {"id": "taille-apres-recolte", "label": "Taille après récolte", "kind": "taille", "start": "08-01", "end": "08-31", "minutes": 20, "src": "gamma"},
  ] },
  { key: "noisetier", name: "Noisetier", latin: ["Corylus"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "02-15", "end": "02-28", "minutes": 45, "src": "consoglobe", "freq": "Environ tous les 5 ans"},
  ] },
  { key: "fraisier", name: "Fraisier", latin: ["Fragaria"], tasks: [
    {"id": "nettoyer-et-pailler-les-pieds", "label": "Nettoyer et pailler les pieds", "kind": "soin", "start": "03-01", "end": "04-15", "minutes": 20, "src": "usage"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "05-15", "end": "07-15", "minutes": 20, "src": "usage"},
  ] },
  { key: "romarin", name: "Romarin", latin: ["Salvia rosmarinus", "Rosmarinus"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-01", "end": "04-30", "minutes": 10, "src": "gamma"},
  ] },
  { key: "thym", name: "Thym", latin: ["Thymus"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "06-15", "end": "07-31", "minutes": 5, "src": "usage"},
    {"id": "diviser-si-besoin", "label": "Diviser, si besoin", "kind": "plantation", "start": "09-01", "end": "09-30", "minutes": 10, "src": "consoglobe"},
  ] },
  { key: "tomate", name: "Tomate", latin: ["Solanum lycopersicum"], tasks: [
    {"id": "planter-apres-les-gelees", "label": "Planter après les gelées", "kind": "plantation", "start": "05-12", "end": "06-05", "minutes": 30, "src": "consoglobe"},
    {"id": "tuteurer-et-pailler", "label": "Tuteurer et pailler", "kind": "soin", "start": "06-01", "end": "06-30", "minutes": 20, "src": "consoglobe"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "07-15", "end": "09-30", "minutes": 20, "src": "consoglobe"},
  ] },
  { key: "courgette", name: "Courgette", latin: ["Cucurbita pepo"], tasks: [
    {"id": "semer-ou-planter", "label": "Semer ou planter", "kind": "plantation", "start": "05-01", "end": "06-05", "minutes": 15, "src": "usage"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "07-01", "end": "09-30", "minutes": 15, "src": "usage"},
  ] },
  { key: "pelargonium", name: "Géranium des balcons", latin: ["Pelargonium"], tasks: [
    {"id": "mettre-en-pot-dehors", "label": "Mettre en pot dehors", "kind": "plantation", "start": "05-15", "end": "06-05", "minutes": 20, "src": "usage"},
    {"id": "rentrer-avant-le-gel", "label": "Rentrer avant le gel", "kind": "protection", "start": "10-01", "end": "10-31", "minutes": 15, "src": "consoglobe"},
  ] },
  { key: "gazon", name: "Pelouse", latin: ["Lolium perenne", "Festuca", "Poa"], tasks: [
    {"id": "scarifier", "label": "Scarifier", "kind": "soin", "start": "03-15", "end": "04-30", "minutes": 60, "src": "usage"},
    {"id": "regarnir-les-trous", "label": "Regarnir les trous", "kind": "plantation", "start": "09-01", "end": "10-10", "minutes": 45, "src": "usage"},
  ] },
  { key: "iris", name: "Iris", latin: ["Iris", "Iris germanica"], tasks: [
    {"id": "diviser", "label": "Diviser les rhizomes", "kind": "plantation", "start": "07-01", "end": "08-31", "minutes": 25, "src": "rhs", "note": "Après la floraison.", "freq": "Tous les 2 à 3 ans"},
  ] },
  { key: "hemerocalle", name: "Hémérocalle", latin: ["Hemerocallis"], tasks: [
    {"id": "rabattre", "label": "Rabattre les feuilles sèches", "kind": "taille", "start": "03-01", "end": "03-31", "minutes": 5, "src": "gamma"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-01", "end": "04-15", "minutes": 20, "src": "jardinermalin", "freq": "Tous les 3 à 5 ans"},
  ] },
  { key: "crocosmia", name: "Crocosmia", latin: ["Crocosmia"], tasks: [
    {"id": "diviser", "label": "Diviser les touffes serrées", "kind": "plantation", "start": "03-01", "end": "04-30", "minutes": 20, "src": "rhs", "freq": "Tous les 2 à 3 ans"},
  ] },
  { key: "pivoine", name: "Pivoine herbacée", latin: ["Paeonia"], tasks: [
    {"id": "rabattre", "label": "Couper les tiges sèches", "kind": "taille", "start": "10-15", "end": "11-30", "minutes": 5, "src": "usage"},
    {"id": "compost-au-pied", "label": "Compost autour du pied", "kind": "engrais", "start": "03-01", "end": "04-15", "minutes": 5, "src": "usage"},
  ] },
  { key: "menthe", name: "Menthe ou ciboulette", latin: ["Mentha", "Allium schoenoprasum"], tasks: [
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-01", "end": "04-30", "minutes": 10, "src": "jardinermalin", "freq": "Pas chaque année, quand la touffe devient dense"},
  ] },
  { key: "citronnier", name: "Citronnier ou autre agrume en pot", latin: ["Citrus"], tasks: [
    {"id": "taille", "label": "Raccourcir les pousses", "kind": "taille", "start": "04-15", "end": "05-31", "minutes": 15, "src": "jardinermalin", "note": "Après les risques de gel, environ de moitié, au-dessus d’une feuille."},
    {"id": "sortir", "label": "Sortir le pot", "kind": "plantation", "start": "05-15", "end": "05-31", "minutes": 10, "src": "jardinermalin"},
    {"id": "engrais", "label": "Reprendre l’engrais agrumes", "kind": "engrais", "start": "03-01", "end": "03-31", "minutes": 5, "src": "jardinermalin", "freq": "Puis environ tous les 15 jours jusqu’en septembre"},
    {"id": "rentrer", "label": "Rentrer au frais et à la lumière", "kind": "protection", "start": "10-01", "end": "10-31", "minutes": 15, "src": "jardinermalin", "note": "Entre 3 et 10 °C."},
  ] },
]

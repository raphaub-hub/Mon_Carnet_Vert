import type { TaskDef } from './model'

/** À augmenter quand des soins changent ; les tâches ajoutées portent alors ce numéro dans `v`. Le jardin les propose. */
export const CATALOG_V = 2

export interface CatalogEntry { key: string; name: string; latin: string[]; tasks: TaskDef[] }

/** D'où vient chaque période. Quand la source ne donne qu'une saison, elle est traduite en mois (printemps : mi-mars à mai…). « usage » : pas de source citée, à relire. */
export const SOURCES: Record<string, { name: string; url?: string }> = {
  gamma: { name: 'Calendrier des tailles GAMMA', url: 'https://www.gamma.be/fr/conseils-bricolage/a/calendrier-des-tailles' },
  consoglobe: { name: 'consoGlobe', url: 'https://www.consoglobe.com/calendrier-jardin-mois-par-mois-cg' },
  jardinermalin: { name: 'Jardiner Malin', url: 'https://www.jardiner-malin.fr/fiche/taille-arbuste-a-fleurs.html' },
  wikipedia: { name: 'Wikipédia', url: 'https://fr.wikipedia.org' },
  gerbeaud: { name: 'Gerbeaud', url: 'https://www.gerbeaud.com' },
  rhs: { name: 'Royal Horticultural Society', url: 'https://www.rhs.org.uk/plants/types/perennials/dividing' },
  plantura: { name: 'Plantura', url: 'https://plantura.garden/uk/?p=18565' },
  usage: { name: 'Usage courant, à vérifier pour votre jardin' },
}

/** À savoir, affiché avec la plante : tenue au froid et toxicité, d'après Wikipédia sauf `src`. */
export const FACTS: Record<string, { cold?: string; toxic?: string; src?: string }> = {
  "hortensia": { toxic: "Feuilles, écorce et bourgeons toxiques." },
  "hortensia-grimpant": { cold: "Jusqu’à −30 °C." },
  "forsythia": { cold: "Jusqu’à −25 °C." },
  "lilas": { toxic: "Toxique à forte dose." },
  "rhododendron": { toxic: "Feuilles toxiques, miel aussi." },
  "azalee": { toxic: "Feuilles toxiques, miel aussi." },
  "laurier-cerise": { toxic: "Toute la plante est toxique, surtout les graines." },
  "laurier-tin": { toxic: "Fruits purgatifs." },
  "laurier-rose": { cold: "Gèle vers −5 °C, −9 à −12 °C pour les variétés rustiques.", toxic: "Toute la plante est très toxique, dangereuse pour le cœur." },
  "buis": { cold: "Résiste au gel.", toxic: "Toxique si on en mange. La sève irrite la peau." },
  "troene": { toxic: "Baies dangereuses pour les enfants et les chiens, feuilles mortelles pour les chevaux." },
  "thuya": { toxic: "Dangereux pour les chiens, les chevaux et les bovins." },
  "if": { toxic: "Toute la plante est toxique, la graine est mortelle." },
  "hetre": { toxic: "Faînes légèrement toxiques en grande quantité." },
  "houx": { cold: "Gels passagers jusqu’à −15 °C.", toxic: "Baies légèrement toxiques." },
  "oranger-mexique": { cold: "Jusqu’à −10 °C, à l’abri des courants d’air froid." },
  "hibiscus": { cold: "Jusqu’à −15 °C." },
  "amelanchier": { cold: "Jusqu’à −30 °C." },
  "glycine": { toxic: "Graines toxiques." },
  "clematite-ete": { toxic: "Toxique pour les humains et les chiens." },
  "clematite-printemps": { toxic: "Toxique pour les humains et les chiens." },
  "chevrefeuille": { toxic: "Baies considérées comme toxiques." },
  "jasmin-etoile": { cold: "Environ −15 °C à l’abri du vent. Le feuillage gèle dès −7 °C.", toxic: "Toute la plante est toxique." },
  "jasmin-hiver": { cold: "Jusqu’à −15 °C." },
  "lierre": { cold: "Jusqu’à −25 °C.", toxic: "Baies très toxiques. Les feuilles peuvent irriter la peau." },
  "bambou": { cold: "−20 à −30 °C selon la variété." },
  "dahlia": { cold: "Craint le gel.", toxic: "Peut irriter la peau." },
  "bulbes-printemps": { toxic: "Bulbes de tulipe toxiques." },
  "hellebore": { cold: "Environ −25 °C pour la rose de Noël.", toxic: "Toute la plante est toxique. Mettez des gants." },
  "cerisier-japon": { cold: "Environ −26 °C." },
  "figuier": { cold: "Jusqu’à −15 à −18 °C.", toxic: "La sève irrite la peau, surtout au soleil." },
  "thym": { cold: "Jusqu’à −15 °C." },
  "tomate": { cold: "Ne supporte pas moins de 2 °C.", toxic: "Feuilles, tiges et fruits verts toxiques." },
  "courgette": { cold: "Craint le gel.", toxic: "Ne mangez pas une courgette amère : l’amertume signale un poison que la cuisson ne détruit pas." },
  "iris": { toxic: "Certaines espèces sont toxiques, dont l’iris des marais." },
  "citronnier": { cold: "Environ −5 °C." },
  "bananier": { cold: "Environ −12 °C pour Musa basjoo." },
  "strelitzia": { cold: "Jusqu’à −5 °C. Les feuilles s’abîment sous −2 °C.", toxic: "Graines toxiques." },
  "cordyline": { cold: "Jusqu’à −8 °C, brièvement −13 °C par temps sec." },
  "palmier-nain": { cold: "Brèves gelées jusqu’à −12 °C." },
  "palmier-chanvre": { cold: "Jusqu’à −15 °C, −8 °C pour un jeune plant. Le feuillage souffre dès −12 °C." },
  "cycas": { toxic: "Très toxique, peut être mortel." },
  "fougere-arborescente": { cold: "Environ −5 °C." },
  "alocasia": { cold: "Survit rarement à un hiver froid.", toxic: "Rhizome irritant." },
  "colocasia": { toxic: "Toxique crue." },
  "gunnera": { cold: "Jusqu’à −10 °C avec une protection." },
  "fatsia": { cold: "Jusqu’à −15 °C." },
  "arum": { cold: "Craint le gel. ‘Crowborough’ tient jusqu’à −10 °C, planté profond et paillé.", toxic: "Toxique : brûle la bouche et la gorge." },
  "mimosa": { cold: "Jusqu’à −7 à −10 °C." },
  "fuchsia": { cold: "Craint le gel, sauf Fuchsia magellanica en climat doux." },
  "photinia": { cold: "Jusqu’à −15 °C." },
  "arbousier": { cold: "Jusqu’à −15 °C.", toxic: "Fruit cru indigeste en grande quantité." },
  "albizia": { cold: "Environ −10 °C, −25 °C pour certaines variétés." },
  "ceanothe": { cold: "Environ −7 °C pour les persistants, −15 °C pour les caducs." },
  "eucalyptus": { cold: "Jusqu’à −18 °C une fois installé (Eucalyptus gunnii)." },
  "grenadier": { cold: "Jusqu’à −15 °C." },
  "passiflore": { cold: "Jusqu’à −15 °C pour ‘Constance Elliott’. Les feuilles peuvent tomber vers −10 °C.", toxic: "Fruits verts et plante fraîche toxiques." },
  "brugmansia": { cold: "Le gel détruit les tiges, la souche peut repartir.", toxic: "Toute la plante est toxique, surtout les graines." },
  "gaura": { cold: "Jusqu’à −18 °C pour certaines variétés." },
  "euphorbe": { toxic: "Sève très irritante, dangereuse pour les yeux. Mettez des gants." },
  "agave": { cold: "−5 à −8 °C en sol bien drainé.", toxic: "La sève irrite la peau." },
  "aeonium": { cold: "Craint le gel." },
  "nandina": { cold: "Jusqu’à −15 °C.", toxic: "Toute la plante est toxique." },
  "cornouiller-bois": { cold: "Très résistant au froid.", toxic: "Fruits peut-être toxiques." },
  "mahonia": { cold: "Ne craint pas le froid." },
  "laurier-sauce": { cold: "Survit à −5 °C." },
  "sureau": { toxic: "Baies crues, feuilles et tiges toxiques." },
  "gardenia": { cold: "À garder au-dessus de 5 °C." },
  "lupin": { toxic: "Graines toxiques." },
  "delphinium": { toxic: "Toute la plante est très toxique." },
  "muguet": { toxic: "Toute la plante est très toxique." },
  "sedum": { toxic: "Certaines espèces sont toxiques, dont l’orpin âcre." },
  "fougere": { toxic: "Toxique si on en mange." },
  "chrysantheme": { cold: "Supporte un gel modéré." },
  "ail-ornement": { toxic: "Peut donner nausées et vomissements si on en mange." },
  "solanum": { cold: "Jusqu’à −8 °C.", toxic: "Baies noires toxiques." },
  "tibouchina": { cold: "À garder au-dessus de 8 à 10 °C." },
  "abricotier": { cold: "Jusqu’à −30 °C, mais les fleurs craignent les gelées de printemps." },
  "amandier": { cold: "Les fleurs craignent le gel.", toxic: "Amandes amères toxiques." },
  "mandarinier": { cold: "Environ −4 °C." },
  "rhubarbe": { toxic: "Feuilles toxiques, seules les tiges se mangent." },
  "haricot": { cold: "Craint le gel.", toxic: "Graines crues toxiques. Faites-les bouillir au moins dix minutes." },
  "pomme-de-terre": { cold: "Craint le gel.", toxic: "Toxique si elle est verte ou germée." },
  "verveine-citronnelle": { cold: "Peu rustique sous nos climats." },
  "sauge": { toxic: "Huile essentielle et infusion très concentrée toxiques." },
  "hosta": { cold: "Très rustique." },
  "dipladenia": { cold: "À garder à 10 °C environ l’hiver.", toxic: "Toxique si on en mange, la sève irrite la peau." },
  "lis": { toxic: "Toute la plante, pollen compris, est très toxique pour les chats.", src: "PDSA, association vétérinaire" },
  "olivier": { cold: "Environ −15 °C en air sec, bien moins en sol humide ou en pot.", src: "Jardiner Malin" },
  "agapanthe": { cold: "Environ −5 à −8 °C, davantage selon les variétés.", src: "Jardiner Malin" },
  "lantana": { cold: "Ne supporte que de très faibles gelées.", toxic: "Fruits verts et feuilles toxiques, dangereux pour les enfants." },
  "canna": { cold: "Peu rustique. Rentrez les rhizomes là où il gèle fort." },
  "cognassier": { cold: "Rustique." },
  "aubergine": { cold: "Ne pousse plus sous 12 °C. À planter quand les nuits dépassent 10 °C." },
  "poivron": { cold: "Craint le gel." },
  "concombre": { cold: "Craint le gel." },
  "courge": { cold: "Craint le gel." },
  "basilic": { cold: "À protéger sous 10 °C." },
}

/** Rempotage ajouté quand la plante est cultivée en pot. */
const REPOT: TaskDef = {
  id: 'rempoter', label: 'Rempoter', kind: 'rempotage', start: '03-01', end: '04-30', freq: 'Tous les 2 à 3 ans',
  note: 'Les autres années, remplacez seulement les premiers centimètres de terreau.', src: 'jardinermalin',
}
const REPOT_FOR: Record<string, Partial<TaskDef>> = {
  'laurier-rose': { freq: 'Chaque année jusqu’à 1,50 m de haut, puis tous les 2 à 3 ans' },
  olivier: { start: '02-15', end: '03-31', freq: 'Tous les 2 à 3 ans, chaque année pour un jeune arbre', src: 'plantura' },
  arum: { end: '03-31' },
  bananier: { freq: 'Environ tous les 2 ans' },
  'palmier-nain': { freq: 'Tous les 4 à 5 ans' },
  grenadier: { freq: 'Tous les 4 à 5 ans' },
  dipladenia: { freq: 'Tous les 1 à 2 ans' },
  plumbago: { start: '09-15', end: '11-15' },
}
export const repotTask = (key?: string): TaskDef => ({ ...REPOT, ...(key && REPOT_FOR[key]) })
export const ALWAYS_POTTED = ['citronnier', 'mandarinier', 'pelargonium']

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
    {"id": "taille-principale", "label": "Taille principale", "kind": "taille", "start": "03-01", "end": "03-31", "src": "gamma", "note": "Coupez au-dessus d’un œil tourné vers l’extérieur, hors gel."},
    {"id": "fleurs-fanees-et-taille-legere", "label": "Fleurs fanées et taille légère", "kind": "taille", "start": "08-01", "end": "10-15", "src": "gamma"},
    {"id": "engrais-rosier", "label": "Engrais rosier", "kind": "engrais", "start": "03-01", "end": "04-15", "src": "gerbeaud"},
  ] },
  { key: "hortensia", name: "Hortensia à grandes feuilles", latin: ["Hydrangea macrophylla", "Hydrangea serrata"], tasks: [
    {"id": "couper-les-fleurs-seches", "label": "Couper les fleurs sèches", "kind": "taille", "start": "03-15", "end": "04-15", "src": "gamma", "note": "Coupez juste au-dessus de la première paire de gros bourgeons."},
    {"id": "compost-au-pied", "label": "Compost au pied", "kind": "engrais", "start": "03-15", "end": "04-30", "src": "jardinermalin"},
    {"id": "paillage-frais-avant-lete", "label": "Paillage frais avant l’été", "kind": "protection", "start": "05-15", "end": "06-15", "src": "usage"},
  ] },
  { key: "hortensia-panicule", name: "Hortensia paniculé", latin: ["Hydrangea paniculata"], tasks: [
    {"id": "taille-courte", "label": "Taille courte", "kind": "taille", "start": "03-01", "end": "04-30", "src": "gamma"},
    {"id": "compost-au-pied", "label": "Compost au pied", "kind": "engrais", "start": "03-15", "end": "04-30", "src": "jardinermalin"},
  ] },
  { key: "hortensia-annabelle", name: "Hortensia Annabelle", latin: ["Hydrangea arborescens"], tasks: [
    {"id": "taille-courte", "label": "Taille courte", "kind": "taille", "start": "02-01", "end": "04-30", "src": "gamma"},
    {"id": "compost-au-pied", "label": "Compost au pied", "kind": "engrais", "start": "03-15", "end": "04-30", "src": "jardinermalin"},
  ] },
  { key: "hortensia-grimpant", name: "Hortensia grimpant", latin: ["Hydrangea petiolaris", "Hydrangea anomala"], tasks: [
    {"id": "taille-dentretien", "label": "Taille d’entretien", "kind": "taille", "start": "08-01", "end": "08-31", "src": "gamma"},
  ] },
  { key: "lavande", name: "Lavande", latin: ["Lavandula"], tasks: [
    {"id": "taille-de-printemps", "label": "Taille de printemps", "kind": "taille", "start": "03-15", "end": "04-15", "src": "gamma", "note": "Ne coupez pas dans le vieux bois."},
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "08-01", "end": "09-30", "src": "gamma"},
  ] },
  { key: "buddleia", name: "Arbre aux papillons", latin: ["Buddleja davidii", "Buddleja"], tasks: [
    {"id": "taille-courte", "label": "Taille courte", "kind": "taille", "start": "03-15", "end": "04-30", "src": "gamma"},
  ] },
  { key: "forsythia", name: "Forsythia", latin: ["Forsythia"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "05-01", "end": "05-31", "src": "gamma"},
  ] },
  { key: "lilas", name: "Lilas", latin: ["Syringa"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "06-01", "end": "07-31", "src": "gamma"},
  ] },
  { key: "seringat", name: "Seringat", latin: ["Philadelphus"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "07-01", "end": "07-31", "src": "gamma"},
  ] },
  { key: "groseillier-fleurs", name: "Groseillier à fleurs", latin: ["Ribes sanguineum"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "05-01", "end": "05-31", "src": "gamma"},
  ] },
  { key: "weigelia", name: "Weigelia", latin: ["Weigela"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "06-01", "end": "07-15", "src": "jardinermalin", "note": "Raccourcissez les tiges fleuries d’une vingtaine de centimètres."},
    {"id": "engrais", "label": "Engrais", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin", "v": 2},
  ] },
  { key: "cognassier-japon", name: "Cognassier du Japon", latin: ["Chaenomeles"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "04-15", "end": "06-15", "src": "jardinermalin"},
  ] },
  { key: "camelia", name: "Camélia", latin: ["Camellia japonica", "Camellia"], tasks: [
    {"id": "taille-legere-apres-floraison", "label": "Taille légère après floraison", "kind": "taille", "start": "05-01", "end": "05-31", "src": "gamma"},
    {"id": "engrais-terre-de-bruyere", "label": "Engrais terre de bruyère", "kind": "engrais", "start": "03-15", "end": "04-30", "src": "jardinermalin", "note": "Pas d’apport tardif, à l’approche de l’hiver."},
  ] },
  { key: "rhododendron", name: "Rhododendron", latin: ["Rhododendron"], tasks: [
    {"id": "fleurs-fanees-et-taille-legere", "label": "Fleurs fanées et taille légère", "kind": "taille", "start": "05-01", "end": "05-31", "src": "gamma"},
    {"id": "engrais-terre-de-bruyere", "label": "Engrais terre de bruyère", "kind": "engrais", "start": "03-15", "end": "04-30", "src": "jardinermalin", "note": "Pas d’apport tardif, à l’approche de l’hiver."},
  ] },
  { key: "azalee", name: "Azalée", latin: ["Rhododendron molle", "Rhododendron simsii", "Rhododendron indicum", "Rhododendron japonicum"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "06-15", "end": "07-31", "src": "gamma"},
    {"id": "engrais-terre-de-bruyere", "label": "Engrais terre de bruyère", "kind": "engrais", "start": "03-15", "end": "04-30", "src": "jardinermalin", "note": "Pas d’apport tardif, à l’approche de l’hiver."},
  ] },
  { key: "magnolia", name: "Magnolia", latin: ["Magnolia"], tasks: [
    {"id": "taille-legere-si-besoin", "label": "Taille légère, si besoin", "kind": "taille", "start": "06-01", "end": "06-15", "src": "gamma"},
  ] },
  { key: "erable-japon", name: "Érable du Japon", latin: ["Acer palmatum", "Acer japonicum"], tasks: [
    {"id": "taille-legere-si-besoin", "label": "Taille légère, si besoin", "kind": "taille", "start": "07-01", "end": "08-31", "src": "gamma"},
    {"id": "paillage-du-pied", "label": "Paillage du pied", "kind": "protection", "start": "05-01", "end": "06-15", "src": "usage"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin", "v": 2},
  ] },
  { key: "laurier-cerise", name: "Laurier-cerise (laurier palme)", latin: ["Prunus laurocerasus"], tasks: [
    {"id": "premiere-taille", "label": "Première taille", "kind": "taille", "start": "03-01", "end": "04-30", "src": "gamma"},
    {"id": "seconde-taille", "label": "Seconde taille", "kind": "taille", "start": "08-01", "end": "09-30", "src": "gamma"},
  ] },
  { key: "laurier-portugal", name: "Laurier du Portugal", latin: ["Prunus lusitanica"], tasks: [
    {"id": "premiere-taille", "label": "Première taille", "kind": "taille", "start": "03-01", "end": "04-30", "src": "gamma"},
    {"id": "seconde-taille", "label": "Seconde taille", "kind": "taille", "start": "08-01", "end": "09-30", "src": "gamma"},
  ] },
  { key: "laurier-tin", name: "Laurier-tin", latin: ["Viburnum tinus"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "03-01", "end": "04-30", "src": "gamma"},
  ] },
  { key: "laurier-rose", name: "Laurier-rose", latin: ["Nerium oleander"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-01", "end": "03-31", "src": "consoglobe", "note": "Plante toxique : portez des gants."},
    {"id": "protection-contre-le-gel", "label": "Protection contre le gel", "kind": "protection", "start": "10-15", "end": "11-15", "src": "gerbeaud", "note": "Dès que des gelées à −2 °C sont annoncées. Retirez le voile en mars."},
    {"id": "engrais", "label": "Engrais riche en potasse", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "wikipedia", "note": "Possible jusqu’en septembre.", "v": 2},
  ] },
  { key: "buis", name: "Buis", latin: ["Buxus"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "05-01", "end": "10-31", "src": "gamma"},
    {"id": "chercher-la-pyrale", "label": "Chercher la pyrale", "kind": "soin", "start": "03-01", "end": "04-30", "src": "gerbeaud", "note": "Les chenilles sortent des cocons d’hiver dès mars."},
    {"id": "pyrale-ete", "label": "Chercher à nouveau la pyrale", "kind": "soin", "start": "06-15", "end": "10-15", "src": "gerbeaud", "note": "Il y a 2 à 3 générations par an.", "v": 2},
  ] },
  { key: "troene", name: "Troène", latin: ["Ligustrum"], tasks: [
    {"id": "premiere-taille", "label": "Première taille", "kind": "taille", "start": "06-01", "end": "06-30", "src": "gamma"},
    {"id": "seconde-taille", "label": "Seconde taille", "kind": "taille", "start": "09-01", "end": "09-30", "src": "gamma"},
  ] },
  { key: "thuya", name: "Thuya ou cyprès de Leyland", latin: ["Thuja", "Cupressocyparis", "Hesperocyparis", "Cupressus"], tasks: [
    {"id": "premiere-taille", "label": "Première taille", "kind": "taille", "start": "06-01", "end": "06-15", "src": "gamma"},
    {"id": "seconde-taille", "label": "Seconde taille", "kind": "taille", "start": "08-01", "end": "09-30", "src": "gamma", "note": "Ne coupez jamais dans le bois nu."},
  ] },
  { key: "if", name: "If", latin: ["Taxus"], tasks: [
    {"id": "premiere-taille", "label": "Première taille", "kind": "taille", "start": "05-01", "end": "06-30", "src": "gamma"},
    {"id": "seconde-taille", "label": "Seconde taille", "kind": "taille", "start": "08-01", "end": "09-30", "src": "gamma"},
  ] },
  { key: "hetre", name: "Haie de hêtre", latin: ["Fagus"], tasks: [
    {"id": "premiere-taille", "label": "Première taille", "kind": "taille", "start": "06-01", "end": "06-30", "src": "gamma"},
    {"id": "seconde-taille", "label": "Seconde taille", "kind": "taille", "start": "09-01", "end": "10-31", "src": "gamma"},
  ] },
  { key: "houx", name: "Houx", latin: ["Ilex"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "04-01", "end": "04-30", "src": "gamma"},
  ] },
  { key: "oranger-mexique", name: "Oranger du Mexique", latin: ["Choisya"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "05-15", "end": "06-30", "src": "wikipedia", "note": "Juste après la floraison de printemps."},
  ] },
  { key: "hibiscus", name: "Hibiscus de jardin (althéa)", latin: ["Hibiscus syriacus"], tasks: [
    {"id": "taille-courte", "label": "Taille courte", "kind": "taille", "start": "02-15", "end": "03-20", "src": "consoglobe"},
  ] },
  { key: "amelanchier", name: "Amélanchier", latin: ["Amelanchier"], tasks: [
    {"id": "taille-dhiver-si-besoin", "label": "Taille d’hiver, si besoin", "kind": "taille", "start": "12-01", "end": "02-28", "src": "gamma"},
  ] },
  { key: "glycine", name: "Glycine", latin: ["Wisteria"], tasks: [
    {"id": "taille-dhiver", "label": "Taille d’hiver", "kind": "taille", "start": "02-01", "end": "03-31", "src": "gamma"},
    {"id": "taille-dete", "label": "Taille d’été", "kind": "taille", "start": "07-01", "end": "08-31", "src": "gamma"},
  ] },
  { key: "clematite-ete", name: "Clématite à floraison estivale", latin: ["Clematis viticella", "Clematis"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "02-01", "end": "03-31", "src": "gamma"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "02-01", "end": "02-28", "src": "wikipedia", "v": 2},
  ] },
  { key: "clematite-printemps", name: "Clématite de printemps", latin: ["Clematis montana", "Clematis alpina", "Clematis armandii"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "06-01", "end": "07-31", "src": "gamma"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "02-01", "end": "02-28", "src": "wikipedia", "v": 2},
  ] },
  { key: "chevrefeuille", name: "Chèvrefeuille grimpant", latin: ["Lonicera"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-01", "end": "03-31", "src": "gamma"},
  ] },
  { key: "jasmin-etoile", name: "Jasmin étoilé", latin: ["Trachelospermum"], tasks: [
    {"id": "taille-de-printemps", "label": "Taille de printemps", "kind": "taille", "start": "03-20", "end": "04-10", "src": "gamma"},
    {"id": "taille-de-fin-dete", "label": "Taille de fin d’été", "kind": "taille", "start": "08-01", "end": "09-30", "src": "gamma"},
  ] },
  { key: "jasmin-hiver", name: "Jasmin d’hiver", latin: ["Jasminum nudiflorum"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "02-20", "end": "03-15", "src": "gamma"},
  ] },
  { key: "lierre", name: "Lierre", latin: ["Hedera"], tasks: [
    {"id": "taille-de-printemps", "label": "Taille de printemps", "kind": "taille", "start": "04-01", "end": "05-31", "src": "gamma"},
    {"id": "taille-de-fin-dete", "label": "Taille de fin d’été", "kind": "taille", "start": "08-01", "end": "09-30", "src": "gamma"},
  ] },
  { key: "bambou", name: "Bambou non traçant (Fargesia)", latin: ["Fargesia"], tasks: [
    {"id": "eclaircir-les-vieilles-cannes", "label": "Éclaircir les vieilles cannes", "kind": "taille", "start": "02-01", "end": "07-31", "src": "gamma"},
  ] },
  { key: "graminees", name: "Graminées caduques", latin: ["Miscanthus", "Pennisetum", "Calamagrostis", "Panicum"], tasks: [
    {"id": "rabattre-la-touffe", "label": "Rabattre la touffe", "kind": "taille", "start": "02-20", "end": "03-15", "src": "gamma"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-01", "end": "04-30", "src": "rhs", "freq": "Tous les 2 à 3 ans, si la touffe est serrée"},
  ] },
  { key: "pampa", name: "Herbe de la pampa", latin: ["Cortaderia"], tasks: [
    {"id": "rabattre-la-touffe", "label": "Rabattre la touffe", "kind": "taille", "start": "02-20", "end": "03-15", "src": "gamma", "note": "Feuilles coupantes : gants et manches longues."},
  ] },
  { key: "vivaces", name: "Vivaces caduques", latin: ["Geranium", "Echinacea", "Phlox", "Salvia nemorosa", "Aster", "Symphyotrichum", "Nepeta"], tasks: [
    {"id": "rabattre-les-tiges-seches", "label": "Rabattre les tiges sèches", "kind": "taille", "start": "03-01", "end": "03-31", "src": "gamma"},
    {"id": "diviser", "label": "Diviser les touffes", "kind": "plantation", "start": "03-01", "end": "04-15", "src": "jardinermalin", "note": "Surtout si elles fleurissent moins ou se dégarnissent au centre.", "freq": "Tous les 3 à 5 ans"},
  ] },
  { key: "hosta", name: "Hosta", latin: ["Hosta"], tasks: [
    {"id": "surveiller-les-limaces", "label": "Surveiller les limaces", "kind": "soin", "start": "03-15", "end": "05-31", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-01", "end": "04-15", "src": "jardinermalin", "note": "Un hosta peut aussi rester en place bien plus longtemps.", "freq": "Tous les 3 à 5 ans"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin", "v": 2},
  ] },
  { key: "agapanthe", name: "Agapanthe", latin: ["Agapanthus"], tasks: [
    {"id": "nettoyer-les-feuilles-abimees", "label": "Nettoyer les feuilles abîmées", "kind": "taille", "start": "03-01", "end": "03-31", "src": "gamma"},
    {"id": "couper-les-fleurs-fanees", "label": "Couper les fleurs fanées", "kind": "taille", "start": "08-01", "end": "09-30", "src": "gamma"},
    {"id": "paillage-dhiver", "label": "Paillage d’hiver", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin", "note": "Paille, feuilles mortes ou écorce. Retirez après les fortes gelées."},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-15", "end": "04-30", "src": "jardinermalin", "note": "Ne divisez pas trop souvent.", "freq": "Pas plus d’une fois tous les 4 à 5 ans"},
  ] },
  { key: "hellebore", name: "Hellébore", latin: ["Helleborus"], tasks: [
    {"id": "couper-les-vieilles-feuilles", "label": "Couper les vieilles feuilles", "kind": "taille", "start": "01-20", "end": "02-15", "src": "gamma"},
  ] },
  { key: "dahlia", name: "Dahlia", latin: ["Dahlia"], tasks: [
    {"id": "planter-les-tubercules", "label": "Planter les tubercules", "kind": "plantation", "start": "04-15", "end": "05-31", "src": "jardinermalin", "note": "Après les gelées, entre 5 et 10 cm de profondeur."},
    {"id": "rentrer-ou-pailler-les-tubercules", "label": "Rentrer ou pailler les tubercules", "kind": "protection", "start": "10-20", "end": "11-20", "src": "jardinermalin", "note": "Quand le feuillage est fané, coupez à 10 cm du sol."},
    {"id": "fleurs-fanees", "label": "Couper les fleurs fanées", "kind": "taille", "start": "06-15", "end": "10-15", "src": "jardinermalin", "note": "Au fur et à mesure.", "v": 2},
  ] },
  { key: "bulbes-printemps", name: "Bulbes de printemps", latin: ["Tulipa", "Narcissus", "Crocus", "Muscari", "Hyacinthus"], tasks: [
    {"id": "planter-les-bulbes", "label": "Planter les bulbes", "kind": "plantation", "start": "09-15", "end": "11-30", "src": "consoglobe"},
  ] },
  { key: "pommier", name: "Pommier", latin: ["Malus domestica", "Malus"], tasks: [
    {"id": "taille-dhiver", "label": "Taille d’hiver", "kind": "taille", "start": "12-01", "end": "02-28", "src": "gamma", "note": "Par temps sec et hors gel."},
    {"id": "taille-dete", "label": "Taille d’été", "kind": "taille", "start": "06-15", "end": "07-31", "src": "gamma"},
    {"id": "compost-ou-engrais-naturel", "label": "Compost ou engrais naturel", "kind": "engrais", "start": "04-01", "end": "04-30", "src": "consoglobe"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "08-15", "end": "10-31", "src": "gerbeaud"},
  ] },
  { key: "poirier", name: "Poirier", latin: ["Pyrus"], tasks: [
    {"id": "taille-dhiver", "label": "Taille d’hiver", "kind": "taille", "start": "12-01", "end": "02-28", "src": "gamma", "note": "Par temps sec et hors gel."},
    {"id": "taille-dete", "label": "Taille d’été", "kind": "taille", "start": "06-15", "end": "08-31", "src": "gamma"},
    {"id": "compost-ou-engrais-naturel", "label": "Compost ou engrais naturel", "kind": "engrais", "start": "04-01", "end": "04-30", "src": "consoglobe"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "07-01", "end": "10-31", "src": "gerbeaud"},
  ] },
  { key: "cerisier", name: "Cerisier", latin: ["Prunus avium", "Prunus cerasus"], tasks: [
    {"id": "taille-apres-recolte", "label": "Taille après récolte", "kind": "taille", "start": "06-15", "end": "08-31", "src": "gamma"},
    {"id": "compost-ou-engrais-naturel", "label": "Compost ou engrais naturel", "kind": "engrais", "start": "04-01", "end": "04-30", "src": "consoglobe"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "05-25", "end": "07-10", "src": "gerbeaud"},
  ] },
  { key: "cerisier-japon", name: "Cerisier du Japon", latin: ["Prunus serrulata"], tasks: [
    {"id": "taille-legere-si-besoin", "label": "Taille légère, si besoin", "kind": "taille", "start": "06-01", "end": "06-30", "src": "gamma"},
  ] },
  { key: "prunier", name: "Prunier", latin: ["Prunus domestica"], tasks: [
    {"id": "taille-apres-recolte", "label": "Taille après récolte", "kind": "taille", "start": "08-15", "end": "09-30", "src": "gamma"},
    {"id": "compost-ou-engrais-naturel", "label": "Compost ou engrais naturel", "kind": "engrais", "start": "04-01", "end": "04-30", "src": "consoglobe"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "08-01", "end": "09-30", "src": "gerbeaud", "v": 2},
  ] },
  { key: "figuier", name: "Figuier", latin: ["Ficus carica"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "12-01", "end": "02-28", "src": "gamma", "note": "Attendez la fin des gels en région froide."},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "07-15", "end": "10-31", "src": "gerbeaud", "v": 2},
    {"id": "engrais", "label": "Engrais", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "wikipedia", "note": "Une seule fois, plus rien après juin.", "v": 2},
  ] },
  { key: "olivier", name: "Olivier", latin: ["Olea"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-01", "end": "04-30", "src": "gamma"},
    {"id": "protection-contre-le-gel", "label": "Protection contre le gel", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin", "note": "Surtout en pot ou en sol humide."},
  ] },
  { key: "vigne", name: "Vigne", latin: ["Vitis"], tasks: [
    {"id": "taille-dhiver", "label": "Taille d’hiver", "kind": "taille", "start": "11-01", "end": "12-10", "src": "gamma"},
    {"id": "taille-en-vert", "label": "Taille en vert", "kind": "taille", "start": "06-01", "end": "08-31", "src": "gamma"},
  ] },
  { key: "framboisier", name: "Framboisier", latin: ["Rubus idaeus"], tasks: [
    {"id": "couper-les-cannes-qui-ont-fructifie", "label": "Couper les cannes qui ont fructifié", "kind": "taille", "start": "11-01", "end": "02-28", "src": "gamma"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "06-01", "end": "10-31", "src": "gerbeaud", "note": "Juin et juillet, puis d’août aux gelées pour les variétés remontantes.", "v": 2},
  ] },
  { key: "murier-ronce", name: "Mûrier ronce", latin: ["Rubus fruticosus", "Rubus"], tasks: [
    {"id": "couper-les-tiges-qui-ont-fructifie", "label": "Couper les tiges qui ont fructifié", "kind": "taille", "start": "10-01", "end": "01-31", "src": "gamma"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "09-01", "end": "09-30", "src": "wikipedia", "v": 2},
  ] },
  { key: "groseillier", name: "Groseillier à grappes", latin: ["Ribes rubrum"], tasks: [
    {"id": "taille-dhiver", "label": "Taille d’hiver", "kind": "taille", "start": "11-01", "end": "12-31", "src": "gamma"},
    {"id": "taille-legere", "label": "Taille légère", "kind": "taille", "start": "05-20", "end": "06-15", "src": "gamma"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "06-15", "end": "08-15", "src": "gerbeaud", "v": 2},
  ] },
  { key: "groseillier-maquereau", name: "Groseillier à maquereau", latin: ["Ribes uva-crispa"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "12-01", "end": "02-10", "src": "gamma"},
  ] },
  { key: "cassissier", name: "Cassissier", latin: ["Ribes nigrum"], tasks: [
    {"id": "taille-apres-recolte", "label": "Taille après récolte", "kind": "taille", "start": "08-01", "end": "08-31", "src": "gamma"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "06-01", "end": "07-31", "src": "gerbeaud", "v": 2},
  ] },
  { key: "noisetier", name: "Noisetier", latin: ["Corylus"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "02-15", "end": "02-28", "src": "consoglobe", "freq": "Environ tous les 5 ans"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "09-01", "end": "09-30", "src": "gerbeaud", "v": 2},
  ] },
  { key: "fraisier", name: "Fraisier", latin: ["Fragaria"], tasks: [
    {"id": "nettoyer-et-pailler-les-pieds", "label": "Nettoyer et pailler les pieds", "kind": "soin", "start": "03-01", "end": "04-15", "src": "usage"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "05-15", "end": "07-15", "src": "jardinermalin", "note": "Jusqu’à l’automne pour les variétés remontantes."},
  ] },
  { key: "romarin", name: "Romarin", latin: ["Salvia rosmarinus", "Rosmarinus"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-01", "end": "04-30", "src": "gamma"},
  ] },
  { key: "thym", name: "Thym", latin: ["Thymus"], tasks: [
    {"id": "taille-apres-floraison", "label": "Taille après floraison", "kind": "taille", "start": "06-20", "end": "08-15", "src": "jardinermalin"},
    {"id": "diviser-si-besoin", "label": "Diviser, si besoin", "kind": "plantation", "start": "09-01", "end": "09-30", "src": "consoglobe"},
  ] },
  { key: "tomate", name: "Tomate", latin: ["Solanum lycopersicum"], tasks: [
    {"id": "planter-apres-les-gelees", "label": "Planter après les gelées", "kind": "plantation", "start": "05-12", "end": "06-05", "src": "consoglobe"},
    {"id": "tuteurer-et-pailler", "label": "Tuteurer et pailler", "kind": "soin", "start": "06-01", "end": "06-30", "src": "consoglobe"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "07-15", "end": "09-30", "src": "consoglobe"},
  ] },
  { key: "courgette", name: "Courgette", latin: ["Cucurbita pepo"], tasks: [
    {"id": "semer-ou-planter", "label": "Semer ou planter", "kind": "plantation", "start": "05-01", "end": "06-15", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "06-15", "end": "10-15", "src": "jardinermalin"},
  ] },
  { key: "pelargonium", name: "Géranium des balcons", latin: ["Pelargonium"], tasks: [
    {"id": "mettre-en-pot-dehors", "label": "Mettre en pot dehors", "kind": "plantation", "start": "05-01", "end": "05-31", "src": "jardinermalin"},
    {"id": "rentrer-avant-le-gel", "label": "Rentrer avant le gel", "kind": "protection", "start": "10-01", "end": "10-31", "src": "consoglobe"},
    {"id": "engrais", "label": "Commencer l’engrais liquide", "kind": "engrais", "start": "05-15", "end": "06-15", "src": "jardinermalin", "note": "Puis tous les 10 à 15 jours jusqu’à la fin de l’été.", "v": 2},
  ] },
  { key: "gazon", name: "Pelouse", latin: ["Lolium perenne", "Festuca", "Poa"], tasks: [
    {"id": "scarifier", "label": "Scarifier", "kind": "soin", "start": "04-15", "end": "05-31", "src": "gerbeaud", "note": "Avant les fortes chaleurs."},
    {"id": "regarnir-les-trous", "label": "Regarnir les trous", "kind": "plantation", "start": "08-25", "end": "10-10", "src": "wikipedia"},
    {"id": "engrais", "label": "Engrais gazon", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin", "note": "Après la première tonte.", "v": 2},
  ] },
  { key: "iris", name: "Iris", latin: ["Iris", "Iris germanica"], tasks: [
    {"id": "diviser", "label": "Diviser les rhizomes", "kind": "plantation", "start": "07-01", "end": "08-31", "src": "rhs", "note": "Après la floraison.", "freq": "Tous les 2 à 3 ans"},
  ] },
  { key: "hemerocalle", name: "Hémérocalle", latin: ["Hemerocallis"], tasks: [
    {"id": "rabattre", "label": "Rabattre les feuilles sèches", "kind": "taille", "start": "03-01", "end": "03-31", "src": "gamma"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-01", "end": "04-15", "src": "jardinermalin", "freq": "Tous les 3 à 5 ans"},
  ] },
  { key: "crocosmia", name: "Crocosmia", latin: ["Crocosmia"], tasks: [
    {"id": "diviser", "label": "Diviser les touffes serrées", "kind": "plantation", "start": "03-01", "end": "04-30", "src": "rhs", "freq": "Tous les 2 à 3 ans"},
  ] },
  { key: "pivoine", name: "Pivoine herbacée", latin: ["Paeonia"], tasks: [
    {"id": "rabattre", "label": "Couper les tiges sèches", "kind": "taille", "start": "10-15", "end": "11-30", "src": "jardinermalin", "note": "Quand le feuillage est sec. Une pivoine arbustive ne se rabat pas."},
    {"id": "compost-au-pied", "label": "Compost autour du pied", "kind": "engrais", "start": "03-15", "end": "04-30", "src": "jardinermalin"},
  ] },
  { key: "menthe", name: "Menthe ou ciboulette", latin: ["Mentha", "Allium schoenoprasum"], tasks: [
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-01", "end": "04-30", "src": "jardinermalin", "freq": "Pas chaque année, quand la touffe devient dense"},
  ] },
  { key: "citronnier", name: "Citronnier ou autre agrume en pot", latin: ["Citrus limon", "Citrus"], tasks: [
    {"id": "taille", "label": "Raccourcir les pousses", "kind": "taille", "start": "04-15", "end": "05-31", "src": "jardinermalin", "note": "Après les risques de gel, environ de moitié, au-dessus d’une feuille."},
    {"id": "sortir", "label": "Sortir le pot", "kind": "plantation", "start": "05-15", "end": "05-31", "src": "jardinermalin"},
    {"id": "engrais", "label": "Reprendre l’engrais agrumes", "kind": "engrais", "start": "03-01", "end": "03-31", "src": "jardinermalin", "freq": "Puis environ tous les 15 jours jusqu’en septembre"},
    {"id": "rentrer", "label": "Rentrer au frais et à la lumière", "kind": "protection", "start": "10-01", "end": "10-31", "src": "jardinermalin", "note": "Entre 3 et 10 °C."},
  ] },
  { key: "arum", name: "Arum d’Éthiopie (calla)", latin: ["Zantedeschia", "Arum"], tasks: [
    {"id": "planter", "label": "Planter les rhizomes", "kind": "plantation", "start": "03-01", "end": "05-31", "src": "jardinermalin", "note": "À 4 ou 5 cm de profondeur, pointe vers le haut."},
    {"id": "engrais", "label": "Premier engrais", "kind": "engrais", "start": "03-15", "end": "04-30", "src": "jardinermalin", "freq": "Puis toutes les 2 à 3 semaines de mai à août"},
    {"id": "rabattre", "label": "Couper le feuillage jauni", "kind": "taille", "start": "10-15", "end": "11-30", "src": "jardinermalin", "note": "Attendez qu’il soit entièrement jauni."},
    {"id": "pailler", "label": "Pailler, ou rentrer le pot", "kind": "protection", "start": "09-15", "end": "10-31", "src": "jardinermalin"},
  ] },
  { key: "anemone-japon", name: "Anémone du Japon", latin: ["Anemone hupehensis", "Anemone japonica", "Anemone hybrida", "Eriocapitella"], tasks: [
    {"id": "rabattre", "label": "Rabattre la touffe", "kind": "taille", "start": "02-15", "end": "03-31", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-01", "end": "04-15", "src": "jardinermalin", "freq": "Seulement si elle s’étend trop"},
  ] },
  { key: "anemone-printemps", name: "Anémone de printemps (de Caen, blanda, des bois)", latin: ["Anemone coronaria", "Anemone blanda", "Anemone nemorosa", "Anemonoides"], tasks: [
    {"id": "planter", "label": "Planter les bulbes", "kind": "plantation", "start": "09-15", "end": "11-30", "src": "rhs"},
    {"id": "pailler", "label": "Pailler les anémones de Caen en région froide", "kind": "protection", "start": "11-01", "end": "12-15", "src": "rhs"},
  ] },
  { key: "bananier", name: "Bananier", latin: ["Musa", "Ensete"], tasks: [
    {"id": "proteger", "label": "Protéger le tronc et pailler, ou rentrer le pot", "kind": "protection", "start": "10-15", "end": "11-30", "src": "jardinermalin", "note": "Retirez les feuilles noircies en posant la protection."},
    {"id": "decouvrir", "label": "Retirer la protection", "kind": "soin", "start": "04-15", "end": "05-31", "src": "jardinermalin", "note": "Après les gelées : mi-mai au nord de la Loire, plus tôt au sud."},
    {"id": "couper", "label": "Couper ce qui a gelé", "kind": "taille", "start": "04-01", "end": "05-31", "src": "jardinermalin"},
    {"id": "rejets", "label": "Séparer les rejets", "kind": "plantation", "start": "03-15", "end": "04-30", "src": "jardinermalin", "freq": "Seulement pour multiplier la plante"},
    {"id": "engrais", "label": "Reprendre l’engrais, si en pot", "kind": "engrais", "start": "04-01", "end": "04-30", "src": "jardinermalin", "freq": "Puis tous les 15 jours jusqu’à la fin de l’été"},
  ] },
  { key: "canna", name: "Canna", latin: ["Canna"], tasks: [
    {"id": "planter", "label": "Planter les rhizomes", "kind": "plantation", "start": "04-15", "end": "05-31", "src": "jardinermalin", "note": "À 10 ou 15 cm de profondeur."},
    {"id": "rabattre", "label": "Rabattre à 10 ou 15 cm", "kind": "taille", "start": "10-15", "end": "11-30", "src": "jardinermalin", "note": "Une fois le feuillage fané."},
    {"id": "rentrer", "label": "Arracher et rentrer les rhizomes", "kind": "protection", "start": "10-20", "end": "11-30", "src": "jardinermalin", "note": "Dans une pièce fraîche et aérée."},
  ] },
  { key: "strelitzia", name: "Oiseau de paradis (strelitzia)", latin: ["Strelitzia"], tasks: [
    {"id": "engrais", "label": "Engrais organique", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin", "freq": "À renouveler une fois l’été"},
    {"id": "rentrer", "label": "Rentrer le pot ou protéger", "kind": "protection", "start": "10-01", "end": "11-15", "src": "jardinermalin", "note": "Au-dessus de 10 °C."},
  ] },
  { key: "phormium", name: "Lin de Nouvelle-Zélande (phormium)", latin: ["Phormium"], tasks: [
    {"id": "hampes", "label": "Couper les fleurs fanées au plus court", "kind": "taille", "start": "08-15", "end": "10-15", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "09-15", "end": "11-15", "src": "jardinermalin", "freq": "Seulement pour multiplier la plante"},
    {"id": "pailler", "label": "Pailler le pied", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "cordyline", name: "Cordyline", latin: ["Cordyline"], tasks: [
    {"id": "feuilles", "label": "Retirer les feuilles sèches", "kind": "taille", "start": "04-01", "end": "05-31", "src": "jardinermalin", "note": "Ne taillez jamais la tête."},
    {"id": "engrais", "label": "Engrais en granulés au pied", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "proteger", "label": "Protéger des fortes gelées", "kind": "protection", "start": "11-01", "end": "12-15", "src": "wikipedia"},
  ] },
  { key: "bougainvillier", name: "Bougainvillier", latin: ["Bougainvillea"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "02-20", "end": "03-31", "src": "jardinermalin", "note": "Après les gelées, avant la reprise."},
    {"id": "engrais", "label": "Reprendre l’engrais", "kind": "engrais", "start": "03-15", "end": "04-30", "src": "jardinermalin", "freq": "À la fréquence du produit, jusqu’à l’automne"},
    {"id": "rentrer", "label": "Rentrer le pot", "kind": "protection", "start": "10-01", "end": "11-15", "src": "jardinermalin"},
  ] },
  { key: "palmier-nain", name: "Palmier nain (chamaerops)", latin: ["Chamaerops"], tasks: [
    {"id": "palmes", "label": "Couper les palmes sèches", "kind": "taille", "start": "04-01", "end": "05-31", "src": "jardinermalin", "note": "Au plus près du tronc."},
    {"id": "proteger", "label": "Protéger si l’hiver est rude", "kind": "protection", "start": "11-15", "end": "12-31", "src": "jardinermalin"},
  ] },
  { key: "palmier-chanvre", name: "Palmier chanvre", latin: ["Trachycarpus"], tasks: [
    {"id": "palmes", "label": "Couper les palmes sèches", "kind": "taille", "start": "04-01", "end": "05-31", "src": "jardinermalin"},
    {"id": "pailler-ete", "label": "Pailler avant l’été", "kind": "protection", "start": "05-15", "end": "06-30", "src": "jardinermalin"},
  ] },
  { key: "cycas", name: "Cycas", latin: ["Cycas"], tasks: [
    {"id": "feuilles", "label": "Couper les feuilles jaunies à la base", "kind": "taille", "start": "04-01", "end": "05-31", "src": "jardinermalin"},
    {"id": "engrais", "label": "Reprendre l’engrais liquide", "kind": "engrais", "start": "03-15", "end": "04-30", "src": "jardinermalin", "freq": "Puis tous les 15 jours jusqu’à fin septembre"},
    {"id": "rentrer", "label": "Rentrer le pot", "kind": "protection", "start": "10-01", "end": "11-15", "src": "jardinermalin", "note": "Dès que les nuits passent sous 5 °C."},
  ] },
  { key: "fougere-arborescente", name: "Fougère arborescente", latin: ["Dicksonia", "Cyathea"], tasks: [
    {"id": "compost", "label": "Compost mûr et paillage frais", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "frondes", "label": "Couper les frondes sèches", "kind": "taille", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "proteger", "label": "Protéger des fortes gelées", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "fatsia", name: "Fatsia du Japon (faux aralia)", latin: ["Fatsia"], tasks: [
    {"id": "taille", "label": "Taille, si besoin", "kind": "taille", "start": "02-20", "end": "03-31", "src": "jardinermalin", "note": "Quand les fortes gelées sont passées."},
    {"id": "voile", "label": "Voile d’hivernage ou rentrer le pot", "kind": "protection", "start": "11-15", "end": "12-31", "src": "jardinermalin"},
  ] },
  { key: "alocasia", name: "Alocasia", latin: ["Alocasia"], tasks: [
    {"id": "engrais", "label": "Reprendre l’engrais", "kind": "engrais", "start": "03-01", "end": "03-31", "src": "jardinermalin", "freq": "Puis tous les 15 jours jusqu’en septembre"},
    {"id": "rentrer", "label": "Rentrer avant les premières fraîcheurs", "kind": "protection", "start": "09-15", "end": "10-15", "src": "jardinermalin"},
  ] },
  { key: "colocasia", name: "Colocasia (oreille d’éléphant)", latin: ["Colocasia"], tasks: [
    {"id": "demarrer", "label": "Démarrer les cormes au chaud", "kind": "plantation", "start": "03-01", "end": "04-30", "src": "jardinermalin"},
    {"id": "sortir", "label": "Planter dehors", "kind": "plantation", "start": "05-15", "end": "06-15", "src": "jardinermalin", "note": "Quand le sol dépasse 15 °C."},
    {"id": "rentrer", "label": "Arracher les cormes ou pailler épais", "kind": "protection", "start": "10-15", "end": "11-20", "src": "jardinermalin", "note": "Conservez les cormes entre 10 et 15 °C."},
  ] },
  { key: "gunnera", name: "Gunnera (rhubarbe géante)", latin: ["Gunnera"], tasks: [
    {"id": "couvrir", "label": "Couper les feuilles et en couvrir la souche", "kind": "protection", "start": "10-15", "end": "11-30", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-15", "end": "05-15", "src": "jardinermalin", "freq": "Seulement pour multiplier la plante"},
  ] },
  { key: "hedychium", name: "Gingembre ornemental (hedychium)", latin: ["Hedychium"], tasks: [
    {"id": "planter", "label": "Planter les rhizomes", "kind": "plantation", "start": "04-15", "end": "05-31", "src": "jardinermalin"},
    {"id": "rabattre", "label": "Couper le feuillage fané", "kind": "taille", "start": "10-15", "end": "11-30", "src": "jardinermalin"},
    {"id": "proteger", "label": "Mettre à l’abri du gel", "kind": "protection", "start": "10-15", "end": "11-30", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser les rhizomes", "kind": "plantation", "start": "04-15", "end": "05-31", "src": "jardinermalin", "freq": "Seulement pour multiplier la plante"},
  ] },
  { key: "callistemon", name: "Rince-bouteille (callistemon)", latin: ["Callistemon", "Melaleuca citrina"], tasks: [
    {"id": "equilibrer", "label": "Taille légère de forme", "kind": "taille", "start": "03-15", "end": "04-30", "src": "jardinermalin"},
    {"id": "defleurir", "label": "Raccourcir de moitié les pousses défleuries", "kind": "taille", "start": "06-15", "end": "08-15", "src": "jardinermalin"},
    {"id": "proteger", "label": "Mettre hors gel en région froide", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "mimosa", name: "Mimosa", latin: ["Acacia dealbata", "Acacia"], tasks: [
    {"id": "taille", "label": "Taille après floraison", "kind": "taille", "start": "03-01", "end": "04-15", "src": "jardinermalin"},
    {"id": "proteger", "label": "Pailler et voiler les jeunes sujets", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "eucalyptus", name: "Eucalyptus", latin: ["Eucalyptus"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "proteger", "label": "Pailler, ou rentrer le pot", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "grenadier", name: "Grenadier", latin: ["Punica"], tasks: [
    {"id": "taille", "label": "Taille après la chute des feuilles", "kind": "taille", "start": "11-15", "end": "01-31", "src": "jardinermalin"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "03-01", "end": "04-30", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "09-01", "end": "11-30", "src": "jardinermalin"},
    {"id": "pailler", "label": "Pailler le pied", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "passiflore", name: "Passiflore", latin: ["Passiflora"], tasks: [
    {"id": "taille", "label": "Taille de printemps", "kind": "taille", "start": "04-01", "end": "05-31", "src": "gamma"},
    {"id": "engrais", "label": "Engrais", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "pailler", "label": "Pailler, ou rentrer le pot", "kind": "protection", "start": "10-01", "end": "11-15", "src": "jardinermalin"},
  ] },
  { key: "brugmansia", name: "Brugmansia (trompette des anges)", latin: ["Brugmansia", "Datura"], tasks: [
    {"id": "taille", "label": "Taille, même sévère", "kind": "taille", "start": "03-01", "end": "04-15", "src": "jardinermalin", "note": "Plante très toxique : portez des gants."},
    {"id": "engrais", "label": "Reprendre l’engrais", "kind": "engrais", "start": "04-15", "end": "05-31", "src": "jardinermalin", "freq": "Puis tous les mois en pot jusqu’à la fin de l’été"},
    {"id": "rentrer", "label": "Rentrer le pot, pailler en pleine terre", "kind": "protection", "start": "10-01", "end": "11-15", "src": "jardinermalin"},
  ] },
  { key: "fuchsia", name: "Fuchsia", latin: ["Fuchsia"], tasks: [
    {"id": "taille-pot", "label": "Taille, si en pot", "kind": "taille", "start": "03-01", "end": "04-15", "src": "jardinermalin"},
    {"id": "taille-rustique", "label": "Taille, si en pleine terre", "kind": "taille", "start": "11-01", "end": "11-30", "src": "jardinermalin"},
    {"id": "engrais", "label": "Reprendre l’engrais", "kind": "engrais", "start": "05-01", "end": "05-31", "src": "jardinermalin", "freq": "Puis tous les 15 jours jusqu’en août"},
    {"id": "proteger", "label": "Pailler, ou rentrer le pot", "kind": "protection", "start": "10-01", "end": "11-30", "src": "jardinermalin"},
  ] },
  { key: "eucomis", name: "Fleur ananas (eucomis)", latin: ["Eucomis"], tasks: [
    {"id": "planter", "label": "Planter les bulbes", "kind": "plantation", "start": "03-01", "end": "04-30", "src": "jardinermalin"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "03-01", "end": "03-31", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser les touffes", "kind": "plantation", "start": "03-01", "end": "03-31", "src": "jardinermalin", "freq": "Tous les 3 à 4 ans"},
    {"id": "pailler", "label": "Pailler, ou mettre le pot à l’abri", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "alstroemere", name: "Alstroemère (lis des Incas)", latin: ["Alstroemeria"], tasks: [
    {"id": "engrais", "label": "Engrais plantes fleuries", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "rabattre", "label": "Rabattre le feuillage fané", "kind": "taille", "start": "10-01", "end": "11-15", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser après la floraison", "kind": "plantation", "start": "09-15", "end": "10-31", "src": "jardinermalin", "freq": "Pas avant 2 ou 3 ans"},
    {"id": "pailler", "label": "Pailler le pied", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "glaieul", name: "Glaïeul", latin: ["Gladiolus"], tasks: [
    {"id": "planter", "label": "Planter les bulbes", "kind": "plantation", "start": "03-15", "end": "06-15", "src": "jardinermalin", "note": "À 10 cm de profondeur."},
    {"id": "arracher", "label": "Arracher et rentrer les bulbes", "kind": "protection", "start": "10-01", "end": "11-15", "src": "jardinermalin", "note": "Une fois le feuillage fané. Inutile là où il ne gèle pas."},
  ] },
  { key: "acanthe", name: "Acanthe", latin: ["Acanthus"], tasks: [
    {"id": "rabattre", "label": "Rabattre la touffe", "kind": "taille", "start": "11-01", "end": "11-30", "src": "jardinermalin"},
    {"id": "pailler", "label": "Pailler le pied", "kind": "protection", "start": "11-01", "end": "11-30", "src": "jardinermalin"},
    {"id": "engrais", "label": "Engrais", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
  ] },
  { key: "gaura", name: "Gaura", latin: ["Gaura", "Oenothera lindheimeri"], tasks: [
    {"id": "rabattre", "label": "Rabattre à 10 ou 15 cm", "kind": "taille", "start": "02-15", "end": "03-20", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "10-01", "end": "11-15", "src": "jardinermalin", "freq": "Seulement pour multiplier la plante"},
    {"id": "pailler", "label": "Pailler le pied", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "euphorbe", name: "Euphorbe", latin: ["Euphorbia"], tasks: [
    {"id": "persistante", "label": "Taille après floraison, si persistante", "kind": "taille", "start": "05-01", "end": "06-30", "src": "jardinermalin", "note": "Sève irritante : portez des gants."},
    {"id": "caduque", "label": "Rabattre, si caduque", "kind": "taille", "start": "11-01", "end": "03-15", "src": "jardinermalin", "note": "Sève irritante : portez des gants."},
  ] },
  { key: "yucca", name: "Yucca", latin: ["Yucca"], tasks: [
    {"id": "feuilles", "label": "Retirer les feuilles abîmées", "kind": "taille", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "engrais", "label": "Engrais pour plantes grasses", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "pailler", "label": "Pailler en région froide", "kind": "protection", "start": "10-15", "end": "11-30", "src": "jardinermalin"},
  ] },
  { key: "agave", name: "Agave ou aloès", latin: ["Agave", "Aloe"], tasks: [
    {"id": "feuilles", "label": "Retirer les feuilles sèches", "kind": "taille", "start": "04-01", "end": "05-31", "src": "jardinermalin"},
    {"id": "proteger", "label": "Mettre hors gel et à l’abri de la pluie", "kind": "protection", "start": "10-15", "end": "11-30", "src": "jardinermalin"},
  ] },
  { key: "aeonium", name: "Aeonium", latin: ["Aeonium"], tasks: [
    {"id": "taille", "label": "Taille et boutures", "kind": "taille", "start": "09-15", "end": "11-15", "src": "jardinermalin"},
    {"id": "rentrer", "label": "Rentrer avant le gel", "kind": "protection", "start": "10-01", "end": "11-15", "src": "jardinermalin"},
  ] },
  { key: "photinia", name: "Photinia", latin: ["Photinia"], tasks: [
    {"id": "taille", "label": "Taille après floraison", "kind": "taille", "start": "05-15", "end": "06-30", "src": "jardinermalin"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
  ] },
  { key: "escallonia", name: "Escallonia", latin: ["Escallonia"], tasks: [
    {"id": "taille-hiver", "label": "Rééquilibrer la silhouette", "kind": "taille", "start": "02-15", "end": "03-20", "src": "jardinermalin"},
    {"id": "taille-ete", "label": "Rafraîchir après floraison, si besoin", "kind": "taille", "start": "08-20", "end": "09-30", "src": "jardinermalin"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "proteger", "label": "Pailler ou voiler en région froide", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "pittosporum", name: "Pittosporum", latin: ["Pittosporum"], tasks: [
    {"id": "taille", "label": "Taille après floraison, si besoin", "kind": "taille", "start": "06-01", "end": "07-15", "src": "jardinermalin"},
    {"id": "engrais", "label": "Engrais", "kind": "engrais", "start": "03-01", "end": "04-15", "src": "jardinermalin"},
    {"id": "proteger", "label": "Pailler ou voiler en région froide", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "eleagnus", name: "Éléagnus (chalef)", latin: ["Elaeagnus"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-15", "end": "05-15", "src": "jardinermalin", "note": "Après les fortes gelées."},
    {"id": "taille-ete", "label": "Taille légère, si la haie grossit trop", "kind": "taille", "start": "08-20", "end": "09-30", "src": "jardinermalin"},
  ] },
  { key: "abelia", name: "Abélia", latin: ["Abelia", "Linnaea"], tasks: [
    {"id": "taille", "label": "Taille légère", "kind": "taille", "start": "02-20", "end": "04-10", "src": "jardinermalin"},
    {"id": "vieilles-branches", "label": "Retirer une ou deux vieilles branches à la base", "kind": "taille", "start": "02-20", "end": "04-10", "src": "jardinermalin", "freq": "Une fois toutes les quelques années"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
  ] },
  { key: "nandina", name: "Bambou sacré (nandina)", latin: ["Nandina"], tasks: [
    {"id": "taille", "label": "Taille après floraison, si besoin", "kind": "taille", "start": "06-15", "end": "07-31", "src": "jardinermalin"},
  ] },
  { key: "deutzia", name: "Deutzia", latin: ["Deutzia"], tasks: [
    {"id": "taille", "label": "Taille après floraison", "kind": "taille", "start": "06-15", "end": "07-31", "src": "jardinermalin", "note": "Raccourcissez d’environ moitié les rameaux de l’année."},
    {"id": "engrais", "label": "Engrais arbustes à fleurs", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
  ] },
  { key: "spiree-printemps", name: "Spirée de printemps", latin: ["Spiraea arguta", "Spiraea cinerea", "Spiraea thunbergii", "Spiraea vanhouttei", "Spiraea prunifolia"], tasks: [
    {"id": "taille", "label": "Taille juste après la floraison", "kind": "taille", "start": "05-01", "end": "06-15", "src": "jardinermalin"},
  ] },
  { key: "spiree-ete", name: "Spirée d’été", latin: ["Spiraea japonica", "Spiraea douglasii", "Spiraea billardii", "Spiraea"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "02-20", "end": "03-31", "src": "jardinermalin"},
  ] },
  { key: "berberis", name: "Berbéris (épine-vinette)", latin: ["Berberis"], tasks: [
    {"id": "taille", "label": "Taille d’automne", "kind": "taille", "start": "10-01", "end": "11-15", "src": "jardinermalin", "note": "Épines : portez des gants épais."},
    {"id": "taille-haie", "label": "Seconde taille, si en haie", "kind": "taille", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
  ] },
  { key: "ciste", name: "Ciste", latin: ["Cistus"], tasks: [
    {"id": "taille", "label": "Taille légère après floraison", "kind": "taille", "start": "07-01", "end": "08-15", "src": "jardinermalin"},
    {"id": "proteger", "label": "Pailler ou voiler en région froide", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "cornouiller-bois", name: "Cornouiller à bois coloré", latin: ["Cornus alba", "Cornus sericea", "Cornus sanguinea"], tasks: [
    {"id": "rabattre", "label": "Rabattre à 20 ou 30 cm du sol", "kind": "taille", "start": "02-15", "end": "03-31", "src": "jardinermalin"},
    {"id": "compost", "label": "Compost et paillage", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin", "freq": "Tous les 2 à 3 ans"},
  ] },
  { key: "cornouiller-fleurs", name: "Cornouiller à fleurs", latin: ["Cornus kousa", "Cornus florida", "Cornus"], tasks: [
    {"id": "taille", "label": "Rééquilibrer après floraison, si besoin", "kind": "taille", "start": "06-15", "end": "07-31", "src": "jardinermalin"},
    {"id": "compost", "label": "Compost et paillage", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin", "freq": "Tous les 2 à 3 ans"},
  ] },
  { key: "mahonia", name: "Mahonia", latin: ["Mahonia", "Berberis aquifolium"], tasks: [
    {"id": "taille", "label": "Taille légère après floraison", "kind": "taille", "start": "04-01", "end": "05-15", "src": "jardinermalin"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
  ] },
  { key: "cotinus", name: "Arbre à perruques (cotinus)", latin: ["Cotinus"], tasks: [
    {"id": "taille", "label": "Taille, si besoin", "kind": "taille", "start": "02-15", "end": "03-20", "src": "jardinermalin"},
  ] },
  { key: "laurier-sauce", name: "Laurier-sauce", latin: ["Laurus nobilis"], tasks: [
    {"id": "taille", "label": "Taille après floraison", "kind": "taille", "start": "04-15", "end": "06-15", "src": "jardinermalin"},
    {"id": "voile", "label": "Voile d’hivernage en climat froid", "kind": "protection", "start": "11-15", "end": "12-31", "src": "jardinermalin"},
  ] },
  { key: "arbousier", name: "Arbousier", latin: ["Arbutus"], tasks: [
    {"id": "taille", "label": "Taille légère, si besoin", "kind": "taille", "start": "02-20", "end": "04-10", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "10-01", "end": "12-31", "src": "jardinermalin"},
    {"id": "proteger", "label": "Protéger les jeunes plants et les pots", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "albizia", name: "Albizia (arbre à soie)", latin: ["Albizia"], tasks: [
    {"id": "bois-mort", "label": "Retirer le bois mort ou mal placé", "kind": "taille", "start": "03-01", "end": "04-15", "src": "usage"},
    {"id": "proteger", "label": "Pailler les jeunes arbres", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "skimmia", name: "Skimmia", latin: ["Skimmia"], tasks: [
    {"id": "taille", "label": "Pincer après floraison, si besoin", "kind": "taille", "start": "05-15", "end": "06-20", "src": "jardinermalin"},
    {"id": "engrais", "label": "Compost ou engrais terre de bruyère", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
  ] },
  { key: "bruyere", name: "Bruyère", latin: ["Calluna", "Erica"], tasks: [
    {"id": "taille-ete", "label": "Tailler les bruyères d’été", "kind": "taille", "start": "10-01", "end": "11-30", "src": "jardinermalin", "note": "Ne coupez pas dans le vieux bois."},
    {"id": "taille-hiver", "label": "Tailler les bruyères d’hiver défleuries", "kind": "taille", "start": "04-01", "end": "05-15", "src": "jardinermalin"},
    {"id": "engrais", "label": "Engrais terre de bruyère", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin", "v": 2},
  ] },
  { key: "pieris", name: "Andromède (pieris)", latin: ["Pieris"], tasks: [
    {"id": "fleurs", "label": "Couper les fleurs fanées", "kind": "taille", "start": "04-15", "end": "06-15", "src": "jardinermalin"},
    {"id": "engrais", "label": "Engrais terre de bruyère", "kind": "engrais", "start": "03-15", "end": "04-30", "src": "usage"},
  ] },
  { key: "ceanothe", name: "Céanothe", latin: ["Ceanothus"], tasks: [
    {"id": "persistant", "label": "Taille après floraison, si persistant", "kind": "taille", "start": "05-15", "end": "07-15", "src": "jardinermalin"},
    {"id": "caduc", "label": "Taille courte, si caduc", "kind": "taille", "start": "02-15", "end": "03-20", "src": "jardinermalin"},
  ] },
  { key: "sureau", name: "Sureau", latin: ["Sambucus"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-01", "end": "04-10", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte des baies", "kind": "recolte", "start": "08-01", "end": "09-30", "src": "jardinermalin", "note": "À cuire : crues, elles sont toxiques.", "v": 2},
  ] },
  { key: "gardenia", name: "Gardénia", latin: ["Gardenia"], tasks: [
    {"id": "engrais", "label": "Engrais terre de bruyère", "kind": "engrais", "start": "06-01", "end": "06-30", "src": "gerbeaud", "note": "Engrais liquide, à renouveler tous les 15 jours pendant l’été."},
    {"id": "taille", "label": "Taille légère après floraison", "kind": "taille", "start": "10-01", "end": "10-31", "src": "jardinermalin"},
    {"id": "rentrer", "label": "Rentrer le pot, ou protéger", "kind": "protection", "start": "10-01", "end": "11-15", "src": "jardinermalin"},
  ] },
  { key: "lupin", name: "Lupin", latin: ["Lupinus"], tasks: [
    {"id": "hampes", "label": "Couper les fleurs fanées au plus court", "kind": "taille", "start": "06-15", "end": "07-31", "src": "jardinermalin"},
    {"id": "nettoyer", "label": "Couper le feuillage fané", "kind": "taille", "start": "11-15", "end": "01-31", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "09-15", "end": "11-15", "src": "jardinermalin", "freq": "Tous les 4 ou 5 ans"},
  ] },
  { key: "heuchere", name: "Heuchère", latin: ["Heuchera", "Heucherella"], tasks: [
    {"id": "nettoyer", "label": "Retirer les feuilles abîmées", "kind": "taille", "start": "02-15", "end": "03-20", "src": "gerbeaud"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-15", "end": "04-30", "src": "gerbeaud", "freq": "Tous les 3 à 4 ans"},
  ] },
  { key: "delphinium", name: "Delphinium (pied-d’alouette)", latin: ["Delphinium"], tasks: [
    {"id": "tuteurer", "label": "Tuteurer les grandes tiges", "kind": "soin", "start": "04-15", "end": "05-31", "src": "usage"},
    {"id": "refleurir", "label": "Couper les tiges défleuries", "kind": "taille", "start": "06-20", "end": "08-15", "src": "jardinermalin"},
    {"id": "rabattre", "label": "Rabattre les tiges", "kind": "taille", "start": "10-01", "end": "11-15", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-15", "end": "05-15", "src": "jardinermalin", "freq": "Seulement si la touffe s’essouffle"},
  ] },
  { key: "rose-tremiere", name: "Rose trémière", latin: ["Alcea"], tasks: [
    {"id": "semer", "label": "Semer ou planter", "kind": "plantation", "start": "03-15", "end": "05-31", "src": "jardinermalin"},
    {"id": "couper", "label": "Couper les tiges défleuries", "kind": "taille", "start": "09-15", "end": "11-15", "src": "jardinermalin", "note": "Laissez-en quelques-unes pour qu’elle se ressème."},
  ] },
  { key: "muguet", name: "Muguet", latin: ["Convallaria"], tasks: [
    {"id": "planter", "label": "Planter les griffes", "kind": "plantation", "start": "10-01", "end": "11-30", "src": "jardinermalin", "note": "Ou en mars en région froide. Plante très toxique."},
  ] },
  { key: "sedum", name: "Orpin (sedum)", latin: ["Sedum", "Phedimus", "Hylotelephium"], tasks: [
    {"id": "couper", "label": "Couper les tiges sèches", "kind": "taille", "start": "02-15", "end": "03-20", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-15", "end": "05-15", "src": "jardinermalin", "freq": "Tous les 3 à 5 ans"},
  ] },
  { key: "chrysantheme", name: "Chrysanthème", latin: ["Chrysanthemum"], tasks: [
    {"id": "pincer", "label": "Pincer les jeunes pousses", "kind": "taille", "start": "05-01", "end": "06-30", "src": "jardinermalin"},
    {"id": "rabattre", "label": "Rabattre à 10 cm après floraison", "kind": "taille", "start": "11-15", "end": "12-31", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "proteger", "label": "Mettre le pot hors gel", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "fougere", name: "Fougère de jardin", latin: ["Dryopteris", "Polystichum", "Athyrium", "Asplenium", "Matteuccia", "Osmunda", "Polypodium"], tasks: [
    {"id": "frondes", "label": "Couper les frondes sèches", "kind": "taille", "start": "02-15", "end": "03-20", "src": "jardinermalin"},
    {"id": "diviser", "label": "Diviser la touffe", "kind": "plantation", "start": "09-15", "end": "11-15", "src": "jardinermalin", "freq": "Seulement pour multiplier la plante"},
  ] },
  { key: "lis", name: "Lis", latin: ["Lilium"], tasks: [
    {"id": "planter", "label": "Planter les bulbes", "kind": "plantation", "start": "10-01", "end": "11-30", "src": "gerbeaud", "note": "Entre 10 et 15 cm de profondeur, en terre bien drainée."},
    {"id": "couper", "label": "Couper les tiges sèches", "kind": "taille", "start": "10-01", "end": "11-15", "src": "usage", "note": "Attendez que le feuillage ait jauni."},
  ] },
  { key: "ail-ornement", name: "Ail d’ornement (allium)", latin: ["Allium giganteum", "Allium hollandicum", "Allium aflatunense", "Allium cristophii"], tasks: [
    {"id": "planter", "label": "Planter les bulbes", "kind": "plantation", "start": "09-15", "end": "11-30", "src": "jardinermalin"},
  ] },
  { key: "begonia", name: "Bégonia", latin: ["Begonia"], tasks: [
    {"id": "planter", "label": "Planter dehors", "kind": "plantation", "start": "05-10", "end": "06-10", "src": "jardinermalin", "note": "Après les dernières gelées."},
    {"id": "engrais", "label": "Commencer l’engrais", "kind": "engrais", "start": "06-01", "end": "06-30", "src": "jardinermalin", "freq": "Puis tous les 15 jours pendant la floraison"},
    {"id": "arracher", "label": "Arracher et rentrer les tubercules", "kind": "protection", "start": "10-01", "end": "11-10", "src": "jardinermalin", "note": "Au sec, entre 10 et 13 °C."},
  ] },
  { key: "petunia", name: "Pétunia ou surfinia", latin: ["Petunia", "Calibrachoa"], tasks: [
    {"id": "planter", "label": "Planter après les gelées", "kind": "plantation", "start": "04-15", "end": "05-31", "src": "jardinermalin"},
    {"id": "engrais", "label": "Commencer l’engrais plantes fleuries", "kind": "engrais", "start": "05-15", "end": "06-15", "src": "jardinermalin", "freq": "Puis toutes les semaines pendant la floraison"},
  ] },
  { key: "dipladenia", name: "Dipladénia", latin: ["Mandevilla", "Dipladenia"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "02-15", "end": "03-31", "src": "jardinermalin"},
    {"id": "engrais", "label": "Reprendre l’engrais", "kind": "engrais", "start": "05-01", "end": "05-31", "src": "jardinermalin", "freq": "Régulièrement jusqu’en septembre"},
    {"id": "rentrer", "label": "Rentrer le pot, ou protéger", "kind": "protection", "start": "09-20", "end": "10-31", "src": "jardinermalin", "note": "Avant que les nuits passent sous 10 °C."},
  ] },
  { key: "solanum", name: "Faux jasmin (solanum)", latin: ["Solanum laxum", "Solanum jasminoides", "Solanum crispum", "Lycianthes"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-15", "end": "05-31", "src": "jardinermalin", "note": "Jamais à l’automne."},
    {"id": "engrais", "label": "Engrais", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin", "freq": "À renouveler l’été"},
    {"id": "pailler", "label": "Pailler épais les premières années", "kind": "protection", "start": "11-01", "end": "12-15", "src": "jardinermalin"},
  ] },
  { key: "tibouchina", name: "Tibouchina", latin: ["Tibouchina", "Pleroma"], tasks: [
    {"id": "taille", "label": "Taille courte", "kind": "taille", "start": "02-15", "end": "03-20", "src": "jardinermalin"},
    {"id": "engrais", "label": "Reprendre l’engrais", "kind": "engrais", "start": "04-01", "end": "04-30", "src": "jardinermalin", "freq": "Puis une à deux fois par mois en été"},
    {"id": "rentrer", "label": "Rentrer le pot, ou protéger", "kind": "protection", "start": "10-01", "end": "11-15", "src": "jardinermalin"},
  ] },
  { key: "lantana", name: "Lantana", latin: ["Lantana"], tasks: [
    {"id": "taille", "label": "Raccourcir chaque branche à 1 ou 2 yeux", "kind": "taille", "start": "01-15", "end": "03-15", "src": "jardinermalin"},
    {"id": "rentrer", "label": "Rentrer le pot, ou protéger", "kind": "protection", "start": "10-01", "end": "11-15", "src": "jardinermalin"},
  ] },
  { key: "bignone", name: "Bignone", latin: ["Campsis", "Bignonia"], tasks: [
    {"id": "taille", "label": "Taille, si elle s’étend trop", "kind": "taille", "start": "02-15", "end": "03-20", "src": "jardinermalin"},
    {"id": "engrais", "label": "Engrais organique", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
  ] },
  { key: "plumbago", name: "Plumbago (dentelaire du Cap)", latin: ["Plumbago"], tasks: [
    {"id": "taille", "label": "Taille légère", "kind": "taille", "start": "02-20", "end": "04-10", "src": "jardinermalin"},
    {"id": "engrais", "label": "Reprendre l’engrais", "kind": "engrais", "start": "03-15", "end": "04-30", "src": "jardinermalin", "freq": "Puis tous les 15 jours jusqu’à la fin des fleurs"},
    {"id": "rentrer", "label": "Rentrer le pot, ou protéger", "kind": "protection", "start": "10-01", "end": "11-15", "src": "jardinermalin"},
  ] },
  { key: "kaki", name: "Plaqueminier (kaki)", latin: ["Diospyros"], tasks: [
    {"id": "taille", "label": "Taille modérée", "kind": "taille", "start": "12-15", "end": "02-28", "src": "jardinermalin"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "10-01", "end": "11-30", "src": "jardinermalin"},
  ] },
  { key: "kiwi", name: "Kiwi", latin: ["Actinidia"], tasks: [
    {"id": "taille-hiver", "label": "Taille d’hiver", "kind": "taille", "start": "12-01", "end": "02-28", "src": "jardinermalin", "note": "Hors gel."},
    {"id": "taille-ete", "label": "Taille en vert", "kind": "taille", "start": "07-01", "end": "07-31", "src": "jardinermalin"},
    {"id": "engrais", "label": "Engrais organique", "kind": "engrais", "start": "02-15", "end": "03-20", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "10-15", "end": "11-30", "src": "jardinermalin", "note": "Avant les premières gelées."},
  ] },
  { key: "amandier", name: "Amandier", latin: ["Prunus dulcis", "Prunus amygdalus"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "02-15", "end": "03-15", "src": "jardinermalin", "note": "Par temps sec."},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "08-15", "end": "09-30", "src": "jardinermalin"},
  ] },
  { key: "pecher", name: "Pêcher ou nectarinier", latin: ["Prunus persica"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "02-15", "end": "03-31", "src": "jardinermalin"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "07-01", "end": "09-15", "src": "jardinermalin"},
    {"id": "cloque", "label": "Traiter contre la cloque", "kind": "soin", "start": "02-15", "end": "03-31", "src": "jardinermalin", "note": "Bouillie bordelaise, à renouveler tous les 15 jours.", "v": 2},
  ] },
  { key: "abricotier", name: "Abricotier", latin: ["Prunus armeniaca"], tasks: [
    {"id": "taille", "label": "Taille légère après récolte", "kind": "taille", "start": "08-15", "end": "09-30", "src": "wikipedia"},
    {"id": "compost", "label": "Compost au pied", "kind": "engrais", "start": "03-01", "end": "04-15", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "06-15", "end": "08-31", "src": "jardinermalin"},
    {"id": "traitement", "label": "Bouillie bordelaise", "kind": "soin", "start": "03-15", "end": "04-30", "src": "gerbeaud", "note": "Contre la moniliose et l’oïdium.", "v": 2},
  ] },
  { key: "cognassier", name: "Cognassier (coing)", latin: ["Cydonia"], tasks: [
    {"id": "taille", "label": "Taille légère", "kind": "taille", "start": "11-15", "end": "03-10", "src": "jardinermalin", "freq": "Pas forcément chaque année"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "10-01", "end": "11-15", "src": "jardinermalin"},
  ] },
  { key: "myrtillier", name: "Myrtillier", latin: ["Vaccinium"], tasks: [
    {"id": "taille", "label": "Retirer les branches de plus de 3 ans", "kind": "taille", "start": "02-01", "end": "03-31", "src": "jardinermalin", "freq": "Tous les 3 à 4 ans"},
    {"id": "engrais", "label": "Engrais", "kind": "engrais", "start": "03-15", "end": "05-15", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "06-15", "end": "08-31", "src": "jardinermalin"},
  ] },
  { key: "mandarinier", name: "Kumquat, oranger ou mandarinier en pot", latin: ["Citrus japonica", "Citrus reticulata", "Citrus sinensis", "Fortunella"], tasks: [
    {"id": "sortir", "label": "Sortir le pot", "kind": "plantation", "start": "05-15", "end": "05-31", "src": "jardinermalin"},
    {"id": "engrais", "label": "Reprendre l’engrais agrumes", "kind": "engrais", "start": "03-01", "end": "03-31", "src": "jardinermalin", "freq": "Puis environ tous les 15 jours jusqu’en septembre"},
    {"id": "rentrer", "label": "Rentrer au frais et à la lumière", "kind": "protection", "start": "10-01", "end": "10-31", "src": "jardinermalin"},
  ] },
  { key: "rhubarbe", name: "Rhubarbe", latin: ["Rheum"], tasks: [
    {"id": "engrais", "label": "Compost ou engrais", "kind": "engrais", "start": "03-01", "end": "04-15", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "04-15", "end": "09-30", "src": "jardinermalin", "note": "Pas la première année."},
    {"id": "diviser", "label": "Diviser et renouveler le pied", "kind": "plantation", "start": "09-15", "end": "11-15", "src": "jardinermalin", "freq": "Tous les 5 à 10 ans"},
  ] },
  { key: "artichaut", name: "Artichaut", latin: ["Cynara"], tasks: [
    {"id": "oeilletons", "label": "Prélever et planter des œilletons", "kind": "plantation", "start": "03-15", "end": "05-15", "src": "jardinermalin", "freq": "Quand le pied devient trop dense"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "05-15", "end": "10-15", "src": "jardinermalin"},
    {"id": "proteger", "label": "Butter et pailler", "kind": "protection", "start": "10-15", "end": "11-30", "src": "jardinermalin"},
  ] },
  { key: "aubergine", name: "Aubergine", latin: ["Solanum melongena"], tasks: [
    {"id": "planter", "label": "Planter après les gelées", "kind": "plantation", "start": "05-15", "end": "06-20", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "07-15", "end": "10-15", "src": "jardinermalin"},
  ] },
  { key: "poivron", name: "Poivron ou piment", latin: ["Capsicum"], tasks: [
    {"id": "planter", "label": "Planter", "kind": "plantation", "start": "05-10", "end": "05-31", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "07-15", "end": "09-30", "src": "jardinermalin"},
  ] },
  { key: "haricot", name: "Haricot", latin: ["Phaseolus"], tasks: [
    {"id": "semer", "label": "Semer", "kind": "plantation", "start": "04-20", "end": "07-15", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "06-15", "end": "10-15", "src": "jardinermalin"},
  ] },
  { key: "pomme-de-terre", name: "Pomme de terre", latin: ["Solanum tuberosum"], tasks: [
    {"id": "planter", "label": "Planter", "kind": "plantation", "start": "03-15", "end": "04-30", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "06-15", "end": "10-15", "src": "jardinermalin"},
  ] },
  { key: "ail", name: "Ail ou échalote", latin: ["Allium sativum", "Allium ascalonicum"], tasks: [
    {"id": "planter", "label": "Planter les gousses", "kind": "plantation", "start": "11-01", "end": "11-30", "src": "consoglobe"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "06-15", "end": "07-31", "src": "wikipedia"},
  ] },
  { key: "carotte", name: "Carotte", latin: ["Daucus carota"], tasks: [
    {"id": "semer", "label": "Semer", "kind": "plantation", "start": "03-15", "end": "07-15", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "06-15", "end": "11-15", "src": "jardinermalin"},
  ] },
  { key: "courge", name: "Courge, potiron ou potimarron", latin: ["Cucurbita maxima", "Cucurbita moschata"], tasks: [
    {"id": "planter", "label": "Semer ou planter", "kind": "plantation", "start": "05-01", "end": "06-10", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "09-15", "end": "11-10", "src": "jardinermalin"},
  ] },
  { key: "concombre", name: "Concombre ou cornichon", latin: ["Cucumis"], tasks: [
    {"id": "planter", "label": "Semer ou planter", "kind": "plantation", "start": "05-01", "end": "06-15", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "07-01", "end": "10-10", "src": "jardinermalin"},
  ] },
  { key: "basilic", name: "Basilic", latin: ["Ocimum"], tasks: [
    {"id": "planter", "label": "Planter après les gelées", "kind": "plantation", "start": "05-01", "end": "06-15", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "06-01", "end": "10-10", "src": "jardinermalin"},
  ] },
  { key: "sauge", name: "Sauge", latin: ["Salvia"], tasks: [
    {"id": "taille", "label": "Taille", "kind": "taille", "start": "03-15", "end": "04-30", "src": "jardinermalin", "note": "Après les fortes gelées."},
  ] },
  { key: "verveine-citronnelle", name: "Verveine citronnelle", latin: ["Aloysia"], tasks: [
    {"id": "taille", "label": "Rabattre à environ 20 cm", "kind": "taille", "start": "04-01", "end": "04-30", "src": "jardinermalin"},
    {"id": "recolte", "label": "Récolte", "kind": "recolte", "start": "06-01", "end": "09-30", "src": "jardinermalin"},
    {"id": "rentrer", "label": "Rentrer le pot, ou protéger", "kind": "protection", "start": "10-01", "end": "11-10", "src": "jardinermalin"},
  ] },
]

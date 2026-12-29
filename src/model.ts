/** Dates : chaînes locales AAAA-MM-JJ. Périodes : MM-JJ, `end` < `start` = à cheval sur deux années. */
export type Kind = 'taille' | 'engrais' | 'protection' | 'plantation' | 'recolte' | 'rempotage' | 'soin'
export interface TaskDef { id: string; label: string; kind: Kind; start: string; end: string; 
  /** Fréquence quand la tâche ne revient pas chaque année : simple texte, l'appli ne calcule rien avec. */
  freq?: string
  note?: string; src?: string
  /** Version du catalogue où la tâche est apparue (absent : 1). */
  v?: number }

/** Identifiants uniques + updatedAt + deletedAt : de quoi fusionner deux appareils plus tard. */
interface Synced { id: string; updatedAt: number; deletedAt?: number }
export interface Plant extends Synced { name: string; variety: string; place: string; catalogKey?: string; /** Version du catalogue déjà prise en compte (absent : 1). */ catalogV?: number; addedOn: string; tasks: TaskDef[] }
/** Disponibilité du jour `date` au jour `end` inclus. Sans `end` (premières versions) : un seul jour. */
export interface Slot extends Synced { date: string; end?: string }
export const slotEnd = (s: Slot) => s.end ?? s.date
/** id = identifiant de l'occurrence : plante + tâche + année de début de période. */
export interface Check extends Synced { status: 'done' | 'skipped'; on: string }

export const KINDS: Record<Kind, string> = {
  taille: 'Taille', engrais: 'Engrais', protection: 'Protection', plantation: 'Plantation', recolte: 'Récolte', rempotage: 'Rempotage', soin: 'Soin',
}
export const uid = () => crypto.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2)
export const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const dayNum = (s: string) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5
export const addDays = (s: string, n: number) => new Date((dayNum(s) + n) * 864e5).toISOString().slice(0, 10)
export const fmt = (s: string, o: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }) =>
  new Date(dayNum(s) * 864e5).toLocaleDateString('fr-FR', { timeZone: 'UTC', ...o }).replace(/(^|\s)1 (?=[a-zéû])/, '$11er ')
const dayOf = (s: string) => (s.slice(8) === '01' ? '1er' : String(+s.slice(8)))
/** « le 2 février », « du 2 au 6 février », « du 28 février au 3 mars » */
export const fmtRange = (a: string, b: string) =>
  a === b ? `le ${fmt(a)}` : `du ${a.slice(0, 7) === b.slice(0, 7) ? dayOf(a) : fmt(a)} au ${fmt(b)}`

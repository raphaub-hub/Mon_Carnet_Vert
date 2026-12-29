/** Dates : chaînes locales AAAA-MM-JJ. Périodes : MM-JJ, `end` < `start` = à cheval sur deux années. */
export type Kind = 'taille' | 'engrais' | 'protection' | 'plantation' | 'recolte' | 'rempotage' | 'soin'
export interface TaskDef { id: string; label: string; kind: Kind; start: string; end: string; minutes: number; 
  /** Fréquence quand la tâche ne revient pas chaque année : simple texte, l'appli ne calcule rien avec. */
  freq?: string
  note?: string; src?: string }

/** Identifiants uniques + updatedAt + deletedAt : de quoi fusionner deux appareils plus tard. */
interface Synced { id: string; updatedAt: number; deletedAt?: number }
export interface Plant extends Synced { name: string; variety: string; place: string; catalogKey?: string; addedOn: string; tasks: TaskDef[] }
export interface Slot extends Synced { date: string; minutes: number }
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
export const fmtMin = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`)

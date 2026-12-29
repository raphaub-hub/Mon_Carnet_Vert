import { CATALOG, repotTask } from './catalog'
import { addDays, uid, type Plant } from './model'
import type { Data } from './store'

/** Jardin d'exemple de la page d'essai. */
export function demoData(today: string): Data {
  const p = (key: string, variety: string, place: string, pot = false): Plant => {
    const c = CATALOG.find(c => c.key === key)!
    return { id: uid(), updatedAt: 0, name: c.name, variety, place, catalogKey: key, addedOn: addDays(today, -40), tasks: pot ? [...c.tasks, repotTask(key)] : c.tasks }
  }
  const s = (n: number, days: number) => ({ id: uid(), updatedAt: 0, date: addDays(today, n), end: addDays(today, n + days - 1) })
  return {
    plants: [p('rosier', 'Pierre de Ronsard', 'Façade'), p('hortensia', '', 'Entrée'), p('pommier', 'Reine des Reinettes', 'Verger'),
      p('lavande', '', 'Terrasse'), p('framboisier', '', 'Potager'), p('glycine', '', 'Pergola'), p('laurier-cerise', '', 'Haie du fond'), p('olivier', '', 'Terrasse, en pot', true), p('hosta', '', 'Sous le pommier'), p('bananier', '', 'Massif'), p('canna', '', 'Massif')],
    slots: [s(-10, 2), s(5, 2), s(35, 5), s(82, 3), s(110, 6)],
    checks: [],
  }
}

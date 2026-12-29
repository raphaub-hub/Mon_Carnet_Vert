import { CATALOG, repotTask } from './catalog'
import { addDays, uid, type Plant } from './model'
import type { Data } from './store'

/** Jardin d'exemple de la page d'essai. */
export function demoData(today: string): Data {
  const p = (key: string, variety: string, place: string, pot = false): Plant => {
    const c = CATALOG.find(c => c.key === key)!
    return { id: uid(), updatedAt: 0, name: c.name, variety, place, catalogKey: key, addedOn: addDays(today, -40), tasks: pot ? [...c.tasks, repotTask(key)] : c.tasks }
  }
  const s = (n: number, minutes: number) => ({ id: uid(), updatedAt: 0, date: addDays(today, n), minutes })
  return {
    plants: [p('rosier', 'Pierre de Ronsard', 'Façade'), p('hortensia', '', 'Entrée'), p('pommier', 'Reine des Reinettes', 'Verger'),
      p('lavande', '', 'Terrasse'), p('framboisier', '', 'Potager'), p('glycine', '', 'Pergola'), p('laurier-cerise', '', 'Haie du fond'), p('olivier', '', 'Terrasse, en pot', true), p('hosta', '', 'Sous le pommier')],
    slots: [s(-10, 120), s(5, 120), s(47, 90), s(82, 180), s(110, 120)],
    checks: [],
  }
}

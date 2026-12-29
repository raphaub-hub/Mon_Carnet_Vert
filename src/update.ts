declare const __BUILD__: string
/** Date de fabrication de cette version, affichée dans les réglages. */
export const BUILD: string = __BUILD__

/**
 * Une appli installée peut rester ouverte des jours en arrière-plan : sans rechargement, le navigateur
 * ne cherche pas de nouvelle version. On cherche donc à chaque retour au premier plan.
 */
export function watchUpdates() {
  const sw = navigator.serviceWorker
  if (!sw) return
  let ready = false
  // Jamais pendant une saisie : [data-busy] marque les écrans qui en contiennent une.
  const reload = () => { if (ready && !document.querySelector('[data-busy]')) location.reload() }
  if (sw.controller) sw.addEventListener('controllerchange', () => { ready = true; reload() }, { once: true })
  document.addEventListener('click', () => setTimeout(reload, 300))
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate() })
}
export const checkUpdate = async () => {
  try { await (await navigator.serviceWorker?.getRegistration())?.update(); return true } catch { return false }
}

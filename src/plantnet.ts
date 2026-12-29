export interface Candidate { score: number; latin: string; common: string }
export class IdentifyError extends Error {}
const KEY = 'plantnet-key'
export const getKey = () => { try { return localStorage.getItem(KEY) ?? '' } catch { return '' } }
export const setKey = (k: string) => { try { localStorage.setItem(KEY, k.trim()) } catch { /* mode privé */ } }

/** Réduit la photo (JPEG, 1600 px) : envoi plus rapide en 4G et formats de téléphone convertis. */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file)
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
  return new Promise((ok, ko) => c.toBlob(b => (b ? ok(b) : ko(new Error('image'))), 'image/jpeg', 0.88))
}

export async function identify(file: File): Promise<Candidate[]> {
  let blob: Blob
  try { blob = await shrink(file) } catch { throw new IdentifyError('Cette image ne peut pas être lue. Essayez une photo JPEG ou PNG.') }
  const body = new FormData()
  body.append('images', blob, 'photo.jpg')
  body.append('organs', 'auto')
  const q = new URLSearchParams({ 'api-key': getKey(), lang: 'fr', 'nb-results': '5' })
  let r: Response
  try { r = await fetch(`https://my-api.plantnet.org/v2/identify/all?${q}`, { method: 'POST', body }) }
  catch { throw new IdentifyError('Pl@ntNet est injoignable. Vérifiez le réseau, et que l’adresse de l’appli est autorisée dans votre compte Pl@ntNet.') }
  if (r.status === 404) throw new IdentifyError('Aucune plante reconnue. Essayez de plus près, sur une feuille ou une fleur.')
  if (r.status === 401 || r.status === 403) throw new IdentifyError('Pl@ntNet refuse la clé. Vérifiez-la dans les réglages, ainsi que l’adresse autorisée.')
  if (r.status === 429) throw new IdentifyError('Limite quotidienne de Pl@ntNet atteinte. Réessayez demain, ou ajoutez la plante par son nom.')
  if (!r.ok) throw new IdentifyError(`Pl@ntNet a répondu une erreur (${r.status}). Réessayez plus tard.`)
  const j = await r.json()
  return (j.results ?? []).slice(0, 5).map((x: any) => ({
    score: x.score, latin: x.species?.scientificNameWithoutAuthor ?? '', common: x.species?.commonNames?.[0] ?? '',
  }))
}

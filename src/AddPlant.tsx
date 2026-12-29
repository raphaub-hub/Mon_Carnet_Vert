import { useState } from 'react'
import { DEMO, KIND_LIST } from './App'
import { ALWAYS_POTTED, CATALOG, CATALOG_V, FACTS, matchCatalog, repotTask, SOURCES, type CatalogEntry } from './catalog'
import { fmt, KINDS, uid, type Kind, type Plant, type TaskDef } from './model'
import { getKey, identify, IdentifyError, type Candidate } from './plantnet'
import { searchCatalog } from './search'
import { put } from './store'

const md = (s: string) => fmt('2024-' + s)

export function AddPlant({ today, plants, start = '', close }: { today: string; start?: string; plants: Plant[]; close: () => void }) {
  const [q, setQ] = useState(start)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [cands, setCands] = useState<Candidate[] | null>(null)
  const [draft, setDraft] = useState<{ name: string; entry?: CatalogEntry; tasks: TaskDef[] } | null>(null)
  const [variety, setVariety] = useState('')
  const [place, setPlace] = useState('')
  const [all, setAll] = useState(false)
  const [photo, setPhoto] = useState(false)
  const choose = (name: string, entry?: CatalogEntry, fromPhoto = false) => { setPhoto(fromPhoto); setDraft({ name, entry, tasks: [...(entry?.tasks ?? []), ...(entry && ALWAYS_POTTED.includes(entry.key) ? [repotTask(entry.key)] : [])] }); scrollTo(0, 0) }

  if (draft) {
    const same = photo && draft.entry ? CATALOG.filter(c => c.key !== draft.entry!.key && c.latin.some(l => l.split(' ')[0] === draft.entry!.latin[0].split(' ')[0])) : []
    const kinds = [...new Set(draft.tasks.map(t => KINDS[t.kind].toLowerCase()))]
    return <>
      <header><button className="link" onClick={() => setDraft(null)}>Retour</button></header>
      <h1>{draft.name}</h1>
      {kinds.length > 0 && <p className="mute">Au programme : {kinds.join(', ')}</p>}
      {same.length > 0 && <p className="mute">Ou plutôt {same.map(c => <button key={c.key} className="link" onClick={() => choose(c.name, c, true)}>{c.name}</button>)}</p>}
      <Facts catalogKey={draft.entry?.key} />
      <PotBox tasks={draft.tasks} catalogKey={draft.entry?.key} onChange={tasks => setDraft({ ...draft, tasks })} />
      {!draft.tasks.length && <p className="warn">Plante hors catalogue : ajoutez au moins une tâche ci-dessous.</p>}
      <button className="main wide" onClick={() => {
        put('plants', { id: uid(), updatedAt: 0, name: draft.name, variety: variety.trim(), place: place.trim(), catalogKey: draft.entry?.key, catalogV: CATALOG_V, addedOn: today, tasks: draft.tasks })
        close()
      }}>Ajouter à mon jardin</button>
      <details><summary>Variété, emplacement</summary><div className="fields">
        <label>Variété<input id="a-var" value={variety} onChange={e => setVariety(e.target.value)} /></label>
        <label>Emplacement<input id="a-place" value={place} onChange={e => setPlace(e.target.value)} /></label>
      </div></details>
      <details open={!draft.entry}><summary>Détail de l’entretien</summary>
        <TaskEditor tasks={draft.tasks} onChange={tasks => setDraft({ ...draft, tasks })} /></details>
    </>
  }
  const n = q.trim()
  const found = n ? searchCatalog(n) : all ? [...CATALOG].sort((a, b) => a.name.localeCompare(b.name, 'fr')).map(entry => ({ entry, name: entry.name })) : []
  const onPhoto = async (f?: File) => {
    if (!f) return
    setErr(''); setCands(null); setBusy(true)
    try { setCands(await identify(f)) } catch (e) { setErr(e instanceof IdentifyError ? e.message : 'La recherche a échoué. Réessayez.') }
    setBusy(false)
  }
  const noPhoto = DEMO ? 'Cette page d’essai ne peut pas joindre Pl@ntNet. La photo fonctionne dans l’appli installée.' : !getKey() ? 'Ajoutez d’abord votre clé Pl@ntNet gratuite dans Mon jardin, Réglages.' : ''
  return <>
    <header><button className="link" onClick={close}>Retour</button></header>
    <h1>Ajouter une plante</h1>
    <input id="plant-search" type="search" placeholder="Nom de la plante" aria-label="Nom de la plante" value={q} onChange={e => { setQ(e.target.value); setCands(null); setErr('') }} />
    {!n && (noPhoto ? <button className="second photo" onClick={() => setErr(noPhoto)}>Chercher avec une photo</button>
      : <label className="second photo">{busy ? 'Recherche en cours…' : 'Chercher avec une photo'}<input id="photo" type="file" accept="image/*" disabled={busy} onChange={e => { onPhoto(e.target.files?.[0]); e.target.value = '' }} /></label>)}
    {err && <p className="warn" role="alert">{err}</p>}
    {cands ? <><h2>Est-ce l’une de ces plantes ?</h2><ul className="cards">{cands.map(c => {
      const entry = matchCatalog(c.latin)
      return <li key={c.latin}><button onClick={() => choose(entry?.name ?? (c.common || c.latin), entry, true)}>
        <b>{c.common || c.latin}</b><span>{c.latin}, {Math.round(c.score * 100)} %{!entry && ', hors catalogue'}</span></button></li>
    })}</ul></> : <ul className="cards">
      {found.map(({ entry, name }) => <li key={entry.key}><button onClick={() => choose(name, entry)}><b>{name}</b>{plants.some(p => p.catalogKey === entry.key) && <span>déjà dans mon jardin</span>}</button></li>)}
      {n && <li key="libre"><button onClick={() => choose(q.trim())}><b>Ajouter « {q.trim()} »</b><span>hors catalogue</span></button></li>}
    </ul>}
    {!n && !cands && !all && <button className="link" onClick={() => setAll(true)}>Parcourir le catalogue</button>}
  </>
}

const BLANK: TaskDef = { id: '', label: '', kind: 'soin', start: '03-01', end: '03-31' }
export function TaskEditor({ tasks, onChange }: { tasks: TaskDef[]; onChange: (t: TaskDef[]) => void }) {
  const [edit, setEdit] = useState<TaskDef | null>(null)
  const save = () => {
    if (!edit?.label.trim()) return
    const t = { ...edit, id: edit.id || uid(), label: edit.label.trim() }
    onChange(edit.id ? tasks.map(x => (x.id === t.id ? t : x)) : [...tasks, t])
    setEdit(null)
  }
  const form = edit && <div className="edit">
    <label>Tâche<input id="t-label" value={edit.label} onChange={e => setEdit({ ...edit, label: e.target.value })} /></label>
    <label>Type<select id="t-kind" value={edit.kind} onChange={e => setEdit({ ...edit, kind: e.target.value as Kind })}>{KIND_LIST.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
    <Day id="t-start" label="Du" value={edit.start} onChange={start => setEdit({ ...edit, start, src: undefined })} />
    <Day id="t-end" label="Au" value={edit.end} onChange={end => setEdit({ ...edit, end, src: undefined })} />
    <label>Fréquence, si ce n’est pas chaque année<input id="t-freq" value={edit.freq ?? ''} placeholder="Tous les 3 ans" onChange={e => setEdit({ ...edit, freq: e.target.value || undefined })} /></label>
    <div className="btns"><button className="main" disabled={!edit.label.trim()} onClick={save}>Valider</button>
      <button className="link" onClick={() => setEdit(null)}>Annuler</button>
      {edit.id && <button className="link danger-link" onClick={() => { onChange(tasks.filter(t => t.id !== edit.id)); setEdit(null) }}>Supprimer la tâche</button>}</div>
  </div>
  return <><ul className="tasks">{tasks.map(t => <li key={t.id}>{edit?.id === t.id ? form : <button onClick={() => setEdit(t)}>
    <b><i className={'dot ' + t.kind} />{t.label}</b><span>du {md(t.start)} au {md(t.end)}</span>
    {t.freq && <span className="freq">{t.freq}</span>}
    <small>{t.src ? 'Source : ' + SOURCES[t.src]?.name : 'Période personnalisée'}</small></button>}</li>)}</ul>
    {edit && !edit.id ? form : <button className="link" onClick={() => setEdit(BLANK)}>Ajouter une tâche</button>}</>
}
function Day({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  const [m, d] = [value.slice(0, 2), value.slice(3)]
  const max = new Date(2024, +m, 0).getDate()
  const p = (n: number) => String(n).padStart(2, '0')
  return <label>{label}<span className="day"><select id={id + '-d'} aria-label={label + ', jour'} value={d} onChange={e => onChange(`${m}-${e.target.value}`)}>
    {Array.from({ length: max }, (_, i) => <option key={i} value={p(i + 1)}>{i + 1}</option>)}</select>
    <select id={id + '-m'} aria-label={label + ', mois'} value={m} onChange={e => onChange(`${e.target.value}-${p(Math.min(+d, new Date(2024, +e.target.value, 0).getDate()))}`)}>
      {Array.from({ length: 12 }, (_, i) => <option key={i} value={p(i + 1)}>{fmt(`2024-${p(i + 1)}-01`, { month: 'long' })}</option>)}</select></span></label>
}

export function PotBox({ tasks, catalogKey, onChange }: { tasks: TaskDef[]; catalogKey?: string; onChange: (t: TaskDef[]) => void }) {
  const on = tasks.some(t => t.id === 'rempoter')
  return <label className="pot"><input id="in-pot" type="checkbox" checked={on} onChange={() => onChange(on ? tasks.filter(t => t.id !== 'rempoter') : [...tasks, repotTask(catalogKey)])} />Cultivée en pot</label>
}

export function Facts({ catalogKey }: { catalogKey?: string }) {
  const f = catalogKey && FACTS[catalogKey]
  return f ? <dl className="facts">{f.cold && <><dt>Froid</dt><dd>{f.cold}</dd></>}{f.toxic && <><dt>Toxicité</dt><dd>{f.toxic}</dd></>}<dd className="src">Source : {f.src ?? 'Wikipédia'}</dd></dl> : null
}

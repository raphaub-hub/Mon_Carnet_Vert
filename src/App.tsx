import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { addDays, dayNum, fmt, fmtRange, iso, KINDS, slotEnd, uid, type Kind, type Plant, type Slot, type TaskDef } from './model'
import { MAX_GAP, openOccurrences, plan, type Occurrence, type Planned } from './planner'
import { exportJson, parseBackup, put, remove, replaceAll, useData, useStoreError } from './store'
import { AddPlant, Facts, PotBox, TaskEditor } from './AddPlant'
import { CATALOG_V } from './catalog'
import { refresh } from './refresh'
import { RangeCalendar } from './RangeCalendar'
import { getKey, setKey } from './plantnet'
import { searchCatalog } from './search'
import { BUILD, checkUpdate } from './update'

export const DEMO = import.meta.env.MODE === 'demo'
type Tab = 'entretien' | 'dispos' | 'jardin'
const TABS: [Tab, string, string][] = [
  ['entretien', 'Entretien idéal', 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5'],
  ['dispos', 'Mes dispos', 'M4 12l5 5L20 6'],
  ['jardin', 'Mon jardin', 'M12 21v-9M12 12c0-5-3-7-8-7 0 5 3 7 8 7zM12 15c0-4 3-6 8-6 0 4-3 6-8 6z'],
]
export const title = (p: Plant) => (p.variety ? `${p.name} « ${p.variety} »` : p.name)
const period = (o: { start: string; end: string }) => `du ${fmt(o.start)} au ${fmt(o.end)}`
const useToday = () => {
  const [t, set] = useState(() => iso(new Date()))
  useEffect(() => {
    const f = () => set(iso(new Date()))
    const i = setInterval(f, 60e3)
    document.addEventListener('visibilitychange', f)
    return () => { clearInterval(i); document.removeEventListener('visibilitychange', f) }
  }, [])
  return t
}

export function App() {
  const [tab, setTab] = useState<Tab>('entretien')
  const [undo, setUndo] = useState<{ id: string; text: string } | null>(null)
  const today = useToday()
  const data = useData()
  const err = useStoreError()
  const plants = data.plants.filter(p => !p.deletedAt).sort((a, b) => a.name.localeCompare(b.name, 'fr'))

  useEffect(() => { if (undo) { const t = setTimeout(() => setUndo(null), 6000); return () => clearTimeout(t) } }, [undo])
  const close = (o: Occurrence, status: 'done' | 'skipped') => {
    put('checks', { id: o.id, status, on: today, updatedAt: 0 })
    setUndo({ id: o.id, text: `${o.task.label}, ${o.plant.name} : ${status === 'done' ? 'fait' : 'ignoré cette fois'}` })
  }
  const reopen = (id: string) => {
    const c = data.checks.find(c => c.id === id)
    if (c) remove('checks', c)
    setUndo(null)
  }
  const go = (t: Tab) => { setTab(t); scrollTo(0, 0) }
  return <>
    {DEMO && <p className="demo">Page d’essai avec un jardin d’exemple. Vos essais restent dans ce navigateur.</p>}
    {err && <p className="demo" role="alert">{err}</p>}
    <main>
      {tab === 'entretien' && <Ideal {...{ plants, today, close }} toGarden={() => go('jardin')} />}
      {tab === 'dispos' && <Constrained {...{ plants, today, close, reopen }} toGarden={() => go('jardin')} />}
      {tab === 'jardin' && <Garden {...{ plants, today }} />}
    </main>
    {undo && <div className="toast" role="status"><span>{undo.text}</span><button onClick={() => reopen(undo.id)}>Annuler</button></div>}
    <nav>{TABS.map(([id, label, d]) =>
      <button key={id} aria-current={tab === id ? 'page' : undefined} onClick={() => go(id)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{label}
      </button>)}</nav>
  </>
}

type Close = (o: Occurrence, s: 'done' | 'skipped') => void
function Row({ o, close, children }: { o: Occurrence; close: Close; children?: ReactNode }) {
  const [open, setOpen] = useState(false)
  return <li className="row">
    <button className="check" aria-label={`Marquer comme fait : ${o.task.label}, ${title(o.plant)}`} onClick={() => close(o, 'done')} />
    <button className="body" aria-expanded={open} onClick={() => setOpen(!open)}>
      <b>{title(o.plant)}</b>
      <span><i className={'dot ' + o.task.kind} />{o.task.label}{o.plant.place && `, ${o.plant.place}`}</span>
      {o.task.freq && <em className="freq">{o.task.freq}</em>}
      {children}
    </button>
    {o.task.freq && <button className="link skip" onClick={() => close(o, 'skipped')}>Pas cette année</button>}
    {open && <div className="more">
      <p>Bonne période : {period(o)}.{o.task.note && ' ' + o.task.note}</p>
      {!o.task.freq && <button className="link" onClick={() => close(o, 'skipped')}>Ignorer pour cette fois</button>}
    </div>}
  </li>
}
const Empty = ({ toGarden }: { toGarden: () => void }) => <div className="empty">
  <p>Ajoutez vos plantes pour obtenir leur calendrier d’entretien.</p>
  <button className="main" onClick={toGarden}>Ajouter une plante</button>
</div>

function Ideal({ plants, today, close, toGarden }: { plants: Plant[]; today: string; close: Close; toGarden: () => void }) {
  const { checks } = useData()
  const [view, setView] = useState<'liste' | 'annee'>('annee')
  const occs = useMemo(() => openOccurrences(plants, checks, today, addDays(today, 334)), [plants, checks, today])
  const late = occs.filter(o => o.end < today)
  const now = occs.filter(o => o.start <= today && o.end >= today)
  const months = new Map<string, Occurrence[]>()
  for (const o of occs.filter(o => o.start > today).sort((a, b) => a.start.localeCompare(b.start)))
    months.set(o.start.slice(0, 7), [...(months.get(o.start.slice(0, 7)) ?? []), o])
  return <>
    <header><h1>Entretien idéal</h1>
      {plants.length > 0 && <div className="seg">
        <button aria-pressed={view === 'annee'} onClick={() => setView('annee')}>Année</button>
        <button aria-pressed={view === 'liste'} onClick={() => setView('liste')}>Liste</button>
      </div>}
    </header>
    {!plants.length ? <Empty toGarden={toGarden} /> : view === 'annee' ? <Year occs={occs} today={today} /> : <>
      {late.length > 0 && <section><h2 className="warn">Période dépassée</h2><ul>{late.map(o => <Row key={o.id} o={o} close={close}><em>finissait le {fmt(o.end)}</em></Row>)}</ul></section>}
      <section><h2>En ce moment</h2>{now.length ? <ul>{now.map(o => <Row key={o.id} o={o} close={close}><em>jusqu’au {fmt(o.end)}</em></Row>)}</ul> : <p className="mute">Rien à faire aujourd’hui.</p>}</section>
      {[...months].map(([m, l]) => <section key={m}><h2>{fmt(m + '-01', { month: 'long', year: 'numeric' })}</h2>
        <ul>{l.map(o => <Row key={o.id} o={o} close={close}><em>{period(o)}</em></Row>)}</ul></section>)}
    </>}
  </>
}

function Year({ occs, today }: { occs: Occurrence[]; today: string }) {
  const first = today.slice(0, 8) + '01'
  const months = Array.from({ length: 12 }, (_, i) => {
    const m = +first.slice(5, 7) - 1 + i
    return `${+first.slice(0, 4) + Math.floor(m / 12)}-${String((m % 12) + 1).padStart(2, '0')}-01`
  })
  const x0 = dayNum(first), span = dayNum(addDays(months[11], 31)) - x0
  const pos = (d: string, plus = 0) => Math.min(100, Math.max(0, ((dayNum(d) + plus - x0) / span) * 100))
  const groups = new Map<string, Occurrence[]>()
  for (const o of occs) if (o.end >= first) groups.set(o.plant.id, [...(groups.get(o.plant.id) ?? []), o])
  const kinds = [...new Set(occs.map(o => o.task.kind))]
  return <div className="year">
    <div className="months">{months.map(m => <span key={m}>{fmt(m, { month: 'narrow' })}</span>)}</div>
    <div className="lanes">
      <div className="today" style={{ left: pos(today) + '%' }} />
      {[...groups.values()].map(l => <div className="plant" key={l[0].plant.id}>
        <h2>{title(l[0].plant)}</h2>
        {[...l].sort((a, b) => a.start.localeCompare(b.start)).map(o => {
          const a = pos(o.start), b = pos(o.end, 1)
          return <div className="lane" key={o.id} title={`${o.task.label}, ${period(o)}`}>
            <i className={o.task.kind} style={{ left: a + '%', width: b - a + '%' }} />
            <span style={b > 55 ? { right: 101 - a + '%' } : { left: b + 1 + '%' }}>{o.task.label}</span>
          </div>
        })}
      </div>)}
    </div>
    <p className="kinds">{kinds.map(k => <span key={k}><i className={'dot ' + k} />{KINDS[k]}</span>)}</p>
  </div>
}

function why(o: Planned, s: Slot): string {
  if (o.fit === 'late') return `Période dépassée depuis le ${fmt(o.end)}`
  if (o.fit === 'early') return `${o.gap} j avant la période idéale`
  if (o.fit === 'after') return `${o.gap} j après la période idéale`
  if (o.start > s.date) return `Bonne période à partir du ${fmt(o.start)}`
  return `Bonne période jusqu’au ${fmt(o.end)}`
}

function Constrained({ plants, today, close, reopen, toGarden }: { plants: Plant[]; today: string; close: Close; reopen: (id: string) => void; toGarden: () => void }) {
  const { slots, checks } = useData()
  const live = slots.filter(s => !s.deletedAt && slotEnd(s) >= today)
  const [open, setOpen] = useState(!live.length)
  const [busy, setBusy] = useState(false)
  const [editing, setEditing] = useState<Slot | null>(null)
  const p = useMemo(() => plan(plants, slots, checks, today), [plants, slots, checks, today])
  const year = useMemo(() => openOccurrences(plants, checks, today, addDays(today, 365)), [plants, checks, today])
  const show = (slot: Slot | null) => { setEditing(slot); setBusy(!!slot); setOpen(true); scrollTo(0, 0) }
  const reset = () => { setEditing(null); setBusy(false); setOpen(false) }
  const add = (date: string, end: string) => {
    // Deux plages qui se chevauchent n'en font plus qu'une.
    const over = live.filter(s => s.id !== editing?.id && s.date <= end && slotEnd(s) >= date)
    over.forEach(s => remove('slots', s))
    const all = [date, end, ...over.flatMap(s => [s.date, slotEnd(s)])].sort()
    put('slots', { id: editing?.id ?? uid(), date: all[0], end: all.at(-1)!, updatedAt: 0 })
    reset()
  }
  const next = (pl: Plant): [string, string] => {
    if (!pl.tasks.length) return ['Aucune tâche définie', 'warn']
    if (p.unplaced.some(o => o.plant.id === pl.id)) return ['À caser, voir plus haut', 'warn']
    const s = p.slots.find(s => s.items.some(i => i.plant.id === pl.id))
    if (s) return [`Prévu ${fmtRange(s.slot.date, slotEnd(s.slot))}`, 'good']
    const o = year.filter(o => o.plant.id === pl.id).sort((a, b) => a.start.localeCompare(b.start))[0]
    return [o ? `Rien avant le ${fmt(o.start)}` : 'Tout est fait pour l’année', '']
  }
  const recent = checks.filter(c => !c.deletedAt).sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 8).flatMap(c => {
    const [pid, tid] = c.id.split(':')
    const pl = plants.find(x => x.id === pid), t = pl?.tasks.find(x => x.id === tid)
    return pl && t ? [{ c, pl, t }] : []
  })
  return <>
    <header><h1>Mes dispos</h1></header>
    {!plants.length ? <Empty toGarden={toGarden} /> : <>
      <div className="slotform" data-busy={busy ? '' : undefined}>
        {open ? <RangeCalendar key={editing?.id ?? 'new'} today={today} initial={editing ?? undefined} taken={live.filter(s => s.id !== editing?.id)}
          submit={add} onCancel={live.length ? reset : undefined} onSelect={setBusy} />
          : <button className="main" onClick={() => show(null)}>Ajouter une disponibilité</button>}
      </div>
      {p.slots.map(({ slot, items }) => <section className="slot" key={slot.id}>
        <div className="slothead"><h2>{fmtRange(slot.date, slotEnd(slot))}</h2>
          <button className="link" aria-label={`Modifier la disponibilité ${fmtRange(slot.date, slotEnd(slot))}`} onClick={() => show(slot)}>Modifier</button>
          <button className="link" aria-label={`Supprimer la disponibilité ${fmtRange(slot.date, slotEnd(slot))}`} onClick={() => { remove('slots', slot); if (editing?.id === slot.id) reset() }}>Supprimer</button></div>
        {items.length ? <ul>{items.map(o => <Row key={o.id} o={o} close={close}>
          <em className={o.fit === 'ok' ? '' : 'warn'}>{why(o, slot)}</em>
          {o.missedOn && <em className="carry">Reporté, pas coché {fmtRange(o.missedOn.date, slotEnd(o.missedOn))}</em>}
        </Row>)}</ul> : <p className="mute">Rien à faire à ces dates.</p>}
      </section>)}
      {!p.slots.length && <p className="mute">Ajoutez vos jours libres ci-dessus : les tâches s’y placeront toutes seules.</p>}
      {p.unplaced.length > 0 && <section><h2 className="warn">À caser</h2>
        <p className="mute">Aucune de vos disponibilités n’est à moins de {MAX_GAP} jours de leur période. Ajoutez-en une.</p>
        <ul>{p.unplaced.map(o => <Row key={o.id} o={o} close={close}>
          <em className="warn">{o.late ? `Période dépassée depuis le ${fmt(o.end)}` : `Idéal ${period(o)}`}</em>
        </Row>)}</ul></section>}
      <section><h2>Le point sur chaque plante</h2>
        <ul className="plain">{plants.map(pl => { const [t, c] = next(pl); return <li key={pl.id}><b>{title(pl)}</b><span className={c}>{t}</span></li> })}</ul></section>
      {recent.length > 0 && <section><h2>Derniers cochés</h2>
        <ul className="plain">{recent.map(({ c, pl, t }) => <li key={c.id}><b>{title(pl)}</b><span>{t.label}, {c.status === 'done' ? 'fait' : 'ignoré'} le {fmt(c.on)}</span>
          <button className="link" onClick={() => reopen(c.id)}>Remettre à faire</button></li>)}</ul></section>}
    </>}
  </>
}

function Garden({ plants, today }: { plants: Plant[]; today: string }) {
  const [q, setQ] = useState('')
  /** Texte de départ de l'ajout ; null : écran fermé. */
  const [adding, setAdding] = useState<string | null>(null)
  const [open, setOpen] = useState<string | null>(null)
  const [settings, setSettings] = useState(false)
  if (adding !== null) return <div data-busy=""><AddPlant today={today} plants={plants} start={adding} close={() => { setAdding(null); setQ('') }} /></div>
  if (settings) return <Settings close={() => setSettings(false)} />
  const cur = plants.find(p => p.id === open)
  if (cur) return <div data-busy=""><PlantPage plant={cur} close={() => setOpen(null)} /></div>
  const l = plants.filter(p => `${title(p)} ${p.place}`.toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.name.localeCompare(b.name, 'fr'))
  return <>
    <header><h1>Mon jardin</h1><button className="link" onClick={() => setSettings(true)}>Réglages</button></header>
    <button className="main wide" onClick={() => setAdding('')}>Ajouter une plante</button>
    <CatalogNews plants={plants} />
    {plants.length > 5 && <input id="garden-search" type="search" placeholder="Chercher dans mon jardin" aria-label="Chercher dans mon jardin" value={q} onChange={e => setQ(e.target.value)} />}
    <ul className="cards">{l.map(p => <li key={p.id}><button onClick={() => { setOpen(p.id); scrollTo(0, 0) }}>
      <b>{title(p)}</b><span className={p.tasks.length ? '' : 'warn'}>{[p.place, p.tasks.length ? `${p.tasks.length} tâche${p.tasks.length > 1 ? 's' : ''} par an` : !p.catalogKey && searchCatalog(p.name).length ? 'entretien disponible au catalogue' : 'aucune tâche définie'].filter(Boolean).join(', ')}</span>
    </button></li>)}</ul>
    {plants.length > 0 && !l.length && <div className="confirm"><p>« {q.trim()} » n’est pas encore dans votre jardin.</p>
      <button className="main" onClick={() => { setAdding(q.trim()); scrollTo(0, 0) }}>L’ajouter</button></div>}
    {!plants.length && <p className="mute">Votre jardin est vide pour l’instant.</p>}
  </>
}

/** Le catalogue a changé depuis l'ajout de certaines plantes : une seule question pour tout le jardin. */
function CatalogNews({ plants }: { plants: Plant[] }) {
  const news = plants.map(refresh).filter(r => r && r.added.length + r.moved.length > 0) as NonNullable<ReturnType<typeof refresh>>[]
  if (!news.length) return null
  const n = news.reduce((s, r) => s + r.added.length + r.moved.length, 0)
  const md = (t: TaskDef) => `${t.label.toLowerCase()}, ${fmtRange('2024-' + t.start, '2024-' + t.end)}`
  return <div className="confirm" id="catalog-news"><p>Le catalogue a été vérifié : {n > 1 ? `${n} soins ajoutés ou corrigés` : 'un soin ajouté ou corrigé'} pour {news.length > 1 ? `${news.length} de vos plantes` : title(news[0].plant)}. Ce que vous avez modifié reste tel quel.</p>
    <details><summary>Voir lesquels</summary><ul>{news.map(r => <li key={r.plant.id}><b>{title(r.plant)}</b> {[...r.added.map(t => `Nouveau : ${md(t)}`), ...r.moved.map(t => `Période corrigée : ${md(t)}`)].join('. ')}.</li>)}</ul></details>
    <button className="main" onClick={() => news.forEach(r => put('plants', r.next))}>Mettre à jour</button>
    <button className="link" onClick={() => news.forEach(r => put('plants', { ...r.plant, catalogV: CATALOG_V }))}>Garder comme avant</button></div>
}

function PlantPage({ plant, close }: { plant: Plant; close: () => void }) {
  const [sure, setSure] = useState(false)
  const set = (c: Partial<Plant>) => put('plants', { ...plant, ...c })
  const setTasks = (tasks: TaskDef[]) => set({ tasks })
  // Plante saisie à la main, connue du catalogue depuis : on propose son entretien sans toucher au reste.
  const offers = plant.catalogKey ? [] : searchCatalog(plant.name).slice(0, 3)
  return <>
    <header><button className="link" onClick={close}>Retour</button></header>
    <h1>{title(plant)}</h1>
    <div className="fields">
      <label>Nom<input id="p-name" defaultValue={plant.name} onBlur={e => e.target.value.trim() && set({ name: e.target.value.trim() })} /></label>
      <label>Variété<input id="p-var" defaultValue={plant.variety} onBlur={e => set({ variety: e.target.value.trim() })} /></label>
      <label>Emplacement<input id="p-place" defaultValue={plant.place} onBlur={e => set({ place: e.target.value.trim() })} /></label>
    </div>
    <Facts catalogKey={plant.catalogKey} />
    <h2>Entretien</h2>
    {offers.length > 0 && <div className="confirm"><p>Le catalogue connaît cette plante. Ajouter son entretien ? Ce que vous avez saisi est conservé.</p>
      {offers.map(({ entry, name }) => <button key={entry.key} className="main" onClick={() => set({ catalogKey: entry.key, catalogV: CATALOG_V, tasks: [...plant.tasks, ...entry.tasks.filter(t => !plant.tasks.some(x => x.id === t.id))] })}>{name}</button>)}</div>}
    <PotBox tasks={plant.tasks} catalogKey={plant.catalogKey} onChange={setTasks} />
    <TaskEditor tasks={plant.tasks} onChange={setTasks} />
    {sure ? <div className="confirm"><p>Retirer cette plante et ses tâches ?</p><button className="danger" onClick={() => { remove('plants', plant); close() }}>Retirer</button><button className="link" onClick={() => setSure(false)}>Garder</button></div>
      : <button className="link danger-link" onClick={() => setSure(true)}>Retirer du jardin</button>}
  </>
}

function Settings({ close }: { close: () => void }) {
  const [key, k] = useState(getKey)
  const [msg, setMsg] = useState('')
  const [pending, setPending] = useState<ReturnType<typeof parseBackup> | null>(null)
  const save = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([exportJson()], { type: 'application/json' }))
    a.download = `mon-carnet-vert-${iso(new Date())}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1e4)
  }
  return <>
    <header><button className="link" onClick={close}>Retour</button></header>
    <h1>Réglages</h1>
    <h2>Recherche par photo</h2>
    <p>Créez un compte gratuit sur <a href="https://my.plantnet.org" target="_blank" rel="noreferrer">my.plantnet.org</a>, cochez « expose my API key », ajoutez <b>{location.origin}</b> aux « Authorized domains », puis collez votre clé ici.</p>
    <div className="fields"><label>Clé Pl@ntNet<input id="pn-key" type="password" autoComplete="off" value={key} onChange={e => { k(e.target.value); setKey(e.target.value) }} /></label></div>
    <h2>Sauvegarde</h2>
    <p>Votre jardin n’existe que sur ce téléphone. Gardez une copie de temps en temps.</p>
    <div className="btns">
      {DEMO ? <button className="main" onClick={() => navigator.clipboard.writeText(exportJson()).then(() => setMsg('Sauvegarde copiée.'), () => setMsg('Copie refusée par le navigateur.'))}>Copier la sauvegarde</button>
        : <button className="main" onClick={save}>Enregistrer une copie</button>}
      <label className="second">Restaurer une copie<input id="restore" type="file" accept="application/json,.json" onChange={async e => {
        const f = e.target.files?.[0]; e.target.value = ''
        if (f) try { setPending(parseBackup(await f.text())); setMsg('') } catch { setMsg('Ce fichier n’est pas une sauvegarde de Mon carnet vert.') }
      }} /></label>
    </div>
    {pending && <div className="confirm"><p>Remplacer le jardin actuel par cette copie ({pending.plants.filter(p => !p.deletedAt).length} plantes) ?</p>
      <button className="danger" onClick={() => { replaceAll(pending); setPending(null); setMsg('Copie restaurée.') }}>Remplacer</button><button className="link" onClick={() => setPending(null)}>Annuler</button></div>}
    {msg && <p role="status">{msg}</p>}
    <h2>Version</h2>
    <p>{BUILD}</p>
    {!DEMO && <button className="second" onClick={async () => { setMsg('Recherche en cours…'); setMsg(await checkUpdate() ? 'Recherche faite. S’il y a une nouvelle version, l’appli se recharge dans quelques secondes.' : 'Recherche impossible. Vérifiez le réseau.') }}>Chercher une mise à jour</button>}
  </>
}
export const KIND_LIST = Object.entries(KINDS) as [Kind, string][]

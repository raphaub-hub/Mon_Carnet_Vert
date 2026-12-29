import '@fontsource-variable/figtree'
import './app.css'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { demoData } from './demo'
import { iso } from './model'
import { load } from './store'
import { watchUpdates } from './update'

load(import.meta.env.MODE === 'demo' ? () => demoData(iso(new Date())) : undefined)
  .then(() => createRoot(document.getElementById('root')!).render(<App />))

if (import.meta.env.PROD && import.meta.env.MODE !== 'demo') watchUpdates()

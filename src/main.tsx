import '@fontsource-variable/figtree'
import './app.css'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { demoData } from './demo'
import { iso } from './model'
import { load } from './store'

load(import.meta.env.MODE === 'demo' ? () => demoData(iso(new Date())) : undefined)
  .then(() => createRoot(document.getElementById('root')!).render(<App />))

// Une nouvelle version s'affiche dès l'ouverture : la page se recharge quand elle est prête.
if (import.meta.env.PROD && import.meta.env.MODE !== 'demo' && navigator.serviceWorker?.controller)
  navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true })

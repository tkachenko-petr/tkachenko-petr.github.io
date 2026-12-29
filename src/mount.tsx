import { StrictMode, type ReactElement } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import './index.css'

export function mount(page: ReactElement) {
  const root = document.getElementById('root')!
  const app = <StrictMode>{page}</StrictMode>
  if (import.meta.env.DEV) createRoot(root).render(app)
  else hydrateRoot(root, app)
}

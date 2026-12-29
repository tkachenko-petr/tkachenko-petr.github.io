import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '../index.css'
import CleaningServicePage from '../pages/CleaningServicePage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CleaningServicePage />
  </StrictMode>,
)

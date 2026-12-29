import { renderToString } from 'react-dom/server'
import App from './App'
import CleaningServicePage from './pages/CleaningServicePage'

export function render(file: string) {
  switch (file) {
    case 'index.html': return renderToString(<App />)
    case 'projects/cleaning-service/index.html': return renderToString(<CleaningServicePage />)
    default: throw new Error(`Unknown page: ${file}`)
  }
}

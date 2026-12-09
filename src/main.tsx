import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/App'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'

try {
  const savedTheme = localStorage.getItem(LOCAL_STORAGE_KEYS.THEME)
  document.documentElement.dataset.theme = savedTheme === JSON.stringify('dark') ? 'dark' : 'light'
} catch {
  document.documentElement.dataset.theme = 'light'
}


const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found. Make sure <div id="root"> exists in index.html')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

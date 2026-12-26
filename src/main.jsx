import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/albert-sans/wght.css'
import './styles.css'
import App from './App.jsx'
import { site } from './site.js'

document.title = `${site.brand} | Fitted Interiors, Birmingham`

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

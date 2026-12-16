import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import './index.css'
import App from './App.jsx'
import { preloadPath } from './content'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Pre-built pages already contain the article, so load it before React takes over.
preloadPath(window.location.pathname)
  .catch(() => {})
  .then(() => {
    if (root.firstElementChild) hydrateRoot(root, app)
    else createRoot(root).render(app)

    // Kept outside the app tree so pre-built HTML and the first render match.
    createRoot(document.body.appendChild(document.createElement('div'))).render(
      <>
        <Analytics />
        <SpeedInsights />
      </>
    )
  })

import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { preloadPath } from './content'

export { allPaths, getPageMeta } from './seo'
export { getStructuredData } from './structuredData'
export { SITE_URL } from './site'
export { blogs } from './blogs'

export async function render(path) {
  await preloadPath(path)
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>
  )
}

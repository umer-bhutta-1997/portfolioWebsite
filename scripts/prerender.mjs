// Runs after `vite build`: writes a real HTML file for every page, plus 404.html, sitemap.xml and robots.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(rootDir, 'dist')
const serverDir = join(rootDir, 'dist-ssr')

const siteUrl = 'https://www.mumerbhutta.com'

const { render, allPaths, getPageMeta } = await import(pathToFileURL(join(serverDir, 'entry-server.js')))
const template = await readFile(join(dist, 'index.html'), 'utf8')

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const absolute = (url) => (url.startsWith('http') ? url : siteUrl + url)

function headTags(path, meta) {
  const tags = [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
  ]
  if (meta.noindex) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ')

  const property = (name, value) => tags.push(`<meta property="${name}" content="${escape(value)}" />`)
  property('og:type', meta.type)
  property('og:site_name', 'Umer Bhutta')
  property('og:title', meta.title)
  property('og:description', meta.description)
  if (meta.date) property('article:published_time', meta.date)
  tags.push(`<meta name="twitter:card" content="${meta.largeImage ? 'summary_large_image' : 'summary'}" />`)
  property('og:url', siteUrl + path)
  if (meta.image) property('og:image', absolute(meta.image))
  tags.push(`<link rel="canonical" href="${siteUrl + path}" />`)
  return tags.join('\n    ')
}

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`)
  return html.replace(pattern, () => value)
}

async function writePage(path, file) {
  let html = replaceOnce(template, /<meta name="description"[^>]*>\s*/, '')
  html = replaceOnce(html, /<title>.*?<\/title>/s, headTags(path, getPageMeta(path)))
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${await render(path)}</div>`)
  const target = join(dist, file)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, html)
}

for (const path of allPaths) {
  await writePage(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
}
await writePage('/404', '404.html')

const urls = allPaths
  .map((path) => ({ path, meta: getPageMeta(path) }))
  .filter(({ meta }) => !meta.unlisted)
  .map(({ path, meta }) =>
    `  <url><loc>${siteUrl + path}</loc>${meta.date ? `<lastmod>${meta.date}</lastmod>` : ''}</url>`)
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
)
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
await rm(serverDir, { recursive: true, force: true })
console.log(`prerender: wrote ${allPaths.length} pages and 404.html`)

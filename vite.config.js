import { readdirSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { liveBuild, HIDDEN_PAGES } from './live-build.js'

const root = dirname(fileURLToPath(import.meta.url))
const skip = new Set(['node_modules', 'dist', 'public', ...HIDDEN_PAGES])
// every .html file in this folder and its subfolders (for example guides/) is a page
function pages(dir, out = {}) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (skip.has(f) || f.startsWith('.')) continue
    if (statSync(p).isDirectory()) pages(p, out)
    else if (f.endsWith('.html')) out[relative(root, p).replace(/\\/g, '/').replace(/\.html$/, '')] = p
  }
  return out
}

export default { plugins: [liveBuild()], build: { rollupOptions: { input: pages(root) } } }

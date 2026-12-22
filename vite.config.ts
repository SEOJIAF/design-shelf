import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { agentFiles, TYPES } from './scripts/agent-files.ts'

// A classic deferred script instead of a module, so dist/ also opens straight from disk.
const classicScript: Plugin = {
  name: 'classic-script',
  enforce: 'post',
  transformIndexHtml: { order: 'post', handler: (html) => html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/ crossorigin/g, '') },
}

// Agent files (catalog.json, recommend.json, llms.txt, SKILL.md, items/<slug>.md, .well-known/agent.json),
// generated from the catalog on every build and served in dev. index.html's entry count ({{SHELF_COUNT}}) comes from the same data.
const DATA = path.resolve(import.meta.dirname, './src/data.json')
const STACKS = path.resolve(import.meta.dirname, './src/stacks.json')
const build = () => agentFiles(DATA, STACKS)
const agentEndpoints: Plugin = {
  name: 'agent-endpoints',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('{{SHELF_COUNT}}', String(build().count)) },
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const name = decodeURIComponent(req.url?.split('?')[0] ?? '').replace(/^\//, '')
      const body = build().files[name]
      if (body === undefined || !name) return next()
      res.setHeader('Content-Type', `${TYPES[path.extname(name)] ?? 'text/plain'}; charset=utf-8`)
      res.end(body)
    })
  },
  generateBundle() {
    this.addWatchFile(DATA)
    this.addWatchFile(STACKS)
    for (const [fileName, source] of Object.entries(build().files)) this.emitFile({ type: 'asset', fileName, source })
  },
}

export default defineConfig({
  base: './',
  define: { 'import.meta.url': 'document.baseURI', 'import.meta': '{}' },
  plugins: [react(), tailwindcss(), classicScript, agentEndpoints],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
  build: { modulePreload: false, rollupOptions: { output: { format: 'iife' } } },
})

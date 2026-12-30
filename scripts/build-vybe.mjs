import { build } from 'vite'
import { fileURLToPath } from 'node:url'
import { copyFile } from 'node:fs/promises'

const root = fileURLToPath(new URL('../../UmutConnect/', import.meta.url))
const outDir = fileURLToPath(new URL('../public/demos/vybe/', import.meta.url))

// Keep the standalone repository and existing browser storage keys intact.
const brand = text => text.replaceAll('UmutConnect', 'Vybe')

await build({
  root,
  base: './',
  build: { outDir, emptyOutDir: true },
  plugins: [{
    name: 'vybe-demo',
    enforce: 'pre',
    transformIndexHtml: brand,
    transform(code, id) {
      if (!id.endsWith('.tsx') || !id.includes('/src/')) return
      return brand(code)
        .replace(/bio: 'Junior software developer[^']*'/, "bio: 'Software engineer and entrepreneur. I build web apps for transport and business operations.'")
        .replace('<span>UC</span>', '<span>V</span>')
        .replace('umutconnect-data.json', 'vybe-data.json')
        .replace('{item.message}', "{item.message.replace('UmutConnect', 'Vybe')}")
    },
  }],
})

await copyFile(new URL('./vybe.svg', import.meta.url), new URL('../public/demos/vybe/favicon.svg', import.meta.url))

import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

// Both bundles must agree even if the visitor is in another calendar year.
const define = { 'import.meta.env.VITE_BUILD_YEAR': JSON.stringify(new Date().getUTCFullYear()) }
await build({ define })

// Keep the renderer inside the package for Node resolution, outside the Pages artifact.
const temp = await mkdtemp(resolve('node_modules/.portfolio-ssg-'))
try {
  await build({
    define,
    configFile: false,
    publicDir: false,
    build: {
      ssr: 'src/render.tsx',
      outDir: temp,
      rolldownOptions: { output: { entryFileNames: 'render.mjs' } },
    },
  })
  const { render } = await import(pathToFileURL(join(temp, 'render.mjs')).href)
  const marker = '<div id="root"></div>'
  for (const file of ['index.html', 'projects/cleaning-service/index.html']) {
    const path = resolve('dist', file)
    const template = await readFile(path, 'utf8')
    const html = render(file)
    if (template.split(marker).length !== 2 || !html.includes('<main') || !html.includes('<h1')) {
      throw new Error(`Invalid prerender for ${file}`)
    }
    await writeFile(path, template.replace(marker, () => `<div id="root">${html}</div>`))
    console.log(`Generated ${file}`)
  }
} finally {
  await rm(temp, { recursive: true, force: true })
}

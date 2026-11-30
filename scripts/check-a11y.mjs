// Audit d'accessibilité automatique du site construit (dist/), lancé par la CI avant chaque déploiement.
// Vérifie les règles WCAG 2.0 à 2.2 (niveaux A et AA) avec axe-core, en thème clair et sombre,
// sur ordinateur et sur mobile, avec toutes les parties repliables ouvertes.
// Une seule erreur fait échouer le script (code de sortie 1) et donc bloque la mise en ligne.
//
// Utilisation : npm run build && npm run test:a11y

import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { preview } from 'vite'
import { chromium } from 'playwright'

const require = createRequire(import.meta.url)
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')

const RULES = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
const SCENARIOS = [
  { name: 'Ordinateur, thème clair', viewport: { width: 1440, height: 900 }, colorScheme: 'light' },
  { name: 'Ordinateur, thème sombre', viewport: { width: 1440, height: 900 }, colorScheme: 'dark' },
  { name: 'Mobile, thème clair', viewport: { width: 390, height: 844 }, colorScheme: 'light' },
  { name: 'Mobile, thème sombre', viewport: { width: 390, height: 844 }, colorScheme: 'dark' },
]

const server = await preview({ preview: { port: 4174, strictPort: true }, logLevel: 'error' })
const url = server.resolvedUrls.local[0]
const browser = await chromium.launch()
let errorCount = 0

try {
  for (const scenario of SCENARIOS) {
    // Animations réduites : tout le contenu est visible immédiatement.
    const page = await browser.newPage({ ...scenario, reducedMotion: 'reduce' })
    await page.goto(url, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.querySelectorAll('details').forEach((details) => (details.open = true)))
    await page.addScriptTag({ content: axeSource })

    const { violations } = await page.evaluate(
      (tags) => window.axe.run(document, { runOnly: { type: 'tag', values: tags } }),
      RULES,
    )

    console.log(`${violations.length === 0 ? '✔' : '✘'} ${scenario.name} : ${violations.length} erreur(s)`)
    for (const violation of violations) {
      errorCount += 1
      console.log(`   - [${violation.impact}] ${violation.id} : ${violation.help}`)
      for (const node of violation.nodes.slice(0, 5)) console.log(`       ${node.target.join(' ')}`)
      console.log(`     ${violation.helpUrl}`)
    }
    await page.close()
  }
} finally {
  await browser.close()
  await new Promise((resolve) => server.httpServer.close(resolve))
}

if (errorCount > 0) {
  console.error(`\nAudit d'accessibilité : ${errorCount} problème(s). Déploiement bloqué.`)
  process.exit(1)
}
console.log('\nAudit d’accessibilité réussi : aucune erreur WCAG A/AA détectée.')

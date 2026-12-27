// Снимает PNG со страниц assets/*.html. Запуск из корня репозитория:
//   npm i --no-save playwright-core && node assets/shoot.mjs
import { chromium } from 'playwright-core'
import { pathToFileURL } from 'node:url'

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL ?? 'msedge' })
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1.5 })
const open = async file => {
  await page.goto(pathToFileURL(`assets/${file}`).href, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
}

await open('overview.html')
await page.screenshot({ path: 'assets/overview.png', fullPage: true })

await open('pictures.html')
for (const el of await page.locator('[data-out]').all()) {
  await el.screenshot({ path: `assets/${await el.getAttribute('data-out')}.png`, omitBackground: true })
}
await browser.close()

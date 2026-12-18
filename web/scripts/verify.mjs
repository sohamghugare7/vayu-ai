import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const executablePath = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const baseURL = process.env.VAYU_SITE_URL || 'https://vayu-ai-peach.vercel.app'
const output = new URL('../docs/verification/', import.meta.url)
await mkdir(output, { recursive: true })
const browser = await chromium.launch({ executablePath, headless: true })
const errors = []

for (const [name, width, height] of [['desktop', 1440, 1000], ['mobile', 390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' })
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`${name}: ${message.text()}`) })
  page.on('pageerror', (error) => errors.push(`${name}: ${error.message}`))
  const response = await page.goto(baseURL, { waitUntil: 'networkidle', timeout: 60000 })
  assert.equal(response.status(), 200, `${name} returned ${response.status()}`)
  assert.match(await page.title(), /Vayu AI for Windows/)
  if (await page.locator('h1').count() !== 1) {
    console.error(await page.locator('body').innerText())
    console.error(errors)
  }
  assert.equal(await page.locator('h1').count(), 1)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, `${name} has horizontal overflow`)
  await page.screenshot({ path: fileURLToPath(new URL(`site-${name}.png`, output)), fullPage: true })
  await page.getByRole('tab', { name: 'Find a pink camera review' }).click()
  assert.match(await page.locator('#route-panel').innerText(), /Chosen model/i)
  assert.equal(await page.evaluate(() => [...document.querySelectorAll('a')].every((link) => Boolean(link.getAttribute('href')))), true)
  console.log(`${name}: title, response, mobile overflow, interactive router and links verified`)
  await page.close()
}

await browser.close()
assert.deepEqual(errors, [], `Browser errors:\n${errors.join('\n')}`)
console.log('No browser console or page errors')

import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { routes } from '../../src/data/site'

test.describe('every route', () => {
  for (const route of routes) {
    test(`${route} loads cleanly and passes axe`, async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (e) => errors.push(String(e)))
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
      const res = await page.goto(route)
      expect(res?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      // Let entrance animations settle before measuring contrast
      await page.waitForTimeout(1500)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow, 'horizontal overflow').toBeLessThanOrEqual(0)
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
      const serious = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([])
      expect(errors).toEqual([])
    })
  }
})

test('internal links all resolve', async ({ page, request, browserName }) => {
  test.setTimeout(120_000)
  test.skip(browserName !== 'chromium', 'crawl once')
  const seen = new Set<string>()
  for (const route of routes) {
    await page.goto(route)
    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')!))
    for (const h of hrefs) {
      if (!h.startsWith('/') || h.startsWith('//')) continue
      const path = h.split('#')[0] || '/'
      if (seen.has(path)) continue
      seen.add(path)
      const r = await request.get(path)
      expect(r.status(), `${h} (linked from ${route})`).toBe(200)
    }
  }
  expect(seen.size).toBeGreaterThan(10)
})

test('unknown URL shows the 404 page', async ({ page }) => {
  const res = await page.goto('/no-such-page')
  expect(res?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Page not found/)
})

test('old one-page anchors still exist on Home', async ({ page }) => {
  await page.goto('/')
  for (const id of ['top', 'coverage', 'film-pricing', 'faqs', 'quote']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1)
  }
})

test('skip link moves focus to main content', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'WebKit does not Tab to links by default')
  await page.goto('/films')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to content' })
  await expect(skip).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main')).toBeFocused()
})

test('quote link on a film page preselects the film in the form', async ({ page }) => {
  await page.goto('/films/pro-series-200')
  await page.getByRole('link', { name: /Get a Quote for Pro Series 200/ }).click()
  await expect(page).toHaveURL(/\/contact\?type=vehicle&film=pro-series-200#quote/)
  await expect(page.getByRole('combobox', { name: /^Product/ })).toHaveValue('pro-series-200')
})

test('reduced motion: content is visible without animation', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('/')
  const h1 = page.locator('h1 [data-hero-line]').first()
  await expect(h1).toBeVisible()
  const transform = await h1.evaluate((el) => getComputedStyle(el).transform)
  expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(transform)
  const reveal = page.locator('[data-reveal]').last()
  await reveal.scrollIntoViewIfNeeded()
  expect(Number(await reveal.evaluate((el) => getComputedStyle(el).opacity))).toBe(1)
  await context.close()
})

test.describe('mobile navigation', () => {
  test.use({ viewport: { width: 390, height: 844 } })
  test('menu opens, traps focus, closes on Escape', async ({ page, browserName }) => {
    await page.goto('/')
    const toggle = page.getByRole('button', { name: 'Open menu' })
    await toggle.click()
    const nav = page.getByRole('navigation', { name: 'Mobile' })
    await expect(nav).toBeVisible()
    if (browserName !== 'webkit') {
      for (let i = 0; i < 15; i++) await page.keyboard.press('Tab')
      const inside = await page.evaluate(() => {
        const a = document.activeElement
        return Boolean(a?.closest('#mobile-menu') || a?.getAttribute('aria-controls') === 'mobile-menu')
      })
      expect(inside).toBe(true)
    }
    await page.keyboard.press('Escape')
    await expect(nav).toBeHidden()
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused()
  })

  test('bottom bar offers a quote', async ({ page }) => {
    await page.goto('/films')
    await expect(page.getByRole('link', { name: /Get a Quote/ }).last()).toBeVisible()
  })
})

test('removed pages redirect to their replacements', async ({ page }) => {
  await page.goto('/gallery')
  await expect(page).toHaveURL(/\/films$/)
  await page.goto('/films/series-150')
  await expect(page).toHaveURL(/\/films\/paint-protection-film$/)
})

test('no prices are shown anywhere', async ({ page, browserName }) => {
  test.setTimeout(120_000)
  test.skip(browserName !== 'chromium', 'content check once')
  for (const route of routes) {
    await page.goto(route)
    await expect(page.locator('body')).not.toContainText(/PKR|per roll|Series 150|TODO|185 micron/)
  }
})

test('data sheet links open real PDFs', async ({ page, request, browserName }) => {
  test.skip(browserName !== 'chromium', 'check once')
  await page.goto('/films')
  const hrefs = await page.$$eval('a[href^="/docs/"]', (as) => as.map((a) => a.getAttribute('href')!))
  expect(hrefs.length).toBeGreaterThanOrEqual(8)
  for (const h of new Set(hrefs)) {
    const r = await request.head(h)
    expect(r.status(), h).toBe(200)
    expect(r.headers()['content-type']).toContain('pdf')
  }
})

test('window film quote skips PPF coverage', async ({ page }) => {
  await page.goto('/films/ceramic-ir')
  await page.getByRole('link', { name: /Get a Quote for Ceramic IR/ }).click()
  await expect(page.getByRole('combobox', { name: /^Product/ })).toHaveValue('ceramic-ir')
  await expect(page.getByRole('group', { name: /Coverage preference/ })).toHaveCount(0)
})

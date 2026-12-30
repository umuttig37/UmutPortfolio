import { test, expect, demo, snap } from './fixture.js'

const sizes = [[320,568],[360,800],[375,812],[390,844],[414,896],[768,1024],[1024,768],[1280,720],[1440,900],[1920,1080]]
const routes = [
  ['', '.project-card'], ['vybe/index','nav button'], ['kajochat/index','.conversation-copy'],
  ['it-support/index','.ticket-row'], ['levoro/index','#ordersTableBody a'],
  ['levoro/admin-order-1001','#save-status-btn'], ['levoro/customer','.order-row:visible, .mobile-order-card:visible'],
  ['levoro/calculator','#calcBtn']
]

for (const [width,height] of sizes) {
  test('layout ' + width, async ({page}) => {
    await page.setViewportSize({width,height})
    const failures = []
    for (const [path, selector] of routes) {
      if (path) await demo(page,path)
      else await page.goto('./#projects')
      const target = page.locator(selector).first()
      await expect(target).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) failures.push(path + ' overflow')
      const rect = await target.boundingBox()
      if (rect.x < -1 || rect.x + rect.width > width + 1) failures.push(path + ' clipped')
      if (path === 'kajochat/index') {
        for (const item of await page.locator('.conversation-copy').all()) {
          const fits = await item.evaluate(el => {
            const right = el.nextElementSibling?.getBoundingClientRect().left ?? innerWidth
            return [...el.querySelectorAll('p, strong, small')].every(node => node.getBoundingClientRect().right <= right + 1)
          })
          if (!fits) failures.push('chat preview')
        }
      }
      if ([375,1440].includes(width)) await snap(page,(path || 'portfolio').replace('/','-') + '-' + width)
    }
    expect(failures).toEqual([])
  })
}

test('portfolio smooth scrolling and project details', async ({page}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('./')
  await page.evaluate(() => document.fonts.ready)
  for (const selector of ['.hero-actions a', 'nav a[href="#about"]']) {
    const link = page.locator(selector)
    const target = page.locator(await link.getAttribute('href'))
    const before = await target.evaluate(el => el.getBoundingClientRect().top)
    await link.click()
    await expect.poll(() => target.evaluate(el => el.getBoundingClientRect().top)).not.toBe(before)
    await expect.poll(() => target.evaluate(el => Math.abs(el.getBoundingClientRect().top - 70))).toBeLessThan(2)
  }
  for (const details of await page.locator('.project-decision').all()) {
    const toggle = details.getByRole('button')
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await expect(details.locator('.decision-answer')).toHaveCSS('opacity', '1')
    await expect(details.locator('p')).toBeVisible()
    await toggle.press('Enter')
    await expect(details.locator('p')).toBeHidden()
  }
})

test('portfolio navigation, project links and images', async ({page}) => {
  await page.goto('./#projects')
  const active = page.locator('nav [aria-current]')
  await expect(active).toHaveText('Projects')
  for (const label of ['Contact','Home','About','Projects']) {
    await page.getByRole('navigation').getByText(label).click()
    await expect(active).toHaveText(label)
  }
  await page.goBack()
  await expect(active).toHaveText('About')
  await page.goForward()
  await expect(active).toHaveText('Projects')
  await expect(page.locator('.project-links a[href*="github.com"]')).toHaveCount(4)
  await expect(page.getByRole('link', {name:'Vybe on GitHub'})).toHaveAttribute('href', 'https://github.com/umuttig37/Vybe')
  await expect(page.locator('a[href*="linkedin.com/in/"]')).toHaveCount(1)
  await expect(page.locator('.project-links a[href="https://suomenpaperitukku.fi/"]')).toHaveCount(1)
  const images = page.locator('.project-preview img')
  await expect(images).toHaveCount(5)
  await expect(page.getByText('View screenshot', { exact: true })).toHaveCount(0)
  await expect(page.locator('.project-card h3').first()).toHaveText('Vybe')
  await expect(page.locator('.project-links a').first()).toHaveAttribute('href', /demos\/vybe\/index.html$/)
  for (const img of await images.all()) {
    await img.scrollIntoViewIfNeeded()
    await expect.poll(() => img.evaluate(el => el.naturalWidth > 0 && el.src === el.closest('a').href)).toBe(true)
  }
  const links = await page.locator('.project-links a').evaluateAll(as => as.map(a => a.href).filter(url => url.includes('/demos/')))
  expect(links).toHaveLength(6)
  for (const url of links) expect((await page.request.get(url)).ok()).toBeTruthy()
})

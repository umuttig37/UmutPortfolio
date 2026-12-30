import { test as base, expect } from '@playwright/test'

export const test = base.extend({
  page: async ({ page, context, baseURL }, run) => {
    const errors = []
    const origin = new URL(baseURL).origin
    const watch = p => {
      p.on('pageerror', e => errors.push(e.message))
      p.on('console', msg => {
        if (['warning', 'error'].includes(msg.type())) console.log(msg.type(), msg.text().slice(0, 160))
      })
      p.on('response', r => {
        if (r.status() >= 400 && r.url().startsWith(origin)) errors.push(r.status() + ' ' + r.url())
      })
      p.on('requestfailed', r => {
        const reason = r.failure()?.errorText || ''
        if (!/abort|cancel|interrupted/i.test(reason)) console.log(reason, r.url())
      })
    }
    watch(page)
    context.on('page', watch)
    await run(page)
    expect(errors).toEqual([])
  },
})

export { expect }
export const button = (page, name) => page.getByRole('button', { name, exact: true })
export const demo = (page, path) => page.goto('demos/' + path + '.html', { waitUntil: 'domcontentloaded' })
export const snap = (page, name) => page.screenshot({path: 'tmp/qa/' + test.info().project.name + '-' + name + '.png'})

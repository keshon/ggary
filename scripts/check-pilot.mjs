import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { chromium } from 'playwright'
import { preview } from 'vite'

const server = await preview({ root: resolve('examples/pilot'), preview: { host: '127.0.0.1', port: 0 } })
let browser
try {
  browser = await chromium.launch({ channel: process.env.GG_BROWSER_CHANNEL ?? 'chrome' })
  const p = await browser.newPage()
  const errors = []
  p.on('pageerror', (err) => errors.push(err.message))
  p.setDefaultTimeout(5000)
  await p.goto(server.resolvedUrls.local[0])
  const click = (name) => p.getByRole('button', { name, exact: true }).click()
  const radio = (value) => p.locator('input[value="' + value + '"]:visible').check()
  const see = (text) => p.getByText(text, { exact: true }).first().waitFor()
  const navItem = p.getByRole('button', { name: 'Users', exact: true })
  const before = await navItem.boundingBox()
  await navItem.hover()
  assert.deepEqual(await navItem.boundingBox(), before)
  assert.ok(await navItem.evaluate(el => {
    const style = getComputedStyle(el)
    return parseFloat(style.borderRadius) >= el.offsetHeight / 2 && style.backgroundColor !== 'rgba(0, 0, 0, 0)'
  }))
  for (const width of [1360, 375]) {
    await p.setViewportSize({ width, height: 840 })
    for (const screen of ['Users', 'Agent', 'Operations']) {
      await click(screen)
      for (const mode of ['Dark', 'Light']) {
        await radio(mode)

        assert.equal(
          await p.evaluate(() => getComputedStyle(document.body).backgroundColor),
          mode === 'Dark' ? 'rgb(13, 15, 19)' : 'rgb(246, 247, 249)',
        )
        if (screen === 'Agent') {
          const steps = await p
            .locator('.run-details li')
            .evaluateAll((items) => items.map((item) => item.getBoundingClientRect().top))
          assert.ok(steps.length === 4 && steps[1] - steps[0] <= 36)
        }
        await p.locator('html[data-mode="' + mode.toLowerCase() + '"]').waitFor()
        assert.ok(
          await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          [screen, mode, width].join(' '),
        )
      }
    }
  }
  await click('Update selected (3)')
  await click('Cancel')
  await p.getByRole('dialog').waitFor({ state: 'hidden' })
  await p.waitForFunction(() => document.activeElement?.textContent.includes('Update selected'))
  await click('Update selected (3)')
  await click('Start update')
  await see('hel-edge-03 timed out')
  await radio('Dark')
  await click('Agent')
  await click('Apply patch')
  await see('Draft updated. Deployment is still manual.')
  await click('Operations')
  await click('Retry failed node')
  await see('3 of 20 updated')
  await see('Retrying hel-edge-03')
  await click('Users')
  await p.getByLabel('Search users').fill('Kai')
  await click('Edit')
  const dialog = p.getByRole('dialog')
  await dialog.waitFor()
  assert.equal(await dialog.locator('header').evaluate((el) => getComputedStyle(el).display), 'grid')
  await radio('Viewer')
  await click('Save changes')
  await p.locator('.person small').getByText('Viewer').waitFor()
  assert.deepEqual(errors, [])
  console.log('Passed 12 layouts, focus return, retry, approval and role editing.')
} finally {
  await browser?.close()
  server.httpServer.close()
}

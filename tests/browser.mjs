import { chromium } from 'playwright'
import { preview } from 'vite'
import assert from 'node:assert/strict'
import { once } from 'node:events'

const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
let browser
try {
  const origin = 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await chromium.launch({ channel: process.env.QA_BROWSER || undefined })
  const errors = []
  async function session() {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true })
    page.setDefaultTimeout(6000)
    page.on('pageerror', () => errors.push('pageerror'))
    await page.route('**/*', route => new URL(route.request().url()).origin === origin
      ? route.continue() : route.abort())
    assert.equal((await page.goto(origin)).status(), 200)
    await page.getByText(/Nueva Partida/i).waitFor()
    return page
  }
  const page = await session()
  const other = await session()
  const click = name => page.getByRole('button', { name }).click()
  await click(/Nueva Partida/i)
  await page.getByRole('slider').first().press('Home')
  await click(/Identificar agentes/i)
  const names = page.getByRole('textbox')
  await names.first().waitFor()
  assert.equal(await names.count(), 3)
  for (const [i, name] of ['Alfa','Beta','Gamma'].entries()) await names.nth(i).fill(name)
  await click(/A JUGAR/i)
  const shutter = page.locator('div[style*="translateY"]').filter({hasText:/Desliza persiana/i})
  for (let i = 0; i < 3; i++) {
    await page.getByText("Mesa Redonda: Turno " + (i + 1)).waitFor()
    const {x,y,width,height} = await shutter.boundingBox()
    assert.equal(await page.getByText(/SIGUIENTE AGENTE/i).count(), 0)
    await page.mouse.move(x + width/2, y + height*0.94)
    await page.mouse.down()
    await page.mouse.move(x + width/2, y + height*0.04, {steps: 12})
    await page.mouse.up()
    await click(/SIGUIENTE AGENTE/i)
    await page.getByText(/SIGUIENTE AGENTE/i).waitFor({state:'detached'})
  }
  await click(/Siguiente en la Mesa/i)
  await click(/Siguiente en la Mesa/i)
  await click(/Finalizar Rondas/i)
  await click(/Finalizar y Votar/i)
  await click(/consenso total/i)
  await click(/Alfa.*Expulsar/i)
  await click(/Nueva Palabra/i)
  await shutter.waitFor()
  assert.equal(await page.getByText(/SIGUIENTE AGENTE/i).count(), 0)
  assert.equal(await other.getByText(/Nueva Partida/i).isVisible(), true)
  assert.equal(await other.getByText(/Alfa|Beta|Gamma/i).count(), 0)
  assert.deepEqual(errors, [])
  console.log('OK · dos sesiones, tres turnos, consenso y reinicio')
} finally {
  await browser?.close()
  const closed = once(server.httpServer, 'close')
  server.httpServer.close()
  await closed
}

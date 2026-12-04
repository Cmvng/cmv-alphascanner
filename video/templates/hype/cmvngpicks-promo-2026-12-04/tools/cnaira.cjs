const { chromium } = require('/opt/node22/lib/node_modules/playwright')
const fs = require('fs'), WB = fs.readFileSync(process.env.WB, 'utf8'), out = process.argv[2]
;(async () => {
  const b = await chromium.launch()
  const ctx = await b.newContext({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 2.5, isMobile: true, hasTouch: true, timezoneId: 'Africa/Lagos', locale: 'en-NG' })
  const p = await ctx.newPage()
  await p.goto('https://cmvngpicks.com/plans', { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(6000)
  // (markup checked: .pl-toggle > #plNGN)
  const sw = p.locator('.pl-toggle > div').first()
  if (await sw.count()) { await sw.click({ timeout: 4000 }).catch(e => console.log('sw', e.message.slice(0, 80))); await p.waitForTimeout(1500) }
  console.log('toggle html:', await p.evaluate(() => document.querySelector('.pl-toggle').outerHTML.slice(0, 500)))
  console.log('after:', (await p.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ').match(/Lite THE WHOLE APP [^✓]+/)?.[0])
  await p.screenshot({ path: `${out}/plans_ngn.png` }); fs.writeFileSync(`${out}/plans_ngn.words.json`, JSON.stringify({ scale: 2.5, words: await p.evaluate(WB) }))
  await p.screenshot({ path: `${out}/plans_ngn_full.png`, fullPage: true })
  await b.close()
})()

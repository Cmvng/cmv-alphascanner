// cmvngpicks.com app states for the motion film (public pages, no login): plans in Naira, the builder's question typed letter by letter.
const { chromium } = require('/opt/node22/lib/node_modules/playwright')
const fs = require('fs'), WB = fs.readFileSync(process.env.WB, 'utf8'), out = process.argv[2]
;(async () => {
  const b = await chromium.launch()
  const ctx = await b.newContext({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 2.5, isMobile: true, hasTouch: true, timezoneId: 'Africa/Lagos', locale: 'en-NG' })
  const p = await ctx.newPage()
  const shot = async name => { await p.screenshot({ path: `${out}/${name}.png` }); fs.writeFileSync(`${out}/${name}.words.json`, JSON.stringify({ scale: 2.5, words: await p.evaluate(WB) })); console.log('shot', name) }
  // plans, Naira
  await p.goto('https://cmvngpicks.com/plans', { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(6000)
  const nai = p.getByText('Naira', { exact: false }); if (await nai.count()) { await nai.first().click({ timeout: 4000 }).catch(e => console.log('naira click', e.message.slice(0, 80))); await p.waitForTimeout(1500) }
  console.log('plans text:', (await p.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ').slice(0, 400))
  await shot('plans_ngn'); await p.screenshot({ path: `${out}/plans_ngn_full.png`, fullPage: true })
  // the builder: the question typed letter by letter into the real field
  await p.goto('https://cmvngpicks.com/builder', { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(6000)
  const ta = p.locator('textarea, input[type=text]').first(); await ta.scrollIntoViewIfNeeded().catch(() => {})
  const box = await ta.boundingBox(); console.log('field', JSON.stringify(box))
  await p.evaluate(y => window.scrollTo(0, Math.max(0, y - 220)), box.y + (await p.evaluate(() => scrollY))); await p.waitForTimeout(800)
  await ta.click(); await p.waitForTimeout(400); await shot('bld_00')
  const Q = 'a safe 2 odds for tonight'
  for (let i = 1; i <= Q.length; i++) { await p.keyboard.type(Q[i - 1]); await p.waitForTimeout(60); await shot('bld_' + String(i).padStart(2, '0')) }
  // home with the free game line in view
  await p.goto('https://cmvngpicks.com/', { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(6000)
  await p.screenshot({ path: `${out}/home_ngn_full.png`, fullPage: true }); console.log('home full')
  await b.close()
})()

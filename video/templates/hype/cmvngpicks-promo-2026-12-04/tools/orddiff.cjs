// the page's state at time t drawn fresh, against drawn after another time: which element differs
const { chromium } = require('/opt/node22/lib/node_modules/playwright')
const [page, t, pre, vw, vh, hash] = process.argv.slice(2)
;(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] })
  const grab = async (pres) => { const p = await b.newPage({ viewport: { width: +vw, height: +vh } }); await p.goto('file://' + page + (hash || '')); await p.evaluate(() => window.READY)
    for (const x of pres) await p.evaluate(x => window.render(x), x); await p.evaluate(x => window.render(x), +t)
    const st = await p.evaluate(() => [...document.querySelectorAll('#stage *')].map((e, i) => [i, e.id || e.className.baseVal || e.className, e.style.cssText, e.innerHTML.length < 120 ? e.innerHTML : e.innerHTML.length])); await p.close(); return st }
  const a = await grab([]), c = await grab(pre.split(',').map(Number))
  for (let i = 0; i < Math.max(a.length, c.length); i++) if (JSON.stringify(a[i]) !== JSON.stringify(c[i])) console.log('FRESH', JSON.stringify(a[i]).slice(0, 300), '\nAFTER', JSON.stringify(c[i]).slice(0, 300))
  await b.close()
})()

// Read-only inventory of the live site: HTML, CSS, rendered layout, screenshots, asset list with sizes.
import { chromium } from 'playwright';
import fs from 'node:fs';
const OUT = process.env.OUT + '/_reference'; fs.mkdirSync(OUT, { recursive: true });
const PAGES = { home: '/', 'msu-black-alumni': '/msu-black-alumni', 'msu-baw-2022': '/msu-baw-2022', contact: '/contact' };
const BASE = 'https://www.msubaw.com';
const css = new Map(), seen = {};
const b = await chromium.launch();
for (const [vp, w, h, ua] of [['desktop', 1440, 900], ['tablet', 820, 1180, 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'], ['mobile', 390, 844, 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1']]) {
  for (const [name, path] of Object.entries(PAGES)) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, userAgent: ua, isMobile: !!ua, hasTouch: !!ua });
    const p = await ctx.newPage(); const urls = new Set();
    p.on('response', async r => { urls.add(r.status() + ' ' + r.request().resourceType() + ' ' + r.url());
      if (r.request().resourceType() === 'stylesheet') try { css.set(r.url(), await r.text()); } catch {} });
    let res; for (let k = 0; ; k++) try { res = await p.goto(BASE + path, { waitUntil: 'load', timeout: 90000 }); break; } catch (e) { if (k > 7) throw e; console.log('retry', name, String(e).slice(0, 90)); await new Promise(r => setTimeout(r, 15000)); }
    if (vp !== 'tablet') fs.writeFileSync(`${OUT}/${name}.${vp}.html`, await res.text());
    await p.waitForTimeout(4000);
    await p.screenshot({ path: `${OUT}/${name}.${vp}.top.jpg`, type: 'jpeg', quality: 80 });
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += h * 0.8) { await p.mouse.wheel(0, h * 0.8).catch(() => {}); await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(120); }
    await p.waitForTimeout(3000);
    const layout = await p.evaluate(() => [...document.querySelectorAll('body *')].map(e => {
      const c = getComputedStyle(e), r = e.getBoundingClientRect(); if (!r.width || !r.height) return null;
      const t = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
      return { tag: e.tagName, id: e.id, cls: String(e.className?.baseVal ?? e.className).slice(0, 120), x: r.x, y: r.y + scrollY, w: r.width, h: r.height, t: t.slice(0, 80),
        font: t ? [c.fontFamily, c.fontSize, c.fontWeight, c.lineHeight, c.letterSpacing, c.color, c.textAlign].join('|') : '', bg: c.backgroundColor, bgi: c.backgroundImage === 'none' ? '' : [c.backgroundImage, c.backgroundSize, c.backgroundPosition, c.backgroundAttachment, c.backgroundRepeat].join('|'),
        bd: c.borderWidth === '0px' ? '' : c.border, rad: c.borderRadius, pos: c.position, z: c.zIndex, op: c.opacity, src: e.currentSrc || '', anim: c.animationName !== 'none' ? c.animation : '', tr: c.transform, fil: c.filter, shadow: c.boxShadow };
    }).filter(Boolean));
    fs.writeFileSync(`${OUT}/${name}.${vp}.layout.json`, JSON.stringify(layout));
    seen[`${name}.${vp}`] = { status: res.status(), H, urls: [...urls] };
    if (vp !== 'tablet') fs.writeFileSync(`${OUT}/${name}.${vp}.dom.html`, await p.content());
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500);
    const H2 = await p.evaluate(() => document.documentElement.scrollHeight);
    await p.screenshot({ path: `${OUT}/${name}.${vp}.full.jpg`, type: 'jpeg', quality: 70, fullPage: true, clip: { x: 0, y: 0, width: w, height: Math.min(H2, 9000) } });
    console.log(name, vp, res.status(), H, H2, layout.length); await ctx.close();
  }
}
await b.close();
fs.writeFileSync(OUT + '/network.json', JSON.stringify(seen, null, 1));
let i = 0; const cssIndex = {}; for (const [u, t] of css) { const f = `css-${i++}.css`; cssIndex[f] = u; fs.writeFileSync(`${OUT}/${f}`, t); }
fs.writeFileSync(OUT + '/css-index.json', JSON.stringify(cssIndex, null, 1));
// every asset on the site's own CDN, wherever it is mentioned
const all = new Set(); const re = /(?:https?:)?\/\/l?irp\.cdn-website\.com\/[^\s"'<>)\\]+?\.(?:png|jpe?g|gif|svg|webp|avif|mp4|webm|woff2?|ttf|otf|ico)/gi;
for (const f of fs.readdirSync(OUT)) if (/\.(html|css|json)$/.test(f)) for (const m of fs.readFileSync(`${OUT}/${f}`, 'utf8').replace(/&amp;/g, '&').replace(/\\\//g, '/').matchAll(re)) all.add(m[0].replace(/^(https?:)?\/\//, 'https://'));
const list = [...all], sizes = [];
await Promise.all(Array.from({ length: 12 }, async () => { for (let u; (u = list.pop());) { const r = await fetch(u, { method: 'HEAD' }).catch(() => null); sizes.push({ u, s: r?.status, n: +(r?.headers.get('content-length') || 0), t: r?.headers.get('content-type') }); } }));
fs.writeFileSync(OUT + '/assets.json', JSON.stringify(sizes.sort((a, b) => a.u < b.u ? -1 : 1), null, 0));
console.log('assets', sizes.length, 'MB', sizes.reduce((a, x) => a + x.n, 0) / 1e6, 'bad', sizes.filter(x => x.s !== 200).length);
// Never commit credentials that the old page builder leaves in its page source.
const secret = /\b[sp]k\.eyJ[\w-]+\.[\w-]+|\bAIza[\w-]{30,}|\beyJ[\w-]{15,}\.[\w-]{15,}\.[\w-]{10,}|\bsk_(?:live|test)_\w+|\bgh[pousr]_\w{30,}|\bAKIA[A-Z0-9]{16}\b/g;
let cut = 0;
for (const f of fs.readdirSync(OUT)) if (/\.(html|css|json)$/.test(f)) { const t = fs.readFileSync(`${OUT}/${f}`, 'utf8'), n = t.replace(secret, () => (cut++, 'REDACTED')); if (n !== t) fs.writeFileSync(`${OUT}/${f}`, n); }
console.log('redacted', cut);

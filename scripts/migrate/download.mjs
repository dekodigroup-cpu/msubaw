// Downloads every asset the live pages use, at original size, and writes lib/media.json.
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import sharp from 'sharp'; import { chromium } from 'playwright';
const ROOT = process.env.OUT, REF = ROOT + '/_reference', PUB = ROOT + '/public/media';
const CDN = 'https://irp.cdn-website.com/4dedae8f/';
const M = CDN + 'dms3rep/multi/';
fs.mkdirSync(PUB + '/site', { recursive: true }); fs.mkdirSync(ROOT + '/assets/originals', { recursive: true });
const get = async (u) => { for (let k = 0; k < 6; k++) { try { const r = await fetch(u); if (r.ok) { const b = Buffer.from(await r.arrayBuffer()); if (+(r.headers.get('content-length') || b.length) === b.length || r.headers.get('content-encoding')) return b; } else if (r.status === 403 || r.status === 404) throw Object.assign(new Error(r.status + ' ' + u), { fatal: 1 }); } catch (e) { if (e.fatal) throw e; } await new Promise(r => setTimeout(r, 1500 * (k + 1))); } throw new Error('failed ' + u); };
const out = { photos: {}, videos: {} }, failed = [];
for (const [page, year] of [['msu-black-alumni', '2024'], ['msu-baw-2022', '2022']]) {
  fs.mkdirSync(`${PUB}/${year}`, { recursive: true });
  const html = fs.readFileSync(`${REF}/${page}.desktop.dom.html`, 'utf8');
  const pos = {}; for (const e of JSON.parse(fs.readFileSync(`${REF}/${page}.desktop.layout.json`))) if (e.tag === 'A' && e.bgi) pos[e.cls.trim()] = e.bgi.split('|')[2];
  const items = [...html.matchAll(/data-index="(\d+)"[^>]*>\s*<div class="thumb[\s\S]*?<a [^>]*class="(u_\d+)"[^>]*data-image-url="([^"]+)"/g)].map(m => ({ i: +m[1], c: m[2], u: m[3].replace(/&amp;/g, '&') })).sort((a, b) => a.i - b.i);
  const res = []; const q = [...items];
  await Promise.all(Array.from({ length: 8 }, async () => { for (let it; (it = q.shift());) {
    try {
      let b; try { b = await get(it.u); } catch (e) { if (!it.u.endsWith('/BAWS22-3498.jpg')) throw e; b = await get(M + 'BAWS22-3498-663308d8.jpg'); console.log('used surviving copy for tile', it.i); }
      const md = await sharp(b).rotate().toBuffer({ resolveWithObject: true });
      const name = String(it.i + 1).padStart(3, '0'), ext = /png$/i.test(it.u) ? 'png' : 'jpg';
      fs.writeFileSync(`${PUB}/${year}/${name}.${ext}`, b);
      const tall = [1, 2, 4, 5].length && [0, 1, 2, 3, 4, 5, 6, 7].map(k => [0, 1, 0, 1, 1, 0, 1, 0][k])[it.i % 8];
      // tile is 3:4 or 5:4 (h/w); keep enough pixels for a 2x phone and a wide desktop
      const W = md.info.width, H = md.info.height, need = 720 * (tall ? 1.25 : 0.75), s = Math.min(1, Math.max(720 / W, need / H));
      await sharp(b).rotate().resize(Math.round(W * s)).webp({ quality: 78 }).toFile(`${PUB}/${year}/${name}-t.webp`);
      res[it.i] = { n: name, e: ext, w: W, h: H, p: pos[it.c] || '50% 50%' };
    } catch (e) { failed.push(it.u + ' ' + e.message); }
  } }));
  out.photos[year] = res; console.log(year, res.filter(Boolean).length, 'of', items.length);
}
for (const [year, v, p] of [['2024', 'F8rjMy9cQ5uGLZUM0jFk_Baw+2024+3-14-2024-2-v.mp4', 'F8rjMy9cQ5uGLZUM0jFk_Baw+2024+3-14-2024-2.v2.0000000.jpg'], ['2022', 'EMWOvTMRyGezBxKAOhBB_BAWSS22-v.mp4', 'EMWOvTMRyGezBxKAOhBB_BAWSS22.v2.0000000.jpg']]) {
  const b = await get('https://vid.cdn-website.com/4dedae8f/videos/' + v); const f = `${PUB}/${year}/recap.mp4`; fs.writeFileSync(f, b);
  const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', f])); const vs = probe.streams.find(s => s.codec_type === 'video');
  console.log('video', year, (b.length / 1e6).toFixed(1), 'MB', vs.codec_name, vs.width, vs.height, probe.format.duration);
  if (b.length > 95e6) { fs.renameSync(f, '/tmp/v.mp4'); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', '/tmp/v.mp4', '-c:v', 'libx264', '-preset', 'slow', '-b:v', Math.floor(80e6 * 8 / +probe.format.duration - 160e3) + '', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', f]); console.log('re-encoded to fit GitHub', fs.statSync(f).size / 1e6); }
  fs.writeFileSync(`${PUB}/${year}/recap-poster.jpg`, await get(M + p)); out.videos[year] = { w: vs.width, h: vs.height };
}
const site = { 'MSU+Black+Banner+1+%283%29.png': ['hero-2024', 2880, 'webp'], 'BLACK+ALUMNI+22.png': ['banner-2022', 2880, 'webp'], 'MSU-Black-Banner-1--281-29.png': ['campus', 1920, 'webp'], 'Gradient+Background.png': ['campus-wash', 2880, 'webp'], '2024+%281%29.png': ['badge-2024', 400, 'webp'], '2022.png': ['badge-2022', 800, 'webp'], 'baw+logo+White.png': ['logo-white', 1200, 'webp'], 'baw+logo+Burgundy+White.png': ['logo-burgundy', 1200, 'webp'], 'baw+logo+dropped+shadow.png': ['logo-shadow', 800, 'webp'], 'MSU+Black+Alumni+Banner+%281200+x+630+px%29.png': ['social-card', 1200, 'jpg'], 'bulldogheadfullcolor.svg': ['bulldog', 0, 'svg'], 'Black+Alumni+Weekend+57px.svg': ['touch-icon', 180, 'png'] };
for (const [u, [n, w, f]] of Object.entries(site)) { try {
  const b = await get(M + u); fs.writeFileSync(`${ROOT}/assets/originals/${n}.${u.split('.').pop()}`, b);
  if (f === 'svg') { fs.writeFileSync(`${PUB}/site/${n}.svg`, b); continue; }
  let s = sharp(b, u.endsWith('svg') ? { density: 300 } : {}); const m = await s.metadata(); s = s.resize({ width: w, withoutEnlargement: !u.endsWith('svg') });
  await (f === 'webp' ? s.webp({ quality: 90, alphaQuality: 100, smartSubsample: true }) : f === 'jpg' ? s.flatten({ background: '#fff' }).jpeg({ quality: 88 }) : s.png()).toFile(`${PUB}/site/${n}.${f}`); console.log(n, m.width, m.height, fs.statSync(`${PUB}/site/${n}.${f}`).size);
} catch (e) { failed.push(n + ' ' + e.message); } }
fs.writeFileSync(PUB + '/site/favicon.ico', await get(CDN + 'site_favicon_16_1710514657478.ico'));
fs.writeFileSync(ROOT + '/lib/media.json', JSON.stringify(out)); fs.writeFileSync(REF + '/failed.json', JSON.stringify(failed)); console.log('FAILED', failed.length, failed.slice(0, 10));
// interactive states
const b = await chromium.launch(); const S = REF + '/states'; fs.mkdirSync(S, { recursive: true });
const dump = (p, sel) => p.evaluate(sel => [...document.querySelectorAll(sel + ',' + sel + ' *')].map(e => { const c = getComputedStyle(e), r = e.getBoundingClientRect(); return r.width ? [e.tagName, String(e.className?.baseVal ?? e.className).slice(0, 70), [r.x, r.y, r.width, r.height].map(Math.round).join(','), c.position, c.backgroundColor, c.color, c.fontSize, c.border.slice(0, 40), c.transition.slice(0, 80), c.opacity, e.textContent.trim().slice(0, 30)].join(' | ') : null; }).filter(Boolean), sel);
const step = async (n, f) => { try { await f(); } catch (e) { console.log('state failed', n, String(e).slice(0, 160)); } };
for (const [vp, w, h] of [['desktop', 1440, 900], ['tablet', 820, 1180], ['mobile', 390, 844]]) {
  const mob = vp !== 'desktop', ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob, ...(mob ? { userAgent: vp === 'mobile' ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1' : 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1' } : {}) });
  const p = await ctx.newPage(), D = {};
  await step('home ' + vp, async () => { await p.goto('https://www.msubaw.com/', { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(3000);
    if (mob) { await p.locator('button.layout-drawer-hamburger').first().click({ force: true }); await p.waitForTimeout(1200); await p.screenshot({ path: `${S}/${vp}.drawer.png` }); D.drawer = await dump(p, '.layout-drawer'); D.burger = await dump(p, '.layout-drawer-hamburger'); await p.reload(); await p.waitForTimeout(2500); }
    await p.evaluate(() => scrollTo(0, 1100)); await p.waitForTimeout(1200); await p.screenshot({ path: `${S}/${vp}.scrolled.png` }); D.header = await dump(p, mob ? '.hamburger-header-container' : '.dmHeaderContainer');
    if (!mob) { await p.evaluate(() => scrollTo(0, 300)); await p.waitForTimeout(500); D.header0 = await dump(p, '.dmHeaderContainer'); } });
  await step('gallery ' + vp, async () => { await p.goto('https://www.msubaw.com/msu-black-alumni', { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(3000); await p.evaluate(() => scrollTo(0, 1400)); await p.waitForTimeout(2500); await p.screenshot({ path: `${S}/${vp}.gallery.png` });
    await p.locator('.photoGalleryThumbs .image-container a').nth(2).click({ force: true }); await p.waitForTimeout(3000); await p.screenshot({ path: `${S}/${vp}.viewer.png` }); D.viewer = await dump(p, '.pswp, .photoSwipe, [class*=lightbox], [class*=ps-]'); });
  fs.writeFileSync(`${S}/${vp}.json`, JSON.stringify(D, null, 1)); await ctx.close();
}
await b.close();

// Renders the original Open Graph image (1200x630) to public/og.png — typographic, no photo of the teacher.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const f = (p) => 'data:font/woff2;base64,' + readFileSync(resolve('node_modules', p)).toString('base64');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:B;font-weight:200 800;font-stretch:75% 100%;src:url(${f('@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2')})}
@font-face{font-family:K;src:url(${f('@fontsource/kaushan-script/files/kaushan-script-latin-400-normal.woff2')})}
@font-face{font-family:H;src:url(${f('@fontsource/kalam/files/kalam-latin-700-normal.woff2')})}
@font-face{font-family:C;font-weight:200 1000;src:url(${f('@fontsource-variable/cairo/files/cairo-arabic-wght-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:radial-gradient(60% 70% at 85% 20%,rgba(47,91,255,.45),transparent 70%),radial-gradient(50% 50% at 0% 100%,rgba(217,35,46,.3),transparent 70%),#070f2b;color:#eef1fb;font-family:B;position:relative;overflow:hidden}
.top{position:absolute;top:0;left:0;right:0;height:52px;background:#030820;color:#b9c2e0;font-size:18px;display:flex;align-items:center;gap:12px;padding:0 64px}
.top i{width:9px;height:9px;border-radius:50%;background:#ffc21a}
.k{position:absolute;top:104px;left:64px;font-family:H;font-weight:700;font-size:30px;color:#ffc21a}
.p{position:absolute;top:140px;left:60px;font-family:K;font-size:84px;color:#ff6a71;transform:rotate(-6deg)}
h1{position:absolute;top:236px;left:60px;font-weight:800;font-stretch:75%;font-size:150px;line-height:.84;text-transform:uppercase}
h1 span{color:#ffc21a;display:block}
.ar{position:absolute;right:64px;top:150px;font-family:C;font-weight:700;font-size:54px;color:#eef1fb;direction:rtl;text-align:right;line-height:1.5}
.ar small{display:block;font-size:30px;color:#b9c2e0}
.lv{position:absolute;right:64px;bottom:64px;display:flex;gap:14px}
.lv b{font-weight:800;font-stretch:80%;font-size:34px;background:#ffc21a;color:#070f2b;padding:4px 14px;transform:rotate(-3deg)}
.lv b.r{background:#d9232e;color:#fff}
svg{position:absolute;left:30px;top:200px}
</style></head><body>
<div class="top"><i></i>Concept de site internet proposé par Mansour Technologies — Démonstration non officielle</div>
<svg width="760" height="330" viewBox="0 0 400 160"><ellipse cx="200" cy="80" rx="190" ry="58" fill="none" stroke="#ffc21a" stroke-dasharray="3 7" opacity=".5"/><circle cx="388" cy="70" r="5" fill="#ffc21a"/></svg>
<div class="k">Cours · Astuces · Motivation</div>
<div class="p">Prof</div>
<h1>Soufiane<span>Assila</span></h1>
<div class="ar">الأستاذ عسيلة<small>الفيزياء والكيمياء</small></div>
<div class="lv"><b>3AC</b><b>1BAC</b><b class="r">2BAC</b></div>
</body></html>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'public/og.png' });
await b.close();
console.log('og.png written');

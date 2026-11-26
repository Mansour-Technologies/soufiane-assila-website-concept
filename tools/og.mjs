// Renders the original Open Graph image (1200x630) to public/og.png
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const f = (p) => 'data:font/woff2;base64,' + readFileSync(resolve('node_modules', p)).toString('base64');
let wave = '';
for (let x = 0; x <= 520; x += 4) wave += `${x ? 'L' : 'M'}${x},${(80 - 56 * Math.sin((2 * Math.PI * x) / 200)).toFixed(1)} `;
const html = `<!doctype html><html><head><style>
@font-face{font-family:N;src:url(${f('@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2')})}
@font-face{font-family:N;font-style:italic;src:url(${f('@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2')})}
@font-face{font-family:M;src:url(${f('@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#f5f1e6;color:#0c1a36;font-family:N;position:relative;overflow:hidden;
background-image:linear-gradient(rgba(12,26,54,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(12,26,54,.08) 1px,transparent 1px),linear-gradient(rgba(12,26,54,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(12,26,54,.04) 1px,transparent 1px);background-size:120px 120px,120px 120px,24px 24px,24px 24px}
.top{position:absolute;top:0;left:0;right:0;height:54px;background:#0c1a36;color:#cfd6e6;font-family:M;font-size:17px;display:flex;align-items:center;padding:0 64px;letter-spacing:.03em}
.lab{position:absolute;top:110px;left:64px;font-family:M;font-size:19px;letter-spacing:.12em;text-transform:uppercase;color:#3d4a63}
h1{position:absolute;top:150px;left:60px;font-weight:400;font-size:112px;line-height:1;letter-spacing:-.03em;width:760px}
h1 em{color:#2346d8}
.name{position:absolute;bottom:56px;left:64px;font-size:34px}
.name small{display:block;font-family:M;font-size:16px;letter-spacing:.12em;color:#5b6579;margin-top:6px;text-transform:uppercase}
svg{position:absolute;right:56px;bottom:120px}
</style></head><body>
<div class="top">◇ CONCEPT DE SITE — DÉMONSTRATION NON OFFICIELLE · proposé par Mansour Technologies</div>
<div class="lab">Physique-chimie · 3AC · 1BAC · 2BAC</div>
<h1>La physique-chimie, enfin <em>comprise.</em></h1>
<div class="name">Prof Soufiane Assila<small>Enseignant de physique et chimie · Collège &amp; bac</small></div>
<svg width="360" height="170" viewBox="0 0 520 170"><line x1="0" y1="80" x2="520" y2="80" stroke="#0c1a36"/><path d="${wave}" fill="none" stroke="#0c1a36" stroke-width="3"/><circle cx="300" cy="80" r="7" fill="#2346d8"/></svg>
</body></html>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'public/og.png' });
await b.close();
console.log('og.png written');

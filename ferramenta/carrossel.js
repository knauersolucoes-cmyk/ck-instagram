// Carrossel (várias páginas 1080x1350) no padrão CK + story da capa.
// Uso: node carrossel.js spec.json → ../artes/<slug>-1.jpg, -2.jpg … e <slug>-story.jpg
// spec: { slug, capa: { tag, titulo (pode ter <span class="ouro">), sub }, paginas: [{ tag?, titulo, itens: [[título, texto], ...], nota? }], fim: { titulo, texto } }
const p = require('puppeteer-core'), fs = require('fs'), path = require('path'), D = __dirname;
const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(f => fs.existsSync(f));
const s = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), out = path.join(D, '..', 'artes');
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const total = s.paginas.length + 2;
const num = i => `<div style="position:absolute;top:70px;right:80px;font-size:26px;font-weight:700;color:#c9d3f5">${i}/${total}</div>`;
const seta = `<div style="position:absolute;right:80px;bottom:70px;font-size:28px;font-weight:800;color:var(--ouro)">arraste ›</div>`;
const capa = `<div class="p escuro"><div class="pontos" style="top:70px;left:60px"></div>${num(1)}
  <div style="position:absolute;left:90px;right:90px;top:50%;transform:translateY(-55%)"><div class="tag">${esc(s.capa.tag)}</div>
  <h1 style="font-size:104px;line-height:1.02;margin-top:34px;letter-spacing:-2px">${s.capa.titulo}</h1>
  <div style="font-size:40px;font-weight:600;color:#dfe5ff;margin-top:34px;line-height:1.3">${esc(s.capa.sub)}</div></div>
  <div class="selo canto" style="right:auto;left:80px"><img src="logo_ck.png"></div>${seta}</div>`;
const pag = (pg, i) => `<div class="p escuro"><div class="pontos" style="top:70px;left:60px"></div>${num(i)}
  <div style="position:absolute;left:90px;right:90px;top:150px">${pg.tag ? `<div class="tag" style="font-size:26px">${esc(pg.tag)}</div>` : ''}
  <h2 style="font-size:78px;line-height:1.06;margin:30px 0 60px;font-weight:900">${pg.titulo}</h2>
  <div style="display:grid;gap:52px">${pg.itens.map(([t, x]) => `<div style="display:flex;gap:24px"><div style="flex:none;width:20px;height:20px;margin-top:20px;border-radius:50%;background:var(--ouro)"></div>
    <div><div style="font-size:48px;font-weight:800;line-height:1.18">${t}</div><div style="font-size:37px;font-weight:500;color:#c9d3f5;margin-top:12px;line-height:1.36">${x}</div></div></div>`).join('')}</div>
  ${pg.nota ? `<div style="margin-top:60px;background:#ffffff14;border-left:8px solid var(--ouro);padding:26px 30px;border-radius:12px;font-size:32px;line-height:1.4;color:#e6ebff">${pg.nota}</div>` : ''}</div>
  ${i < total ? seta : ''}</div>`;
const fim = `<div class="p escuro"><div class="pontos" style="top:70px;left:60px"></div>${num(total)}
  <div style="position:absolute;left:90px;right:90px;top:50%;transform:translateY(-60%)"><h2 style="font-size:84px;line-height:1.05;font-weight:900">${s.fim.titulo}</h2>
  <div style="font-size:38px;font-weight:500;color:#dfe5ff;margin-top:30px;line-height:1.38">${s.fim.texto}</div>
  <div style="margin-top:46px;font-size:36px;font-weight:800;color:var(--ouro)">Fale com a CK Gestão Contábil pelo WhatsApp (link na bio)</div></div>
  <div class="selo canto"><img src="logo_ck.png"></div></div>`;
(async () => {
  const b = await p.launch({ executablePath: chrome, args: ['--no-sandbox'] }), g = await b.newPage();
  const css = fs.readFileSync(path.join(D, 'base.css'), 'utf8');
  const shot = async (html, arq) => { const f = path.join(D, '_tmp.html'); fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="height:1350px">${html}</body></html>`);
    await g.setViewport({ width: 1080, height: 1350 }); await g.goto('file://' + f); await g.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 300));
    await g.screenshot({ path: arq, type: 'jpeg', quality: 92 }); fs.unlinkSync(f); };
  const arqs = [capa, ...s.paginas.map((pg, i) => pag(pg, i + 2)), fim];
  for (const [i, h] of arqs.entries()) await shot(h, path.join(out, `${s.slug}-${i + 1}.jpg`));
  await b.close(); await require('./story')(path.join(out, `${s.slug}-1.jpg`), path.join(out, `${s.slug}-story.jpg`)); console.log('ok', s.slug, arqs.length, 'páginas');
})().catch(e => { console.error(e); process.exit(1); });

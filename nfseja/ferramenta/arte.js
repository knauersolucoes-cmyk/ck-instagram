// Gera o post (1080x1350) e o story (1080x1920) no padrão NFS-e Já (azul-marinho/verde) a partir de um JSON.
// Uso: node arte.js spec.json   → grava ../artes/<slug>.jpg e ../artes/<slug>-story.jpg
// spec: { "slug": "2026-12-02-pdv", "tag": "MÓDULO COMÉRCIO", "titulo": "Texto com <span class=\"verde\">destaque</span>",
//         "subtitulo": "frase curta", "itens": [["Título do item", "Explicação curta"], ...até 3],
//         "tela": "tela-pdv.jpg" (opcional: imagem de ../telas/ — com tela, os itens ficam no máximo 2),
//         "chamada": "Teste grátis: nfseja.com.br" }
const p = require('puppeteer-core'), fs = require('fs'), path = require('path'), D = __dirname;
const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(f => fs.existsSync(f));
const s = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const b64 = f => 'data:image/' + (/png$/.test(f) ? 'png' : 'jpeg') + ';base64,' + fs.readFileSync(f).toString('base64');
const linha = (n, t, x) => `<div style="display:flex;gap:24px;align-items:flex-start">
  <div style="flex:none;width:60px;height:60px;border-radius:50%;background:var(--verde);color:var(--escuro);font-size:30px;font-weight:900;display:flex;align-items:center;justify-content:center">${n}</div>
  <div><div style="font-size:34px;font-weight:800;line-height:1.15">${esc(t)}</div><div style="font-size:25px;font-weight:500;color:#c8d8f5;margin-top:6px;line-height:1.35">${esc(x)}</div></div></div>`;
const tela = s.tela ? b64(path.join(D, '..', 'telas', s.tela)) : null;
const tam = s.titulo.replace(/<[^>]+>/g, '').length > 45 ? 72 : 84;
const itens = (s.itens || []).slice(0, tela ? 2 : 3);
const post = `<div class="p escuro"><div class="pontos" style="top:70px;right:60px"></div>
  <img class="logo" src="${b64(path.join(D, 'logo-branco.png'))}" style="top:70px;left:90px">
  <div style="position:absolute;top:190px;left:90px;right:90px">
    <div class="tag">${esc(s.tag)}</div>
    <h1 style="font-size:${tam}px;margin-top:26px">${s.titulo}</h1>
    ${s.subtitulo ? `<div style="font-size:29px;font-weight:600;color:#c8d8f5;margin-top:16px">${esc(s.subtitulo)}</div>` : ''}
    ${tela ? `<img src="${tela}" style="display:block;margin-top:36px;width:900px;max-height:400px;object-fit:cover;object-position:top;border-radius:20px;box-shadow:0 24px 60px #0008">` : ''}
    <div style="display:grid;gap:30px;margin-top:${tela ? 36 : 54}px">${itens.map((it, i) => linha(i + 1, it[0], it[1])).join('')}</div>
  </div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:120px;background:var(--verde);display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;color:var(--escuro)">${esc(s.chamada || 'Conheça e teste: nfseja.com.br')}</div></div>`;
(async () => {
  const b = await p.launch({ executablePath: chrome, args: ['--no-sandbox'] }), g = await b.newPage();
  const css = fs.readFileSync(path.join(D, 'base.css'), 'utf8'), out = path.join(D, '..', 'artes');
  const f = path.join(D, '_tmp.html'); fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="height:1350px">${post}</body></html>`);
  await g.setViewport({ width: 1080, height: 1350 }); await g.goto('file://' + f); await g.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 300));
  const pj = path.join(out, s.slug + '.jpg'); await g.screenshot({ path: pj, type: 'jpeg', quality: 92 }); fs.unlinkSync(f);
  await b.close(); await require('./story')(pj, path.join(out, s.slug + '-story.jpg')); console.log('ok', s.slug);
})().catch(e => { console.error(e); process.exit(1); });

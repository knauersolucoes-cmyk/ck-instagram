// Story a partir de um post pronto (sem a etiqueta no topo: o título já está grande no post).
// Uso: node story.js post.jpg destino-story.jpg
const p = require('puppeteer-core'), fs = require('fs'), path = require('path'), D = __dirname;
const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(f => fs.existsSync(f));
const html = img => `<div class="p escuro" style="height:1920px"><div class="pontos" style="top:60px;left:60px"></div><div class="pontos" style="top:60px;right:60px"></div>
  <div style="position:absolute;top:150px;left:60px;right:60px"><img src="${img}" style="width:960px;height:1200px;object-fit:cover;border-radius:28px;box-shadow:0 30px 70px #0008;display:block"></div>
  <div style="position:absolute;top:1430px;left:0;right:0;text-align:center;font-size:44px;font-weight:800;color:#fff">Confira o post completo no nosso perfil</div>
  <div style="position:absolute;top:1500px;left:0;right:0;text-align:center;font-size:38px;font-weight:800;color:var(--ouro2)">@ckgestaocontabil.es</div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:200px;background:var(--ouro);display:flex;align-items:center;justify-content:center;gap:18px;font-size:34px;font-weight:900;color:var(--azul)"><img src="logo_ck.png" style="height:70px">CK Gestão Contábil</div></div>`;
async function gerar(postJpg, destino) {
  const b = await p.launch({ executablePath: chrome, args: ['--no-sandbox'] }), g = await b.newPage();
  const css = fs.readFileSync(path.join(D, 'base.css'), 'utf8'), f = path.join(D, '_tmp_story.html');
  const img = 'data:image/jpeg;base64,' + fs.readFileSync(postJpg).toString('base64');
  fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="height:1920px">${html(img)}</body></html>`);
  await g.setViewport({ width: 1080, height: 1920 }); await g.goto('file://' + f); await g.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 300));
  await g.screenshot({ path: destino, type: 'jpeg', quality: 92 }); fs.unlinkSync(f); await b.close();
}
module.exports = gerar;
if (require.main === module) gerar(process.argv[2], process.argv[3]).then(() => console.log('ok')).catch(e => { console.error(e); process.exit(1); });

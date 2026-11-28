// Reel animado (1080x1920, 30 fps) no padrão CK. Uso: node reel.js spec.json → ../artes/<slug>.mp4
// spec: { slug, cenas: [{ dur, tag?, grande, ouro?, texto? }], fim: { titulo, sub } }
const p = require('puppeteer-core'), fs = require('fs'), path = require('path'), { execFileSync, spawn } = require('child_process'), D = __dirname;
const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(f => fs.existsSync(f));
const s = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), FPS = 30, out = path.join(D, '..', 'artes');
const css = fs.readFileSync(path.join(D, 'base.css'), 'utf8');
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(D, 'logo_ck.png')).toString('base64');
const cena = (c, fim) => `<div class="p escuro" style="height:1920px">
  <div class="pontos" style="top:70px;left:70px"></div><div class="pontos" style="bottom:300px;right:70px"></div>
  <div style="position:absolute;top:120px;left:0;right:0;display:flex;justify-content:center"><div style="width:150px;height:150px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center"><img src="${logo}" style="width:118px"></div></div>
  <div id="b" style="position:absolute;left:90px;right:90px;top:50%;transform:translateY(-50%)">
    ${c.tag ? `<div class="a" style="display:inline-block;background:var(--ouro);color:var(--azul);font-weight:900;font-size:40px;padding:14px 30px;border-radius:14px;margin-bottom:40px">${c.tag}</div>` : ''}
    <div class="a" style="font-size:${c.tam || 104}px;font-weight:900;line-height:1.04;letter-spacing:-2px">${c.grande}</div>
    ${c.ouro ? `<div class="a" style="font-size:${c.tamOuro || 150}px;font-weight:900;color:var(--ouro);line-height:1.05;margin-top:20px;letter-spacing:-3px">${c.ouro}</div>` : ''}
    ${c.texto ? `<div class="a" style="font-size:50px;font-weight:500;line-height:1.35;color:#dfe5ff;margin-top:44px">${c.texto}</div>` : ''}
  </div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:190px;background:var(--ouro);display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;color:var(--azul)">@ckgestaocontabil.es</div></div>
<script>
const els=[...document.querySelectorAll('.a')];
window.setT=t=>{els.forEach((e,i)=>{const k=Math.min(1,Math.max(0,(t-0.12-i*0.22)/0.45)),ez=1-Math.pow(1-k,3);e.style.opacity=ez;e.style.transform='translateY('+(60*(1-ez))+'px)';});
  document.getElementById('b').style.transform='translateY(-50%) scale('+(1+t*0.006)+')';};
</script>`;
(async () => {
  const b = await p.launch({ executablePath: chrome, args: ['--no-sandbox'] }), g = await b.newPage();
  await g.setViewport({ width: 1080, height: 1920 });
  const tmp = fs.mkdtempSync('/tmp/reel-'), lista = [];
  const todas = [...s.cenas, { dur: s.fim.dur || 3.5, grande: s.fim.titulo, texto: s.fim.sub, tam: 92 }];
  for (const [i, c] of todas.entries()) {
    fs.writeFileSync(path.join(D, '_reel.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="height:1920px">${cena(c)}</body></html>`);
    await g.goto('file://' + path.join(D, '_reel.html')); await g.evaluate(() => document.fonts.ready);
    const n = Math.round(c.dur * FPS), dst = path.join(tmp, `c${i}.mp4`), part = dst.replace('.mp4', '.tmp.mp4');
    const fade = i ? `,fade=in:st=0:d=0.25` : '';
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-vf', `format=yuv420p,fade=out:st=${(c.dur - 0.25).toFixed(2)}:d=0.25${fade}`, '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', String(FPS), part]);
    for (let f = 0; f < n; f++) { await g.evaluate(t => setT(t), f / FPS); ff.stdin.write(await g.screenshot({ type: 'jpeg', quality: 92 })); }
    ff.stdin.end(); await new Promise((r, j) => ff.on('close', code => code ? j(new Error('ffmpeg ' + code)) : r()));
    fs.renameSync(part, dst); lista.push(`file '${dst}'`);
  }
  await b.close(); fs.unlinkSync(path.join(D, '_reel.html'));
  fs.writeFileSync(path.join(tmp, 'l.txt'), lista.join('\n'));
  const total = todas.reduce((a, c) => a + c.dur, 0), final = path.join(out, s.slug + '.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'l.txt'), '-i', (execFileSync('python3', [path.join(D, 'trilha.py'), String(total), path.join(tmp, 't.wav')]), path.join(tmp, 't.wav')),
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', final + '.tmp.mp4']);
  fs.renameSync(final + '.tmp.mp4', final); console.log('ok', final);
})().catch(e => { console.error(e); process.exit(1); });

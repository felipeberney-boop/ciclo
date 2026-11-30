// CICLO · prueba de «Preguntale a CICLO» (vuelta AC, 30/11): toca cada pregunta de ejemplo y cada look de ejemplo, con Groq
// y sin Groq, y falla si alguno tarda más de 15 s o deja la respuesta vacía.
// Uso, desde la raíz del repo:
//   node codigo/probar_preguntar.js [url]          → sin Groq (fuerza las reglas de CICLO) y, si el sitio tiene la función
//                                                    de Netlify con clave, también con Groq
//   SOLO=sin node codigo/probar_preguntar.js [url] → sólo sin Groq (no gasta tokens)
// Con Groq cada pregunta usa unos 6.000 tokens: correrla entera gasta unos 40.000 del cupo del día.
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://localhost:8000/', SOLO = process.env.SOLO || '';
const LIMITE = 15000;
(async () => {
  const b = await chromium.launch(); let fallas = 0; const E = [];
  for (const modo of ['sin', 'con']) {
    if (SOLO && SOLO !== modo) continue;
    const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); p.on('pageerror', e => E.push(e.message));
    await p.goto(BASE, { waitUntil: 'load' });
    await p.evaluate(() => { localStorage.clear(); localStorage.setItem('ciclo.usuario', JSON.stringify({ nombre: '', email: 'prueba@ejemplo.com' })); localStorage.setItem('ciclo.proyectos', JSON.stringify([{ id: 'p1', nombre: 'Prueba', publico: 'mujer', vinculo: 'marca', cliente: 'fast', creado: '2026-11-30' }])); localStorage.setItem('ciclo.activo', '"p1"'); });
    await p.goto(BASE, { waitUntil: 'load' }); await p.waitForTimeout(800); // goto y no reload: el link que deja la primera carga manda sobre el proyecto
    await p.evaluate(() => mostrar('lectura')); await p.waitForSelector('#v-lectura:not([hidden]) .ltvacio');
    // se le pregunta directo a la función (asServidor puede estar a mitad de su primera consulta y devolver false)
    const serv = await p.evaluate(async () => { try { const j = await fetch(AS_SERV).then(r => r.json()); if (j.clave) asServ = true; return !!j.clave; } catch (e) { return false; } });
    if (modo === 'con' && !serv) { console.log('\n(con Groq: este sitio no tiene la función con clave; se saltea)'); await p.close(); continue; }
    if (modo === 'sin') await p.evaluate(() => { window.asServidor = async () => false; asServ = false; $('#askey').value = ''; asEstadoClave(); });
    console.log(`\n## ${modo === 'sin' ? 'SIN Groq (reglas de CICLO)' : 'CON Groq (función de Netlify)'}`);
    const preguntas = await p.evaluate(() => asSugerencias());
    for (const q of preguntas) {
      const t0 = Date.now();
      await p.evaluate(({ q, sin }) => { if (sin) asServ = false; ltMandar(q); }, { q, sin: modo === 'sin' });
      try { await p.waitForFunction(() => !as.ocupado && as.hist.length && as.hist[as.hist.length - 1].role === 'assistant' && !as.hist[as.hist.length - 1].pend, null, { timeout: LIMITE }); } catch (e) {}
      const ms = Date.now() - t0;
      const r = await p.evaluate(() => { const m = as.hist[as.hist.length - 1], el = [...document.querySelectorAll('#aschat .ltcic')].pop();
        return { quien: m.r ? 'Groq' : m.reg ? 'reglas' : '—', cayo: m.cayo || '', txt: m.r ? m.r.conclusion : m.reg ? m.reg.c.replace(/<[^>]+>/g, '') : (el ? el.innerText : ''), pend: !!m.pend, tok: m.uso ? m.uso.t : 0 }; });
      const ok = ms <= LIMITE && !r.pend && r.txt && r.txt.trim().length > 10;
      if (!ok) fallas++;
      console.log(`${ok ? '✓' : '✗'} ${q} · ${(ms / 1000).toFixed(1)} s · ${r.quien}${r.cayo ? ' (Groq no contestó: ' + r.cayo + ')' : ''}${r.tok ? ' · ' + r.tok + ' tokens' : ''}\n    ${r.txt.replace(/\s+/g, ' ').slice(0, 170)}`);
      await p.waitForTimeout(modo === 'con' ? 62000 : 200); // con Groq: el plan gratis deja 8.000 tokens por minuto y cada pregunta usa ~6.000
    }
    // el look de ejemplo (la foto): CLIP en el navegador y, con Groq, la devolución escrita
    const t0 = Date.now();
    await p.evaluate(() => { as.hist = []; asPintar(); });
    await p.click('.ltejb >> text=Denim');
    try { await p.waitForFunction(() => as.hist.some(m => m.tipo === 'lectura' && !m.leyendo) && !as.ocupado && !as.hist.some(m => m.pend), null, { timeout: 120000 }); } catch (e) {}
    const r = await p.evaluate(() => { const m = as.hist.find(x => x.tipo === 'lectura'); return m ? { clip: (m.clip || []).map(a => a.n).join(', '), quien: m.r ? 'Groq' : 'reglas', cayo: m.cayo || '', txt: m.r ? m.r.conclusion : ([...document.querySelectorAll('#aschat .ltcic')].pop() || {}).innerText || '' } : null; });
    const ms = Date.now() - t0, ok = r && r.clip && r.txt && r.txt.trim().length > 10;
    if (!ok) fallas++;
    console.log(`${ok ? '✓' : '✗'} La foto de ejemplo (Denim) · ${(ms / 1000).toFixed(1)} s (incluye bajar el modelo de imágenes) · ${r ? r.quien : '—'}${r && r.cayo ? ' (Groq no contestó: ' + r.cayo + ')' : ''}\n    leyó: ${r ? r.clip : '—'} · ${r ? r.txt.replace(/\s+/g, ' ').slice(0, 140) : ''}`);
    await p.close();
  }
  console.log(E.length ? '\nerrores en la página: ' + E.join(' | ') : '\nsin errores en la página');
  console.log(fallas ? `${fallas} falla(s)` : 'todo respondió a tiempo');
  await b.close(); process.exit(fallas || E.length ? 1 : 0);
})();

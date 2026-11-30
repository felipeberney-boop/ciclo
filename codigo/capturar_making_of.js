// Las capturas «hoy» del making of (app/presentacion/capturas/*.webp), sacadas de la app de hoy (vuelta U, 29/11).
// Uso, desde la raíz del repo, con la app servida (cd app && python3 -m http.server 8000):
//   node codigo/capturar_making_of.js [http://localhost:8000/]
// Saca PNG a 1400×900 en la carpeta temporal del sistema y los pasa a .webp con Python (Pillow), como las demás capturas
// de la presentación. Los «antes» (Figma, 20/10, 27/10, 04/11, 10/11 y 16/11) no salen de acá: son versiones guardadas.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const BASE = process.argv[2] || 'http://localhost:8000/';
const TMP = path.join(os.tmpdir(), 'ciclo_making_of');
const DEST = path.join(__dirname, '..', 'app', 'presentacion', 'capturas');

(async () => {
  fs.mkdirSync(TMP, { recursive: true });
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const ctx = await b.newContext({ viewport: { width: 1400, height: 900 }, colorScheme: 'light' });
  const p = await ctx.newPage();
  if (!process.env.CON_GROQ) await ctx.route('**/api/preguntar', r => r.fulfill({ status: 503, contentType: 'application/json', body: '{"error":{"message":"bloqueado en la prueba"}}' })); // 30/11 (vuelta AC): las pruebas no gastan el cupo de Groq del proyecto (200.000 tokens por día); CON_GROQ=1 para usarlo
  const hechas = [];
  const foto = async n => { await p.mouse.move(2, 2); await p.waitForTimeout(1400); await p.screenshot({ path: path.join(TMP, n + '.png') }); hechas.push(n); console.log('·', n); };
  const hasta = async (sel, m = 70) => { await p.evaluate(([s, m]) => { const e = document.querySelector(s); window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - m); }, [sel, m]); await p.waitForTimeout(600); };
  const ir = async v => { await p.click(`#nav a[data-v="${v}"]`); await p.waitForTimeout(1500); };

  await p.goto(BASE, { waitUntil: 'load', timeout: 60000 }); await p.evaluate(() => localStorage.clear());
  await p.goto(BASE, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(2500);
  // el home, sin preguntas
  await foto('home_hoy');
  // «Crear tu proyecto»: todo en una pantalla
  await hasta('#crear');
  await p.fill('#inform input[id^=pn-]', 'Verano 27'); await p.fill('#inform input[id^=pe-]', 'demo@ejemplo.com');
  for (const t of ['Mujer', 'Para una marca', 'Fast fashion']) await p.click(`#inform .seg label:has-text("${t}")`);
  await hasta('#inform', 60); await foto('crear_hoy');
  await p.click('#inform button[type=submit]'); await p.waitForSelector('#v-radar:not([hidden]) #mctend .mcf'); await p.waitForTimeout(1500);
  // Mis ciclos: arriba (Gana / Pierde, «Cómo se lee») y las tarjetas
  await p.evaluate(() => window.scrollTo(0, 0)); await foto('misciclos_hoy');
  await p.evaluate(() => window.scrollTo(0, 1100)); await foto('tarjetas_hoy');
  // Diseñar: un pantalón largo, su corte y su material
  await ir('disenar');
  await p.click('#v-disenar .dzc-prenda[data-pr="pantalones"]'); await p.waitForTimeout(1200);
  await p.click('#v-disenar .dzc:not(.dzc-prenda) >> nth=0'); await p.waitForTimeout(1200); // el largo: Largo
  await p.evaluate(() => window.scrollTo(0, 0)); await foto('cortes_hoy');
  await p.click('#v-disenar .dzc:not(.dzc-prenda) >> nth=0'); await p.waitForTimeout(1200); // el corte: Wide leg
  await p.click('#v-disenar .dzc:not(.dzc-prenda) >> nth=0'); await p.waitForTimeout(1200); // el tiro: bajo
  await p.evaluate(() => window.scrollTo(0, 0)); await foto('materiales_hoy');
  // El brief: el encargo y el veredicto, jugado con la primera opción de cada paso
  await ir('mover'); await p.evaluate(() => window.scrollTo(0, 0)); await foto('brief_encargo');
  await p.click('#bfok'); await p.waitForTimeout(900);
  for (let i = 0; i < 8 && !(await p.$('#mv .bfnota')); i++) { await p.click('#mv [data-id] >> nth=0'); await p.waitForTimeout(900); }
  await p.evaluate(() => window.scrollTo(0, 0)); await foto('brief_veredicto');
  await b.close();

  // a .webp, con la misma calidad que el resto de la presentación
  const py = `import sys\nfrom PIL import Image\nfor n in sys.argv[3:]:\n    Image.open(f"{sys.argv[1]}/{n}.png").convert("RGB").save(f"{sys.argv[2]}/{n}.webp","WEBP",quality=72,method=6)`;
  execFileSync('python3', ['-c', py, TMP, DEST, ...hechas], { stdio: 'inherit' });
  console.log(`${hechas.length} capturas en ${DEST}`);
})();

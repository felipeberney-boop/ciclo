// Plan B sin red para la demo (vuelta T, 29/11): baja a app/fotos_offline/, a 480 px, las fotos de Vogue que muestran las
// pantallas de la demo. Con ?offline=1 la app las toma de ahí (si el archivo está) en lugar de pedirlas a Vogue.
//
// Uso, desde la raíz del repo:   node codigo/bajar_fotos_offline.js
//   --contar     sólo dice cuántas son, sin bajar nada
// Después, sin red:              cd app && python3 -m http.server 8000   →   http://localhost:8000/?offline=1
//
// Qué fotos: todas las de Vogue que nombra app/index.html, las que arma vogueFoto() y las cinco del home, escritas en el
// HTML. Salen de DIS (tarjetas de Mis ciclos, Explorar y la ficha), FOTO_ATR (Diseñar), GATE_FOTOS (fotos por público y
// por categoría, que la app todavía usa), los briefs y el archivo de El brief, y el home: es todo lo que recorre
// codigo/capturar_recorrido.js. Además, la pared de Acerca de: elige sus looks de app/clip/looks.json con una semilla
// fija (siempre los primeros n de la misma secuencia, n según la pantalla, 340 en 1440×900), así que se bajan los primeros
// 600, a 160 px. Y los cinco looks de ejemplo de Preguntar («O probá con un look de pasarela», índices fijos en QEJ).
// Quedan afuera los otros looks de Preguntar (los parecidos a una foto que sube la persona): sin red,
// esas respuestas salen sin fotos.
//
// La carpeta app/fotos_offline/ está en .gitignore: son fotos de Vogue y no se publican. Ojo: el deploy de Netlify sube
// la carpeta app/ desde el disco, sin mirar .gitignore; antes de publicar en Netlify, borrarla o moverla.
// Sin dependencias: Node 18 o más (fetch).
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const APP = path.join(RAIZ, 'app');
const DEST = path.join(APP, 'fotos_offline');
const ANCHO = 480, ANCHO_PARED = 160, N_PARED = 600;
const CLAVE = /[0-9a-f]{24}\/[A-Za-z0-9_.\-]+?\.jpe?g/gi;

// las claves «id/archivo.jpg» de las fotos de la demo, sacadas del index.html
function clavesDemo() {
  const s = fs.readFileSync(path.join(APP, 'index.html'), 'utf8');
  // de dónde sale cada una: la última «const X=» o «let X=» antes de su primera aparición (sólo para el resumen)
  const decl = [...s.matchAll(/\n(?:const|let) ([A-Za-z_$][\w$]*)=/g)].map(m => [m.index, m[1]]);
  const origen = i => { let n = 'html'; for (const [j, x] of decl) { if (j > i) break; n = x; } return n; };
  const C = new Map();
  for (const m of s.matchAll(CLAVE)) if (!C.has(m[0])) C.set(m[0], origen(m.index));
  const home = /https:\/\/assets\.vogue\.com\/photos\/([0-9a-f]{24})\/master\/[^/]+\/([^"'?\s]+\.jpe?g)/gi;
  for (const m of s.matchAll(home)) { const k = m[1] + '/' + m[2]; if (!C.has(k)) C.set(k, 'home'); }
  // la pared de Acerca de: la misma cuenta que acercaPared() en index.html (r=7, r=(r*1103515245+12345) mod 2^31)
  const L = JSON.parse(fs.readFileSync(path.join(APP, 'clip', 'looks.json'), 'utf8'));
  let r = 7; for (let i = 0; i < N_PARED; i++) { r = (r * 1103515245 + 12345) % 2147483648; const k = L.f[r % L.n]; if (k && !C.has(k)) C.set(k, 'pared'); }
  const q = s.match(/\nconst QEJ=(\{[^}]*\});/); // los ejemplos de Preguntar
  if (q) for (const i of Object.values(JSON.parse(q[1]))) { const k = L.f[i]; if (k && !C.has(k)) C.set(k, 'preguntar'); }
  return C;
}
const url = (k, w = ANCHO) => { const i = k.indexOf('/'); return `https://assets.vogue.com/photos/${k.slice(0, i)}/master/w_${w},c_limit/${k.slice(i + 1)}`; };
const archivo = k => path.join(DEST, k.replace('/', '__'));

async function bajar(k, w) {
  if (fs.existsSync(archivo(k)) && fs.statSync(archivo(k)).size > 0) return 'ya';
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const r = await fetch(url(k, w), { headers: { 'User-Agent': 'ciclo-demo-offline' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      fs.writeFileSync(archivo(k), Buffer.from(await r.arrayBuffer()));
      return 'ok';
    } catch (e) { if (intento === 3) return 'falla: ' + e.message; await new Promise(z => setTimeout(z, 800 * intento)); }
  }
}

async function main() {
  const C = clavesDemo(), K = [...C.keys()];
  const por = {}; for (const n of C.values()) por[n] = (por[n] || 0) + 1;
  console.log(`${K.length} fotos de la demo · ` + Object.entries(por).map(([n, c]) => `${n} ${c}`).join(' · '));
  if (process.argv.includes('--contar')) return;
  fs.mkdirSync(DEST, { recursive: true });
  const res = { ok: 0, ya: 0, falla: [] }; let sig = 0;
  const trabajador = async () => {
    while (sig < K.length) {
      const k = K[sig++], r = await bajar(k, C.get(k) === 'pared' ? ANCHO_PARED : ANCHO);
      if (r === 'ok') res.ok++; else if (r === 'ya') res.ya++; else res.falla.push(k + ' · ' + r);
      const n = res.ok + res.ya + res.falla.length; if (n % 50 === 0) console.log(`  ${n} de ${K.length}`);
    }
  };
  await Promise.all(Array.from({ length: 6 }, trabajador));
  // el índice: lo que está de verdad en la carpeta; la app usa sólo eso y el resto lo sigue pidiendo a Vogue
  const hay = K.filter(k => fs.existsSync(archivo(k)) && fs.statSync(archivo(k)).size > 0);
  fs.writeFileSync(path.join(DEST, 'indice.json'), JSON.stringify(hay));
  const mb = hay.reduce((a, k) => a + fs.statSync(archivo(k)).size, 0) / 1048576;
  console.log(`bajadas ${res.ok} · ya estaban ${res.ya} · fallaron ${res.falla.length} · en la carpeta ${hay.length} (${mb.toFixed(1)} MB)`);
  res.falla.slice(0, 20).forEach(f => console.log('  ' + f));
  console.log('Listo. Sin red: cd app && python3 -m http.server 8000  →  http://localhost:8000/?offline=1');
}

if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { clavesDemo, url };

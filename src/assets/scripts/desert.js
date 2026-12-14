import { THREE as T } from './three-lib.js';
// Puente, pueblo, ferrocarril y alrededores. Coordenadas sin escalar; z0 es la calle principal.
export function buildDesert(scene, { box, add, solid, rects, half, K, z0 }) {
  const D0 = half + 110, D1 = half + 520;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const floor = (x1, x2, d, y, c, v = 0, map = true) => { box((x1 + x2) / 2, y, z0 + v, x2 - x1, .2, d, c); if (map) rects.push([x1, z0 + v - d / 2, x2 - x1, d, c]); };
  const block = (x, v, y, w, h, d, c) => { box(x, y, z0 + v, w, h, d, c); solid(x, z0 + v, w, d); rects.push([x - w / 2, z0 + v - d / 2, w, d, c]); };
  const post = (x, v, h, c = '#6b3a20', y = h / 2) => box(x, y, z0 + v, .7, h, .7, c);
  [['#9cbc58', 30, 40], ['#c3bd62', 40, 50]].forEach(([c, a, b]) => floor(half + a, half + b, 460, -.17, c));
  floor(half + 50, half + 95, 900, -.16, '#3f9fd0'); floor(half + 95, D0, 460, -.14, '#f0d49a'); floor(D0, D1 + 20, 460, -.13, '#e2a356');
  floor(half - 2, D0 + 4, 14, -.11, '#454a66');
  for (const v of [0, -90, 90]) floor(D0, D1 - 14, v ? 14 : 30, -.105, '#cf8f48', v);
  for (let x = half; x < D0; x += 5) { box(x, -.01, z0, 2.4, .05, .35, '#ffe08a'); for (const s of [-7, 7]) post(x, s, 2, '#c2483f', 1.2); }
  for (const s of [-7, 7]) box((half + D0) / 2, 2.3, z0 + s, D0 - half, .4, .9, '#d9584a');
  const red = new T.MeshLambertMaterial({ color: '#d9584a' }), bar = new T.BoxGeometry();
  const cable = (x1, y1, x2, y2, v) => {
    const m = new T.Mesh(bar, red); m.scale.set(Math.hypot(x2 - x1, y2 - y1) * K, .6 * K, .6 * K);
    m.position.set((x1 + x2) / 2 * K, (y1 + y2) / 2 * K, (z0 + v) * K); m.rotation.z = Math.atan2(y2 - y1, x2 - x1); m.castShadow = true; scene.add(m);
  };
  const t1 = half + 52, t2 = half + 93, mid = (t1 + t2) / 2;
  // Altura del cable principal en cada punto
  const height = x => x < t1 ? 2.3 + 15.7 * ((x - half) / (t1 - half)) ** 2 : x > t2 ? 2.3 + 15.7 * ((D0 - x) / (D0 - t2)) ** 2 : 6 + 12 * ((x - mid) / (mid - t1)) ** 2;
  for (const v of [-8, 8]) {
    const cuts = [];
    for (let x = half; x < D0; x += 5) cuts.push(x);
    cuts.push(t1, t2, D0); cuts.sort((a, b) => a - b);
    cuts.slice(1).forEach((x, i) => { cable(cuts[i], height(cuts[i]), x, height(x), v); box(x, height(x) / 2, z0 + v, .25, height(x), .25, '#b83f36'); });
    box((half + D0) / 2, .6, z0 + v, D0 - half, .5, .5, '#d9584a');
  }
  for (const x of [t1, t2]) { box(x, 18.4, z0, 2.4, 1.6, 18.4, '#d9584a'); box(x, 13.5, z0, 1.4, 1, 16, '#b83f36'); for (const v of [-8, 8]) box(x, 19.6, z0 + v, 2.8, 1, 2.8, '#8e2f2a'); }
  for (const x of [half + 52, half + 93]) for (const s of [-8, 8]) { box(x, 9, z0 + s, 2, 18, 2, '#d9584a'); solid(x, z0 + s, 2, 2); }
  const sign = (text, x, y, v, turn) => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d');
    g.fillStyle = '#5a2414'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#ffd36a'; g.font = '800 36px Georgia'; g.textAlign = 'center'; g.fillText(text, 128, 45);
    const m = new T.Mesh(new T.PlaneGeometry(11 * K, 2.8 * K), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c) })); m.position.set(x * K, y * K, (z0 + v) * K); m.rotation.y = turn; scene.add(m);
  };
  sign('DESIERTO', D0 + 4, 9, -9, -Math.PI / 2); post(D0 + 4.4, -9, 9); solid(D0 + 4.4, z0 - 9, 1, 1);
  // face: hacia dónde mira la fachada (+1 o -1 en z)
  const house = (name, x, v, face, style, c) => {
    const h = style === 'alto' ? 14 : style === 'adobe' ? 7 : 10, f = v + face * 7;
    block(x, v, h / 2, 22, h, 14, c);
    if (style === 'adobe') for (let k = -9; k <= 9; k += 4.5) box(x + k, h - 1, z0 + f + face, .8, .8, 2.4, '#6b3a20');
    else if (style === 'granero') add('roof', x, h + 4, z0 + v, 25, 8, 17, '#7c2f22');
    else { box(x, h + 1.5, z0 + f, 16, 3, 1, c); box(x, h + .2, z0 + f, 23, .6, 1.6, '#5a2c18'); }
    if (name) sign(name, x, style === 'granero' || style === 'adobe' ? 5.8 : h + 1.5, f + face * .7, face > 0 ? 0 : Math.PI);
    if (style !== 'granero') { box(x, 5.2, z0 + f + face * 2, 23, .5, 5, '#6b3a20'); for (const k of [-10.5, -3.5, 3.5, 10.5]) post(x + k, f + face * 4, 5); }
    if (style === 'alto') { box(x, 8, z0 + f + face * 4, 23, .3, .3, '#e9c58a'); for (let k = -10; k <= 10; k += 2.5) post(x + k, f + face * 4, 2.6, '#e9c58a', 6.7); }
    box(x, 2.2, z0 + f + face * .1, style === 'granero' ? 9 : 3.4, 4.4, .3, '#3a1c10');
    for (const k of [-7.5, 7.5]) for (const y of h > 10 ? [3, 10] : [3]) { box(x + k, y, z0 + f + face * .1, 4, 3.4, .2, '#6b3a20'); add('glow', x + k, y, z0 + f + face * .25, 3, 2.6, .1, '#ffd978'); }
  };
  const wood = ['#a55a2a', '#b97a3c', '#d8ad6a', '#8c4a2c', '#9b3f34', '#5f7f7a'];
  const main = ['SALOON', 'SHERIFF', 'BANCO', 'HOTEL', 'TIENDA', 'ESTABLO', 'CORREO', 'BARBERO', 'HERRERÍA', 'DOCTOR', 'FONDA', 'SASTRE', 'TELÉGRAFO', 'MUSEO', 'PANADERÍA', 'JOYERÍA', 'TEATRO', 'CÁRCEL'];
  main.forEach((name, i) => house(name, D0 + 32 + (i >> 1) * 40, i % 2 ? 30 : -30, i % 2 ? -1 : 1, i % 5 === 0 || name === 'HOTEL' ? 'alto' : 'bajo', wood[i % 6]));
  for (let i = 0; i < 18; i++) {
    const x = D0 + 32 + (i >> 1) * 40, s = i % 2 ? 1 : -1;
    if (i === 8) { // iglesia con campanario
      block(x, -66, 6, 18, 12, 14, '#f3ead8'); add('roof', x, 16, z0 - 66, 21, 8, 17, '#8a3b2c'); block(x, -76, 11, 7, 22, 7, '#f3ead8'); add('roof', x, 26, z0 - 76, 10, 8, 10, '#8a3b2c');
      box(x, 33, z0 - 76, .6, 6, .6, '#5a2c18'); box(x, 34, z0 - 76, 3, .6, .6, '#5a2c18'); add('ball', x, 19, z0 - 72, 3, 3, 3, '#ffc94d'); continue;
    }
    const style = ['adobe', 'granero', 'adobe', 'bajo'][i % 4];
    house(style === 'granero' ? 'GRANERO' : i % 4 === 3 ? 'CANTINA' : '', x, s * 66, s, style, style === 'adobe' ? ['#d99562', '#c9784f', '#e5b27a'][i % 3] : wood[(i + 2) % 6]);
  }
  // Torres de agua, pozos petroleros
  for (const [x, v] of [[D0 + 14, -115], [D0 + 394, 66]]) { for (const a of [-4, 4]) for (const b of [-4, 4]) post(x + a, v + b, 14); add('cyl', x, 18, z0 + v, 12, 9, 12, '#a5672f'); add('roof', x, 25, z0 + v, 14, 5, 14, '#6b3a20'); solid(x, z0 + v, 10, 10); }
  for (const x of [D0 + 250, D0 + 285]) { for (let y = 0; y < 8; y++) box(x, 1.5 + y * 3, z0 + 112, 9 - y, .5, 9 - y, '#3a2a22'); for (const a of [-1, 1]) for (const b of [-1, 1]) post(x + a * 2.5, 112 + b * 2.5, 24, '#4a3326'); solid(x, z0 + 112, 8, 8); }
  // Rancho con corral
  for (let k = 0; k <= 60; k += 5) for (const v of [-115, -165]) post(D0 + 50 + k, v, 2.5); for (let v = -165; v <= -115; v += 5) for (const x of [D0 + 50, D0 + 110]) post(x, v, 2.5);
  for (const [x, v, w, d] of [[80, -165, 60, .7], [50, -140, .7, 50], [110, -140, .7, 50]]) { box(D0 + x, 2, z0 + v, w, .4, d, '#8a5a34'); solid(D0 + x, z0 + v, w, d); }
  for (let i = 0; i < 9; i++) block(D0 + 60 + (i % 3) * 5, -155 + (i / 3 | 0) * 5, 1.5, 4, 3, 4, '#e8c24a');
  // Oasis con palmeras
  add('cyl', D0 + 205, .25, z0 - 140, 36, .3, 36, '#7fc96a'); add('cyl', D0 + 205, .45, z0 - 140, 26, .3, 26, '#46b9e6'); solid(D0 + 205, z0 - 140, 20, 20);
  for (let i = 0; i < 9; i++) { const a = i * .7, x = D0 + 205 + Math.cos(a) * 17, v = -140 + Math.sin(a) * 17; post(x, v, 11, '#8a5a2a'); for (let k = 0; k < 3; k++) box(x, 11.2 + k * .3, z0 + v, 9 - k * 2, .5, 1.6, '#3fae5a'); box(x, 11.5, z0 + v, 1.6, .5, 8, '#46c266'); solid(x, z0 + v, .8, .8); }
  // Campamento
  for (let i = 0; i < 5; i++) { const a = i * 1.256, x = D0 + 320 + Math.cos(a) * 22, v = -140 + Math.sin(a) * 22; add('roof', x, 6, z0 + v, 11, 12, 11, ['#f1dfc0', '#e7c79a', '#d9a878'][i % 3]); box(x, 2, z0 + v + 4, 2.4, 4, .4, '#6b3a20'); solid(x, z0 + v, 6, 6); }
  add('glow', D0 + 320, 1.4, z0 - 140, 2, 2.6, 2, '#ff9b2f'); add('glow', D0 + 320, 2.8, z0 - 140, 1, 1.8, 1, '#ffe066'); for (const a of [-2, 2]) box(D0 + 320 + a, .6, z0 - 140, 1, .8, 4, '#5a2c18');
  // Estación y vías
  house('ESTACIÓN', D0 + 150, 118, 1, 'bajo', '#9b3f34'); box(D0 + 150, -.03, z0 + 134, 50, .1, 8, '#8a5a34');
  for (let x = D0; x < D1; x += 4) box(x, 0, z0 + 146, 1.2, .1, 8, '#5a3a28'); for (const v of [143.5, 148.5]) box((D0 + D1) / 2, .1, z0 + v, D1 - D0, .1, .4, '#55586a');
  // Mina al final de la calle
  const mx = D1 + 8; block(mx, 0, 14, 40, 28, 70, '#a34828'); box(mx - 4, 31, z0, 28, 8, 50, '#b9552c');
  box(mx - 20.2, 5, z0, .4, 10, 12, '#1c0f0a'); for (const s of [-7, 7]) post(mx - 21, s, 11); box(mx - 21, 11.4, z0, 1, 1.2, 16, '#6b3a20'); sign('MINA', mx - 22, 14.5, 0, -Math.PI / 2);
  for (let i = 0; i < 12; i++) add('ball', mx - 25 + rnd(-3, 3), .8, z0 + 14 + rnd(-4, 4), 1.6, 1.6, 1.6, '#ffd23f');
  // Cactus y mesetas
  for (let i = 0; i < 160; i++) {
    const x = rnd(D0 + 8, D1), v = (i % 2 ? 1 : -1) * rnd(178, 215), h = rnd(4, 9), z = z0 + v;
    box(x, h / 2, z, 1.4, h, 1.4, '#3f8a45'); box(x + 1.4, h * .55, z, 1.8, .9, .9, '#3f8a45'); box(x + 2, h * .72, z, .9, h * .35, .9, '#4c9c50');
  }
  for (let i = 0; i < 30; i++) { const x = D0 + 20 + i * 13.3, v = [-100, 100, -46, 46][i % 4]; if (Math.abs((x - D0 - 12) % 40 - 20) > 10) continue; box(x, 2.5, z0 + v, 1.2, 5, 1.2, '#3f8a45'); box(x + 1, 3, z0 + v, 1.4, .8, .8, '#4c9c50'); solid(x, z0 + v, 1.2, 1.2); }
  const mesa = (x, v, w, n) => { for (let j = 0; j < n; j++) box(x, 4 + j * 8, z0 + v, w - j * w / (n + 2), 8, w * .7 - j * 3, ['#b9552c', '#d2702f', '#a34828'][j % 3]); };
  for (let i = 0; i < 11; i++) for (const s of [-1, 1]) mesa(D0 + 20 + i * 40, s * 250, rnd(32, 52), 3 + (i + s + 5) % 4);
  mesa(D1 + 60, -130, 60, 7); mesa(D1 + 60, 130, 70, 8);
  // Tren en movimiento
  const train = new T.Group(), hit = [0, 0, 0, 0], geo = new T.BoxGeometry();
  const piece = (w, h, d, x, y, z, c) => { const m = new T.Mesh(geo, new T.MeshLambertMaterial({ color: c })); m.scale.set(w * K, h * K, d * K); m.position.set(x * K, y * K, z * K); m.castShadow = true; train.add(m); };
  piece(14, 5, 6, 0, 4, 0, '#22222e'); piece(5, 8, 6.4, -6, 5.5, 0, '#8e1f1c'); piece(2, 4, 2, 4, 8, 0, '#15121f');
  for (let i = 1; i <= 3; i++) piece(13, 5, 6, -i * 15 - 2, 4, 0, ['#a5672f', '#5f7f7a', '#9b3f34'][i - 1]);
  for (let x = -52; x <= 5; x += 5) piece(2.4, 2, 6.6, x, 1.4, 0, '#55586a');
  train.position.set(D0 * K, -.55, (z0 + 146) * K); scene.add(train);
  let added = false;
  return { D0, D1, update(dt, colliders) {
    if (!added) { colliders.push(hit); added = true; }
    const p = train.position; if ((p.x += 22 * dt) > (D1 + 60) * K) p.x = D0 * K;
    hit[0] = p.x - 54 * K; hit[1] = p.z - 3.5 * K; hit[2] = p.x + 7 * K; hit[3] = p.z + 3.5 * K;
    train.visible = true;
  } };
}

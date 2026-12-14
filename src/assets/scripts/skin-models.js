// Modelos 3D de las skins. Hoy: visor "crupier" (visera verde translúcida con banda blanca).
import { THREE } from './three-lib.js';

const solid = (color) => new THREE.MeshLambertMaterial({ color });
const glass = () => new THREE.MeshLambertMaterial({ color: '#2fd66b', emissive: '#0c5a2a', transparent: true, opacity: 0.74, depthWrite: false, side: THREE.DoubleSide });

function box(parent, w, h, d, x, y, z, m) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

/** Ajuste por personaje, en coordenadas locales de la cabeza (vóxel):
 *  y = altura de la banda, w/d = ancho/fondo de la cabeza a rodear, cz = centro en z, h = grosor de la banda. */
export const HEAD_FIT = {
  oveja:   { y: 0.78, w: 1.68, d: 1.58, cz: 0.05, h: 0.26 },
  perro:   { y: 0.58, w: 1.72, d: 1.62, cz: 0.10, h: 0.26 },
  gato:    { y: 0.45, w: 1.82, d: 1.50, cz: 0.05, h: 0.24 },
  borrego: { y: 0.80, w: 1.70, d: 1.40, cz: 0.00, h: 0.26 },
  vaca:    { y: 0.66, w: 1.64, d: 1.46, cz: 0.00, h: 0.26 },
  zorro:   { y: 0.72, w: 1.98, d: 1.78, cz: 0.15, h: 0.26 },
  jirafa:  { y: 0.4, w: 1.3, d: 1.24, cz: 0.15, h: 0.24 },
  cerdo:   { y: 0.66, w: 1.7, d: 1.4, cz: 0.00, h: 0.26 },
};

/** Visor crupier: banda blanca alrededor de la frente + visera verde translúcida con borde blanco. */
export function buildVisor(fit) {
  const g = new THREE.Group();
  const { y, w, d, cz, h } = fit;
  const white = solid('#f6f5ef'), shade = solid('#dcdad0');
  const t = 0.16;
  box(g, w, h, t, 0, y, cz + d / 2, white);                 // frente
  box(g, w, h, t, 0, y, cz - d / 2, shade);                 // nuca
  box(g, t, h, d, -w / 2, y, cz, shade);                    // lados
  box(g, t, h, d, w / 2, y, cz, shade);
  box(g, w - 0.1, 0.07, t * 0.8, 0, y + h / 2 + 0.03, cz + d / 2, white); // ribete superior
  // Visera: filas escalonadas que se estrechan para dar forma redondeada
  const brim = new THREE.Group();
  brim.position.set(0, y - h / 2 + 0.04, cz + d / 2 + t / 2);
  brim.rotation.x = 0.3;
  g.add(brim);
  const rows = [[w + 0.2, 0.35], [w + 0.2, 0.35], [w - 0.15, 0.3], [w - 0.7, 0.25]];
  let z = 0;
  rows.forEach(([rw, rd], i) => {
    const cz2 = z + rd / 2;
    box(brim, rw, 0.07, rd, 0, 0, cz2, glass());
    box(brim, 0.1, 0.11, rd, -rw / 2, 0, cz2, white);      // ribete lateral
    box(brim, 0.1, 0.11, rd, rw / 2, 0, cz2, white);
    z += rd;
  });
  const last = rows[rows.length - 1];
  box(brim, last[0] + 0.1, 0.11, 0.1, 0, 0, z, white);       // ribete frontal
  box(brim, (rows[0][0]), 0.11, 0.08, 0, 0, 0.02, white);    // unión con la banda
  g.userData.skin = 'crupier';
  return g;
}

export function buildSkin(skinId, charId, headBox = null) {
  if (skinId === 'crupier') return buildVisor(HEAD_FIT[charId] || HEAD_FIT.oveja);
  if (skinId === 'real') return buildCrown(HEAD_FIT[charId] || HEAD_FIT.oveja);
  if (skinId === 'chef') return buildChefHat(HEAD_FIT[charId] || HEAD_FIT.oveja);
  if (skinId === 'pirata') return buildPirateHead(HEAD_FIT[charId] || HEAD_FIT.oveja, charId);
  if (skinId === 'mago') return buildWizardHat(HEAD_FIT[charId] || HEAD_FIT.oveja);
  if (skinId === 'fortuna') return buildHalo(HEAD_FIT[charId] || HEAD_FIT.oveja);
  if (skinId === 'fuego') return buildFireGodHead(HEAD_FIT[charId] || HEAD_FIT.oveja);
  if (skinId === 'trueno') return buildStormHead(HEAD_FIT[charId] || HEAD_FIT.oveja);
  if (skinId === 'astronauta') return buildHelmet(HEAD_FIT[charId] || HEAD_FIT.oveja, headBox);
  if (skinId === 'cumple') return buildPartyHead(HEAD_FIT[charId] || HEAD_FIT.oveja, charId);
  if (skinId === 'disco') return buildDiscoHead(HEAD_FIT[charId] || HEAD_FIT.oveja, charId);
  if (skinId === 'vaquero') return buildCowboy(HEAD_FIT[charId] || HEAD_FIT.oveja, charId);
  if (skinId === 'navidad') return buildSantaHat(HEAD_FIT[charId] || HEAD_FIT.oveja);
  if (skinId === 'cempasuchil') return buildMarigoldCrown(HEAD_FIT[charId] || HEAD_FIT.oveja);
  if (skinId === 'catrin') return buildCatrinHat(HEAD_FIT[charId] || HEAD_FIT.oveja, charId);
  if (skinId === 'catrina') return buildCatrinaHat(HEAD_FIT[charId] || HEAD_FIT.oveja, charId);
  if (skinId === 'alebrije') return buildAlebrijeHead(HEAD_FIT[charId] || HEAD_FIT.oveja);
  if (skinId === 'mictlan') return buildMictlanHead(HEAD_FIT[charId] || HEAD_FIT.oveja);
  if (skinId === 'caballero') return buildKnightHead(HEAD_FIT[charId] || HEAD_FIT.oveja);
  return null;
}

/** Piezas de cuerpo de la skin (capa, cetro), en coordenadas del modelo vóxel. Null si la skin solo lleva cabeza. */
export function buildSkinBody(skinId, charId) {
  if (skinId === 'real') return buildRoyalBody(charId);
  if (skinId === 'pirata') return buildPirateBody(charId);
  if (skinId === 'mago') return buildWizardBody(charId);
  if (skinId === 'fortuna') return buildFortuneBody(charId);
  if (skinId === 'fuego') return buildFireGodBody(charId);
  if (skinId === 'trueno') return buildStormBody(charId);
  if (skinId === 'astronauta') return buildAstronautBody(charId);
  if (skinId === 'disco') return buildDiscoBody(charId);
  if (skinId === 'catrina') return buildCatrinaBody(charId);
  if (skinId === 'catrin') return buildCatrinBody(charId);
  if (skinId === 'alebrije') return buildAlebrijeBody(charId);
  if (skinId === 'mictlan') return buildMictlanBody(charId);
  if (skinId === 'caballero') return buildKnightBody(charId);
  return null;
}

/* ======================= Skin "real" (Épica): corona, cetro y capa ======================= */
const GOLD = '#ffc928', GOLD2 = '#d99a0b', RED = '#c4122f', RED2 = '#8f0c22', ERMINE = '#f6f5ef', SPOT = '#1a1a26';
const goldMat = (c = GOLD) => new THREE.MeshLambertMaterial({ color: c, emissive: '#5a3a00' });

/** Palos de la baraja como vóxeles (filas de una cuadrícula 6×N). */
const SUITS = {
  heart:   { c: '#ff3b5c', rows: ['XX..XX', 'XXXXXX', 'XXXXXX', '.XXXX.', '..XX..'] },
  diamond: { c: '#ff9a1f', rows: ['..XX..', '.XXXX.', 'XXXXXX', 'XXXXXX', '.XXXX.', '..XX..'] },
  club:    { c: '#2ee07a', rows: ['..XX..', '..XX..', 'XXXXXX', 'XXXXXX', '..XX..', '.XXXX.'] },
  spade:   { c: '#5aa8ff', rows: ['..XX..', '.XXXX.', 'XXXXXX', 'XXXXXX', '..XX..', '.XXXX.'] },
};
function suitJewel(kind, size, depth = 0.1) {
  const { c, rows } = SUITS[kind];
  const g = new THREE.Group();
  const m = new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: 0.35 });
  const cell = size / 6;
  rows.forEach((row, r) => {
    let x = 0;
    while (x < row.length) {
      if (row[x] !== 'X') { x++; continue; }
      let e = x; while (e < row.length && row[e] === 'X') e++;
      box(g, (e - x) * cell, cell, depth, ((x + e) / 2 - 3) * cell, (rows.length / 2 - r - 0.5) * cell, 0, m);
      x = e;
    }
  });
  return g;
}

/** Corona dorada rodeando la cabeza; las joyas del frente son los cuatro palos. */
export function buildCrown(fit) {
  const g = new THREE.Group();
  const { w, d, cz } = fit;
  const y = fit.y + 0.12, bh = 0.26, t = 0.16;
  const W = w + 0.12, D = d + 0.12;
  const gold = goldMat(), gold2 = goldMat(GOLD2);
  box(g, W, bh, t, 0, y, cz + D / 2, gold);
  box(g, W, bh, t, 0, y, cz - D / 2, gold2);
  box(g, t, bh, D, -W / 2, y, cz, gold2);
  box(g, t, bh, D, W / 2, y, cz, gold2);
  box(g, W - 0.2, 0.12, D - 0.2, 0, y + bh / 2 - 0.02, cz, solid(RED));          // cojín rojo
  box(g, W + 0.06, 0.06, t + 0.04, 0, y - bh / 2 + 0.02, cz + D / 2, gold2);      // ribete
  // Puntas escalonadas
  const tooth = (x, z, big, rotY = 0) => {
    const tg = new THREE.Group();
    tg.position.set(x, y + bh / 2, z);
    tg.rotation.y = rotY;
    box(tg, 0.4, 0.14, t, 0, 0.07, 0, gold);
    box(tg, 0.26, 0.14 * big, t, 0, 0.14 + 0.07 * big, 0, gold);
    box(tg, 0.1, 0.1, 0.1, 0, 0.3 + 0.14 * big - 0.02, 0, solid('#ffffff'));
    g.add(tg);
  };
  const fz = cz + D / 2, bz = cz - D / 2;
  tooth(-W / 2 + 0.25, fz, 1); tooth(0, fz, 1.5); tooth(W / 2 - 0.25, fz, 1);
  tooth(0, bz, 1.3);
  tooth(-W / 2, cz, 1.1, Math.PI / 2); tooth(W / 2, cz, 1.1, Math.PI / 2);
  // Palos al frente
  ['heart', 'diamond', 'club', 'spade'].forEach((k, i) => {
    const j = suitJewel(k, 0.3, 0.1);
    j.position.set((i - 1.5) * (W - 0.3) / 3, y, fz + t / 2 + 0.03);
    g.add(j);
  });
  g.userData.skin = 'real';
  return g;
}

/** Dado con puntos, apoyado sobre una esquina. */
function buildDie(size) {
  const g = new THREE.Group();
  box(g, size, size, size, 0, 0, 0, solid('#fbfaf5'));
  const pm = solid('#c4122f'), k = size * 0.26, ps = size * 0.17, o = size / 2 + 0.01;
  const L = { 1: [[0, 0]], 2: [[-1, 1], [1, -1]], 3: [[-1, 1], [0, 0], [1, -1]], 4: [[-1, 1], [1, 1], [-1, -1], [1, -1]], 5: [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]], 6: [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]] };
  const faces = [[1, 'z', 1], [6, 'z', -1], [2, 'x', 1], [5, 'x', -1], [3, 'y', 1], [4, 'y', -1]];
  for (const [n, ax, sg] of faces) {
    for (const [a, b] of L[n]) {
      const dim = { x: [0.04, ps, ps], y: [ps, 0.04, ps], z: [ps, ps, 0.04] }[ax];
      const pos = { x: [sg * o, b * k, a * k], y: [a * k, sg * o, b * k], z: [a * k, b * k, sg * o] }[ax];
      box(g, dim[0], dim[1], dim[2], pos[0], pos[1], pos[2], pm);
    }
  }
  return g;
}

/** Cetro dorado con anillos y un dado en la punta en lugar de esfera. */
function buildScepter(x, z, top) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const gold = goldMat(), gold2 = goldMat(GOLD2);
  box(g, 0.2, top, 0.2, 0, top / 2, 0, gold);
  [0.25, top * 0.5, top - 0.45].forEach((yy) => box(g, 0.34, 0.14, 0.34, 0, yy, 0, gold2));
  box(g, 0.5, 0.16, 0.5, 0, top - 0.1, 0, gold2);
  // Garras que sujetan el dado
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(g, 0.1, 0.34, 0.1, sx * 0.24, top + 0.1, sz * 0.24, gold);
  const die = new THREE.Group();
  die.position.set(0, top + 0.55, 0);
  die.rotation.set(Math.PI / 5, Math.PI / 4, 0, 'YXZ');
  die.add(buildDie(0.62));
  g.add(die);
  return g;
}

/* ======================= Skin "chef" (Rara): gorro de cocinero ======================= */
export function buildChefHat(fit) {
  const g = new THREE.Group();
  const { w, d, cz } = fit;
  const y = fit.y + 0.1;
  const lit = (c) => new THREE.MeshLambertMaterial({ color: c, emissive: '#7a8094' });
  const white = lit('#ffffff'), shade = lit('#e4e8f2'), line = lit('#cfd5e6');
  const bw = w + 0.05, bd = d + 0.05;
  box(g, bw, 0.4, bd, 0, y, cz, shade);                                   // banda
  box(g, bw + 0.04, 0.06, bd + 0.04, 0, y - 0.18, cz, line);
  // Cuerpo plisado
  box(g, bw - 0.1, 0.5, bd - 0.1, 0, y + 0.43, cz, white);
  for (const sx of [-0.5, -0.17, 0.17, 0.5]) box(g, 0.05, 0.5, bd - 0.06, sx * (bw - 0.1), y + 0.43, cz, line);
  // Hongo superior (más ancho que la banda)
  box(g, bw + 0.3, 0.55, bd + 0.3, 0, y + 0.95, cz, white);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(g, 0.34, 0.5, 0.34, sx * (bw + 0.2) / 2, y + 1.02, cz + sz * (bd + 0.2) / 2, shade);
  box(g, bw - 0.1, 0.3, bd - 0.1, 0, y + 1.35, cz, white);
  box(g, 0.5, 0.2, 0.5, 0.1, y + 1.55, cz - 0.1, shade);
  g.userData.skin = 'chef';
  return g;
}

/* ======================= Skin "pirata" (Ultra rara): sombrero, parche, loro y sable ======================= */
// Ojo (en coordenadas de la cabeza) y caja de la cabeza a la altura de los ojos, por personaje.
const EYE = {
  oveja:   { x: 0.38, y: 0.12, z: 0.88, front: true,  w: 1.36, d: 1.3, cz: 0.25 },
  perro:   { x: 0.42, y: 0.22, z: 0.86, front: true,  w: 1.66, d: 1.56, cz: 0.1 },
  gato:    { x: 0.44, y: 0.14, z: 0.76, front: true,  w: 1.56, d: 1.4, cz: 0.1 },
  borrego: { x: 0.76, y: 0.1,  z: 0.4,  front: false, w: 1.5, d: 1.6, cz: 0.25 },
  vaca:    { x: 0.76, y: 0.18, z: 0.35, front: false, w: 1.5, d: 1.6, cz: 0.25 },
  zorro:   { x: 0.55, y: 0.26, z: 1.01, front: true,  w: 1.9, d: 1.7, cz: 0.15 },
  jirafa:  { x: 0.5, y: 0.16, z: 0.76, front: true,  w: 1.25, d: 1.2, cz: 0.15 },
  cerdo:   { x: 0.8, y: 0.2, z: 0.4, front: false, w: 1.5, d: 1.5, cz: 0.2 },
};
const SKULL = ['.XXX.', 'XXXXX', 'X.X.X', 'XXXXX', '.X.X.'];

function buildPirateHead(fit, charId) {
  const g = new THREE.Group();
  const e = EYE[charId] || EYE.oveja;
  const black = solid('#17171f'), black2 = solid('#2a2a36'), gold = goldMat(), white = solid('#f6f5ef');
  // Parche en el ojo del lado visible (+x) con su tira inclinada
  const px = e.front ? e.x : e.x + 0.06;
  if (e.front) box(g, 0.56, 0.52, 0.16, px, e.y, e.z + 0.08, black);
  else box(g, 0.16, 0.52, 0.52, px, e.y, e.z, black);
  const strap = new THREE.Group();
  strap.position.set(0, e.y + 0.1, e.cz);
  strap.rotation.z = 0.32;
  const sw = e.w + 0.1, sd = e.d + 0.1, st = 0.1, sh = 0.1;
  box(strap, sw, sh, st, 0, 0, sd / 2, black);
  box(strap, sw, sh, st, 0, 0, -sd / 2, black);
  box(strap, st, sh, sd, -sw / 2, 0, 0, black);
  box(strap, st, sh, sd, sw / 2, 0, 0, black);
  g.add(strap);
  // Sombrero bicornio: media luna de rebanadas que suben hacia las puntas
  const { w, d, cz } = fit;
  const y0 = fit.y + 0.14;
  const W2 = w + 1.3, D2 = d + 0.5, n = 7, slw = W2 / (2 * n + 1);
  for (let i = -n; i <= n; i++) {
    const t = Math.abs(i) / n;
    const dep = D2 * (1 - 0.45 * Math.pow(t, 1.4));
    const yy = y0 + 0.1 + t * t * 0.62;
    box(g, slw + 0.01, 0.28, dep, i * slw, yy, cz, i % 2 ? black : black2);
    box(g, slw + 0.01, 0.1, 0.07, i * slw, yy + 0.04, cz + dep / 2, gold);      // ribete frontal
  }
  box(g, w + 0.05, 0.7, d + 0.05, 0, y0 + 0.4, cz, black);                        // copa
  box(g, w - 0.2, 0.1, d - 0.2, 0, y0 + 0.78, cz, black2);
  // Placa con la calavera, al frente de la copa
  const fz = cz + D2 / 2 - 0.08;
  box(g, 0.95, 0.75, 0.12, 0, y0 + 0.52, fz, black2);
  box(g, 1.03, 0.06, 0.14, 0, y0 + 0.92, fz, gold);
  const cell = 0.13;
  SKULL.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) if (row[c] === 'X') box(g, cell, cell, 0.07, (c - 2) * cell, y0 + 0.72 - r * cell, fz + 0.08, white);
  });
  g.userData.skin = 'pirata';
  return g;
}

function buildParrot() {
  const g = new THREE.Group();
  const red = solid('#e8283c'), blue = solid('#2f7bff'), yel = solid('#ffd23f'), wht = solid('#ffffff'), beak = solid('#2a2a36'), eye = solid('#0a0a10');
  box(g, 0.5, 0.6, 0.45, 0, 0, 0, red);                    // cuerpo
  box(g, 0.44, 0.44, 0.44, 0, 0.45, 0.06, red);            // cabeza
  box(g, 0.16, 0.2, 0.28, 0, 0.4, 0.35, beak);             // pico
  for (const sx of [-1, 1]) {                              // ambos lados: mejilla, ojo y ala
    box(g, 0.14, 0.2, 0.1, sx * 0.18, 0.5, 0.31, wht);     // mejilla (sobresale del frente de la cabeza)
    box(g, 0.08, 0.08, 0.08, sx * 0.25, 0.54, 0.31, eye);   // ojo en el costado: sobresale solo hacia afuera, sin caras al ras de la mejilla
    box(g, 0.1, 0.32, 0.36, sx * 0.32, -0.02, -0.04, blue); // ala
    box(g, 0.1, 0.12, 0.36, sx * 0.32, 0.16, -0.04, yel);
  }
  box(g, 0.16, 0.7, 0.2, 0, -0.5, -0.32, blue);            // cola
  box(g, 0.1, 0.5, 0.14, 0.1, -0.7, -0.4, red);
  return g;
}

function buildCutlass(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const gold = goldMat(), steel = solid('#d8e0ee'), steel2 = solid('#aeb9cf'), wood = solid('#5a3418');
  // Clavada con la punta en el suelo, empuñadura arriba; la hoja se curva un poco
  [[0.08, 0.5, 0.0], [0.2, 0.5, 0.04], [0.32, 0.5, 0.1], [0.44, 0.5, 0.18]].forEach(([w, h, o], i) => {
    box(g, 0.16, h, 0.3 - i * 0.04, 0, 0.25 + i * h * 0.98, o * 0.6, i % 2 ? steel2 : steel);
  });
  box(g, 0.16, 0.5, 0.18, 0, 2.5, 0.2, wood);               // empuñadura
  box(g, 0.2, 0.12, 0.8, 0, 2.2, 0.15, gold);                // guarda
  box(g, 0.22, 0.2, 0.22, 0, 2.82, 0.2, gold);               // pomo
  return g;
}

function buildPirateBody(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  const g = new THREE.Group();
  const [sx, sz] = c.scepter;
  g.add(buildCutlass(-sx, sz - 0.6));
  const parrot = buildParrot();
  if (c.mode === 'drape') parrot.position.set(0.55, c.top + 0.5, -0.5);
  else parrot.position.set(c.tw + 0.45, c.neck - 0.2, c.cz - 0.1);
  parrot.rotation.y = 0.3;
  g.add(parrot);
  g.userData.skin = 'pirata';
  return g;
}

/* Medidas de cada modelo vóxel: mode 'drape' (cuadrúpedos: capa sobre el lomo) o 'hang' (erguidos: capa a la espalda). */
const ROYAL = {
  oveja:   { mode: 'drape', top: 3.55, hw: 1.8, z0: -1.6, z1: 1.0, drop: 1.4, scepter: [2.2, 1.2, 3.3] },
  borrego: { mode: 'drape', top: 3.93, hw: 1.12, z0: -1.95, z1: 1.0, drop: 1.7, scepter: [1.65, 2.0, 3.7] },
  vaca:    { mode: 'drape', top: 3.9, hw: 1.12, z0: -1.95, z1: 1.0, drop: 1.6, scepter: [1.65, 2.0, 3.7] },
  perro:   { mode: 'drape', top: 2.6, hw: 1.0, z0: -1.5, z1: 0.55, drop: 1.1, scepter: [1.55, 0.9, 3.4] },
  gato:    { mode: 'hang', neck: 2.9, tw: 0.64, cz: -0.15, back: -0.74, hips: -1.75, bottom: 0.75, scepter: [-1.35, 1.3, 3.2] },
  zorro:   { mode: 'drape', top: 2.38, hw: 1.0, z0: -1.35, z1: 0.2, drop: 1.1, scepter: [1.55, 0.9, 3.0] },
  jirafa:  { mode: 'drape', top: 2.53, hw: 1.0, z0: -1.35, z1: 0.3, drop: 1.1, scepter: [1.55, 0.9, 3.2] },
  cerdo:   { mode: 'drape', top: 3.35, hw: 1.08, z0: -1.65, z1: 1.0, drop: 1.4, scepter: [1.6, 1.6, 3.3] },
};

function capeInto(g, c, pal) {
  if (c.mode === 'drape') {
    const len = c.z1 - c.z0, cz = (c.z0 + c.z1) / 2;
    box(g, c.hw * 2, 0.16, len, 0, c.top, cz, pal.main);                           // sobre el lomo
    // Faldones laterales escalonados (se acortan hacia atrás)
    const rows = 4, step = c.drop / rows;
    for (const sx of [-1, 1]) {
      for (let i = 0; i < rows; i++) {
        const l = len - i * 0.28;
        box(g, 0.16, step, l, sx * c.hw, c.top - 0.08 - step * (i + 0.5), c.z1 - l / 2, i % 2 ? pal.dark : pal.main);
      }
      box(g, 0.2, 0.12, len - rows * 0.28 + 0.1, sx * c.hw, c.top - 0.08 - c.drop, c.z1 - (len - rows * 0.28) / 2 - 0.05, pal.gold); // ribete dorado
    }
    pal.collar(g, c.hw * 2 + 0.3, 0.36, 0.42, 0, c.top + 0.06, c.z1);              // cuello de armiño
    for (const sx of [-1, 1]) pal.collar(g, 0.42, c.drop * 0.8, 0.42, sx * c.hw, c.top - c.drop * 0.4, c.z1);
  } else {
    // Capa colgando por la espalda: panel escalonado que se abre hacia abajo
    pal.collar(g, c.tw * 2 + 0.3, 0.34, c.tw * 2 + 0.2, 0, c.neck, c.cz);          // cuello de armiño
    const rows = 6, H = c.neck - c.bottom, step = H / rows;
    for (let i = 0; i < rows; i++) {
      const k = i / (rows - 1);
      const w = c.tw * 2 + 0.25 + k * 0.7;
      const z = c.back + (c.hips - c.back) * k * k - 0.1;
      box(g, w, step + 0.02, 0.18, 0, c.neck - 0.17 - step * (i + 0.5), z, i % 2 ? pal.dark : pal.main);
    }
    box(g, c.tw * 2 + 0.95, 0.14, 0.22, 0, c.bottom - 0.02, c.hips - 0.1, pal.gold);  // ribete inferior
    for (const sx of [-1, 1]) {                                                  // hombreras
      box(g, 0.3, 0.3, c.tw * 2 - 0.1, sx * (c.tw + 0.1), c.neck - 0.05, c.cz, pal.main);
      box(g, 0.18, 0.16, c.tw * 2, sx * (c.tw + 0.24), c.neck - 0.22, c.cz, pal.gold);
    }
  }
}

const ROYAL_PAL = () => {
  const er = solid(ERMINE), sp = solid(SPOT);
  return {
    main: solid(RED), dark: solid(RED2), gold: goldMat(),
    collar: (parent, w, h, d, x, y, z) => {
      box(parent, w, h, d, x, y, z, er);
      const n = Math.max(2, Math.round(w / 0.7));
      for (let i = 0; i < n; i++) box(parent, 0.12, 0.12, d + 0.02, x - w / 2 + (i + 0.5) * (w / n), y, z, sp);
    },
  };
};

function buildRoyalBody(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  const g = new THREE.Group();
  capeInto(g, c, ROYAL_PAL());
  g.add(buildScepter(...c.scepter));
  g.userData.skin = 'real';
  return g;
}


/* ======================= Skin "mago" (Mítica): sombrero, túnica estrellada, bastón con cristal, círculo rúnico ======================= */
const glow = (c, op = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: op < 1, opacity: op, depthWrite: false, blending: op < 1 ? THREE.AdditiveBlending : THREE.NormalBlending });
const lilac = (c) => new THREE.MeshLambertMaterial({ color: c, emissive: '#1d0a4a' });

export function buildWizardHat(fit) {
  const g = new THREE.Group();
  const { w, d, cz } = fit;
  const y0 = fit.y + 0.12;
  const A = lilac('#5b2bb8'), B = lilac('#4a21a0'), brimM = lilac('#3b1a86'), gold = goldMat();
  box(g, w + 1.15, 0.14, d + 1.15, 0, y0, cz, brimM);                       // ala ancha
  box(g, w + 0.8, 0.12, d + 0.8, 0, y0 + 0.1, cz, B);
  box(g, w + 0.12, 0.3, d + 0.12, 0, y0 + 0.3, cz, gold);                   // cinta dorada
  const fz = cz + (d + 0.12) / 2;
  box(g, 0.42, 0.4, 0.08, 0, y0 + 0.3, fz + 0.03, gold);                    // hebilla
  box(g, 0.24, 0.22, 0.1, 0, y0 + 0.3, fz + 0.06, solid('#2a1458'));
  // Cono alto y curvado hacia atrás
  const n = 6;
  let tipY = 0, tipZ = 0;
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1);
    const sw = (w - 0.05) * (1 - k * 0.82), sd = (d - 0.05) * (1 - k * 0.82);
    const yy = y0 + 0.62 + i * 0.34 - (i > 3 ? (i - 3) * 0.04 : 0);
    const zz = cz - i * i * 0.04;
    box(g, sw, 0.36, sd, 0, yy, zz, i % 2 ? B : A);
    if (i === 1) box(g, 0.2, 0.2, 0.05, -0.28, yy, zz + sd / 2 + 0.03, gold);              // estrellas doradas
    if (i === 2) { box(g, 0.36, 0.12, 0.05, 0.1, yy, zz + sd / 2 + 0.03, gold); box(g, 0.12, 0.36, 0.05, 0.1, yy, zz + sd / 2 + 0.03, gold); } // estrella grande
    if (i === 3) box(g, 0.16, 0.16, 0.05, -0.12, yy, zz + sd / 2 + 0.03, gold);
    if (i === 4) box(g, 0.14, 0.14, 0.05, 0.1, yy, zz + sd / 2 + 0.03, gold);
    tipY = yy; tipZ = zz;
  }
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), glow('#ffe98a'));
  star.position.set(0, tipY + 0.32, tipZ);
  g.add(star);
  g.userData.tick = (t) => { star.rotation.y = t * 2; star.scale.setScalar(1 + Math.sin(t * 4) * 0.15); };
  g.userData.skin = 'mago';
  return g;
}

function buildWizardStaff(x, z, top) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const wood = solid('#6b3f1c'), wood2 = solid('#4f2c12'), gold = goldMat();
  const H = top + 0.2;
  for (let i = 0; i < 8; i++) box(g, 0.22, H / 8 + 0.02, 0.22, Math.sin(i * 1.7) * 0.05, (i + 0.5) * H / 8, Math.cos(i * 1.7) * 0.05, i % 2 ? wood : wood2);
  box(g, 0.38, 0.12, 0.38, 0, H * 0.45, 0, gold);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {              // garras que sostienen el cristal
    box(g, 0.1, 0.55, 0.1, sx * 0.22, H + 0.2, sz * 0.22, gold);
    box(g, 0.1, 0.1, 0.1, sx * 0.16, H + 0.52, sz * 0.16, gold);
  }
  box(g, 0.5, 0.14, 0.5, 0, H, 0, gold);
  const orb = new THREE.Group();
  orb.position.set(0, H + 0.75, 0);
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.42), glow('#9a6bff'));
  crystal.scale.y = 1.4;
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.22), glow('#ffffff'));
  core.scale.y = 1.4;
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.85, 12, 10), glow('#b58cff', 0.22));
  orb.add(crystal, core, halo);
  g.add(orb);
  g.userData.tick = (t) => {
    orb.position.y = H + 0.75 + Math.sin(t * 2) * 0.1;
    crystal.rotation.y = t * 1.6; core.rotation.y = -t * 2.2;
    halo.scale.setScalar(1 + Math.sin(t * 3) * 0.12);
  };
  return g;
}

function buildWizardBody(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  const g = new THREE.Group();
  const gold = goldMat();
  const dots = solid('#ffffff');
  const pal = {
    main: lilac('#5b2bb8'), dark: lilac('#3b1a86'), gold,
    collar: (parent, w, h, d, x, y, z) => {
      box(parent, w, h, d, x, y, z, gold);
      const n = Math.max(2, Math.round(w / 0.6));
      for (let i = 0; i < n; i++) box(parent, 0.12, 0.12, d + 0.02, x - w / 2 + (i + 0.5) * (w / n), y, z, solid('#fff3b8'));
    },
  };
  capeInto(g, c, pal);
  // Estrellas bordadas en la capa
  const star = (x, y, z, sx, sy, sz) => box(g, sx, sy, sz, x, y, z, solid('#ffe27a'));
  if (c.mode === 'drape') {
    [[-0.5, -0.8], [0.4, -0.2], [-0.2, 0.4], [0.5, -1.2], [-0.6, -1.5]].forEach(([fx, fz]) => star(fx * c.hw, c.top + 0.1, fz, 0.2, 0.05, 0.2));
  } else {
    const H = c.neck - c.bottom, rows = 6, step = H / rows;
    [[1, -0.22], [3, 0.2], [4, -0.12], [5, 0.26]].forEach(([i, fx]) => {
      const k = i / (rows - 1);
      star(fx, c.neck - 0.17 - step * (i + 0.5), c.back + (c.hips - c.back) * k * k - 0.2, 0.18, 0.18, 0.05);
    });
  }
  const [sx, sz, top] = c.scepter;
  g.add(buildWizardStaff(sx, sz, top - 0.2));
  // Círculo rúnico bajo los pies
  const ring = new THREE.Group();
  const R = c.mode === 'drape' ? 3.3 : 2.5;
  const rm = glow('#b58cff', 0.85), rm2 = glow('#7fe4ff', 0.9);
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    const seg = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 0.16), rm);
    seg.position.set(Math.cos(a) * R, 0.06, Math.sin(a) * R); seg.rotation.y = -a + Math.PI / 2;
    ring.add(seg);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2, r = R - 0.5;
    const rune = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.34), rm2);
    rune.position.set(Math.cos(a) * r, 0.06, Math.sin(a) * r); rune.rotation.y = -a;
    ring.add(rune);
  }
  ring.position.set(0, 0, c.mode === 'drape' ? 0.2 : -0.1);
  g.add(ring);
  // Destellos que orbitan al personaje
  const sparks = [];
  for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.12 + (i % 3) * 0.03), glow(['#ffe98a', '#9a6bff', '#7fe4ff'][i % 3]));
    g.add(m); sparks.push(m);
  }
  const cy = c.mode === 'drape' ? c.top - 0.6 : c.neck - 0.4, oz = c.mode === 'drape' ? 0.2 : -0.1, orad = c.mode === 'drape' ? 3.1 : 2.3;
  g.userData.tick = (t) => {
    ring.rotation.y = t * 0.35;
    sparks.forEach((m, i) => {
      const a = t * (0.7 + (i % 3) * 0.15) + i * 0.9;
      m.position.set(Math.cos(a) * orad, cy + Math.sin(t * 1.6 + i) * 0.9 + (i % 4) * 0.35 - 0.5, oz + Math.sin(a) * orad);
      m.rotation.y = t * 2 + i;
    });
    g.children.forEach((ch) => ch.userData.tick?.(t));
  };
  g.userData.skin = 'mago';
  return g;
}


/* ======================= Skin "de la fortuna" (Legendaria): alas doradas, aureola, pilar de luz y la baraja en órbita ======================= */
const lit2 = (c, e = '#6b5a2a') => new THREE.MeshLambertMaterial({ color: c, emissive: e });

export function buildHalo(fit) {
  const g = new THREE.Group();
  const { w, cz } = fit;
  const R = w * 0.62 + 0.2, y = fit.y + 1.45;
  const hm = glow('#ffe27a'), hm2 = glow('#fff6cc', 0.9);
  const ring = new THREE.Group();
  ring.position.set(0, y, cz);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const seg = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.2), hm);
    seg.position.set(Math.cos(a) * R, 0, Math.sin(a) * R); seg.rotation.y = -a + Math.PI / 2;
    ring.add(seg);
  }
  const halo = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.15, R + 0.15, 0.06, 28, 1, true), glow('#ffd23f', 0.25));
  ring.add(halo);
  ring.rotation.x = 0.12;
  g.add(ring);
  // Destellos pequeños sobre la aureola
  const tw = [];
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.13), hm2); g.add(m); tw.push(m); }
  g.userData.tick = (t) => {
    ring.rotation.y = t * 0.9;
    ring.position.y = y + Math.sin(t * 2) * 0.06;
    tw.forEach((m, i) => { const a = t * 1.4 + i * 1.57; m.position.set(Math.cos(a) * (R + 0.1), y + 0.25 + Math.sin(t * 3 + i) * 0.1, cz + Math.sin(a) * (R + 0.1)); m.scale.setScalar(0.6 + 0.5 * Math.abs(Math.sin(t * 4 + i))); });
  };
  g.userData.skin = 'fortuna';
  return g;
}

function buildWing(sx, len) {
  const wing = new THREE.Group();
  const white = lit2('#f6f1e3', '#2e2a20'), gold = lit2('#ffc928', '#5a3e00'), gold2 = lit2('#ffe27a', '#5a4408');
  const n = 6;
  for (let layer = 0; layer < 2; layer++) {
    for (let i = 0; i < n; i++) {
      const th = 0.28 + i * 0.27;
      const L = len * (0.62 + 0.38 * Math.sin(Math.min(1, i / (n - 1) * 0.95 + 0.2) * Math.PI * 0.75)) * (layer ? 0.58 : 1);
      const f = new THREE.Group();
      f.rotation.z = -sx * th;
      f.position.z = layer ? -0.07 : 0;
      const cx = Math.sin(th) * L * 0.5 * sx, cy = Math.cos(th) * L * 0.5;
      f.position.x = 0; f.position.y = 0;
      // pluma: eje +y local, partiendo del pivote
      box(f, 0.38, L, 0.1, 0, L / 2, 0, layer ? gold2 : white);
      box(f, 0.38, 0.28, 0.12, 0, L - 0.12, 0, gold);                      // punta dorada
      box(f, 0.5, 0.08, 0.13, 0, L * 0.5, 0, gold);                       // nervio dorado
      wing.add(f);
    }
  }
  return wing;
}

function buildFortuneBody(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  const g = new THREE.Group();
  const quad = c.mode === 'drape';
  // Alas: V amplia detrás del cuerpo
  const wings = [];
  for (const sx of [-1, 1]) {
    const wg = new THREE.Group();
    const W = buildWing(sx, quad ? 2.5 : 2.3);
    wg.add(W);
    wg.position.set(sx * (quad ? 0.6 : c.tw + 0.1), quad ? c.top + 0.15 : c.neck - 0.5, quad ? (c.z0 + c.z1) / 2 : c.back - 0.2);
    wg.rotation.y = -sx * 0.7;
    g.add(wg); wings.push([wg, sx]);
  }
  // Pilar de luz dorado
  const R = quad ? 3.2 : 2.5, cz = quad ? 0.2 : -0.1;
  const pil = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.85, R, 9, 24, 1, true), glow('#ffd23f', 0.06));
  pil.position.set(0, 4.5, cz);
  const pil2 = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.5, R * 0.62, 9, 20, 1, true), glow('#fff2b0', 0.06));
  pil2.position.set(0, 4.5, cz);
  g.add(pil, pil2);
  // Anillo dorado en el suelo
  const ring = new THREE.Group();
  const gm = glow('#ffd23f', 0.95), gm2 = glow('#ffffff', 0.9);
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    const seg = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.05, 0.2), i % 5 === 0 ? gm2 : gm);
    seg.position.set(Math.cos(a) * R, 0.07, Math.sin(a) * R); seg.rotation.y = -a + Math.PI / 2;
    ring.add(seg);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    for (let k = 1; k < 5; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.22), gm); m.position.set(Math.cos(a) * (R - 0.4 - k * 0.45), 0.07, Math.sin(a) * (R - 0.4 - k * 0.45)); m.rotation.y = a; ring.add(m); }
  }
  ring.position.set(0, 0, cz);
  g.add(ring);
  // Baraja en órbita: cartas, fichas y dados
  const orbit = [];
  const mkCard = (suit) => {
    const cg = new THREE.Group();
    box(cg, 0.62, 0.86, 0.05, 0, 0, 0, lit2('#ffd23f', '#6b4a00'));
    box(cg, 0.52, 0.76, 0.06, 0, 0, 0.01, lit2('#ffffff', '#8a8068'));
    const j = suitJewel(suit, 0.3, 0.07); j.position.z = 0.06; cg.add(j);
    return cg;
  };
  const mkChip = (col) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16), new THREE.MeshLambertMaterial({ color: col, emissive: col, emissiveIntensity: 0.3 }));
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.04, 16), solid('#ffffff'));
    const gg = new THREE.Group(); gg.add(m, stripe); return gg;
  };
  ['heart', 'spade', 'diamond', 'club'].forEach((k) => orbit.push({ o: mkCard(k), type: 'card' }));
  ['#ff3b5c', '#35a8ff', '#ffc928', '#4be06a'].forEach((k) => orbit.push({ o: mkChip(k), type: 'chip' }));
  [0, 1, 2].forEach(() => orbit.push({ o: buildDie(0.42), type: 'die' }));
  orbit.forEach((it) => g.add(it.o));
  // Chispas doradas que suben
  const sp = [];
  for (let i = 0; i < 18; i++) {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.1 + (i % 3) * 0.04), glow(i % 2 ? '#fff2b0' : '#ffd23f'));
    const a = (i * 2.399) % (Math.PI * 2), r = R * (0.25 + ((i * 37) % 70) / 100);
    m.userData = { x: Math.cos(a) * r, z: cz + Math.sin(a) * r, off: (i * 0.173) % 1, sp: 0.18 + (i % 4) * 0.05 };
    g.add(m); sp.push(m);
  }
  g.userData.tick = (t) => {
    wings.forEach(([wg, sx]) => { wg.rotation.z = sx * (Math.sin(t * 2.2) * 0.07); });
    ring.rotation.y = -t * 0.3;
    pil.material.opacity = 0.06 + Math.sin(t * 2) * 0.02;
    orbit.forEach((it, i) => {
      const n = orbit.length, a = t * 0.55 + (i / n) * Math.PI * 2;
      const rr = R * 0.95 + Math.sin(i * 1.7) * 0.35;
      it.o.position.set(Math.cos(a) * rr, (quad ? c.top : c.neck) - 1.2 + Math.sin(t * 1.5 + i * 1.3) * 0.5 + (i % 3) * 0.55, cz + Math.sin(a) * rr);
      if (it.type === 'card') it.o.rotation.y = -a + Math.PI / 2;
      else if (it.type === 'chip') { it.o.rotation.set(t * 2 + i, t * 1.3, 0); }
      else it.o.rotation.set(t * 1.1 + i, t * 1.6, 0.4);
    });
    sp.forEach((m) => {
      const f = (t * m.userData.sp + m.userData.off) % 1;
      m.position.set(m.userData.x, 0.2 + f * 7, m.userData.z);
      m.scale.setScalar(Math.max(0.05, Math.sin(f * Math.PI)));
      m.rotation.y = t * 3;
    });
  };
  g.userData.skin = 'fortuna';
  return g;
}


/* ======================= Skin "dios del fuego" (Legendaria): cuernos de obsidiana en llamas, disco solar, capa de magma, bastón ígneo, grietas de lava y géiseres de fuego ======================= */
const FIRE = ['#d9201a', '#ff6a1a', '#ffb02e', '#fff0a8'];
const obsid = (c = '#241018') => new THREE.MeshLambertMaterial({ color: c, emissive: '#2a0a06' });

/** Pluma de fuego (eje +y): cuatro tramos que se afinan del rojo al amarillo, con un leve zigzag como una llama. */
function fireFeather(L, wd, zig = 0.05) {
  const f = new THREE.Group();
  const seg = L / 4;
  for (let j = 0; j < 4; j++) box(f, wd * (1 - j * 0.2), seg + 0.02, 0.13 - j * 0.015, (j % 2 ? 1 : -1) * zig * j, seg * j + seg / 2, j * 0.006, glow(FIRE[j]));
  const tip = new THREE.Mesh(new THREE.OctahedronGeometry(wd * 0.34), glow('#fff6d0'));
  tip.position.set(0, L + 0.02, 0); tip.scale.set(0.8, 1.6, 0.6); f.add(tip);
  return f;
}

function buildFireGodHead(fit) {
  const g = new THREE.Group();
  const { w, d, cz } = fit;
  const y = fit.y + 0.12, bh = 0.3, t = 0.18, W = w + 0.14, D = d + 0.14;
  const ob = obsid(), gold = goldMat(), lava = glow('#ff7a1a');
  // Corona de obsidiana con vetas de lava y rubí
  box(g, W, bh, t, 0, y, cz + D / 2, ob); box(g, W, bh, t, 0, y, cz - D / 2, ob);
  box(g, t, bh, D, -W / 2, y, cz, ob); box(g, t, bh, D, W / 2, y, cz, ob);
  box(g, W + 0.04, 0.07, t + 0.04, 0, y + bh / 2, cz + D / 2, gold); box(g, W + 0.04, 0.07, t + 0.04, 0, y - bh / 2, cz + D / 2, gold);
  for (let i = -2; i <= 2; i++) box(g, 0.07, bh * 0.7, 0.04, i * W * 0.2, y, cz + D / 2 + 0.1, lava);          // vetas de lava
  const ruby = box(g, 0.3, 0.3, 0.12, 0, y, cz + D / 2 + 0.12, glow('#ff3b1f'));
  box(g, 0.1, 0.1, 0.13, -0.05, y + 0.06, cz + D / 2 + 0.13, glow('#fff0a8'));
  // Dos grandes cuernos que se curvan hacia adentro; las puntas arden
  const tips = [];
  for (const sx of [-1, 1]) {
    const hg = new THREE.Group(); hg.position.set(sx * W * 0.34, y + bh / 2, cz - 0.05);
    let px = 0, py = 0, a = sx * 0.6;
    const n = 4;
    for (let i = 0; i < n; i++) {
      const len = 0.4, th = 0.34 - i * 0.05;
      const m = i < 2 ? ob : i < 3 ? lit2('#ff7a1a', '#a02a06') : lit2('#ffd23f', '#a06a06');
      const seg = box(hg, th, len + 0.04, th * 0.9, px + Math.sin(a) * len / 2, py + Math.cos(a) * len / 2, 0, m);
      seg.rotation.z = -a;
      if (i < 2) box(hg, th + 0.06, 0.07, th * 0.9 + 0.06, px, py, 0, gold);              // anillos dorados
      px += Math.sin(a) * len; py += Math.cos(a) * len; a -= sx * 0.27;
    }
    const fl2 = fireFeather(0.6, 0.28, 0.03); fl2.position.set(px, py, 0); hg.add(fl2); tips.push(fl2);
    g.add(hg);
  }
  // Llama central
  const crest = fireFeather(1.2, 0.46, 0.05); crest.position.set(0, y + bh / 2, cz - 0.2); crest.rotation.x = -0.12; g.add(crest);
  // Disco solar detrás de la cabeza: aro de oro y rayos de fuego que giran
  const disc = new THREE.Group(); disc.position.set(0, fit.y + 0.3, cz - D / 2 - 0.35);
  const NS = 20, R0 = 1.2;
  for (let i = 0; i < NS; i++) {
    const an = (i / NS) * Math.PI * 2, long = i % 2 === 0, L = long ? 0.75 : 0.4;
    const sp = new THREE.Group(); sp.position.set(Math.cos(an) * R0, Math.sin(an) * R0, 0); sp.rotation.z = an - Math.PI / 2;
    box(sp, long ? 0.3 : 0.24, L * 0.55, 0.1, 0, L * 0.275, 0, glow(long ? FIRE[1] : FIRE[0]));
    box(sp, long ? 0.18 : 0.14, L * 0.5, 0.1, 0, L * 0.55 + L * 0.2, 0, glow(long ? FIRE[2] : FIRE[1]));
    disc.add(sp);
  }
  for (let i = 0; i < 32; i++) { const an = (i / 32) * Math.PI * 2; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.12), glow(i % 4 === 0 ? '#fff0a8' : '#ffc928')); sg.position.set(Math.cos(an) * (R0 - 0.06), Math.sin(an) * (R0 - 0.06), 0); sg.rotation.z = an + Math.PI / 2; disc.add(sg); }
  const sun = new THREE.Mesh(new THREE.CircleGeometry(R0 - 0.1, 24), glow('#ff5a1a', 0.35)); sun.position.z = -0.05; disc.add(sun);
  g.add(disc);
  // Brasas
  const em = [];
  for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.07 + (i % 3) * 0.03), glow(FIRE[1 + (i % 3)])); g.add(m); em.push({ m, off: i / 9, x: (i - 4) * 0.25, sp: 0.5 + (i % 4) * 0.12 }); }
  g.userData.tick = (t) => {
    disc.rotation.z = t * 0.3; sun.material.opacity = 0.32 + 0.08 * Math.sin(t * 3);
    crest.scale.y = 1 + 0.14 * Math.sin(t * 7) + 0.05 * Math.sin(t * 13); crest.rotation.z = Math.sin(t * 3) * 0.05;
    tips.forEach((f2, i) => { f2.scale.y = 1 + 0.2 * Math.sin(t * 8 + i * 2); });
    ruby.scale.setScalar(1 + 0.1 * Math.sin(t * 4));
    em.forEach(({ m, off, x, sp }) => { const f = (t * sp + off) % 1; m.position.set(x + Math.sin(t * 2 + off * 9) * 0.15, y + 0.9 + f * 2.6, cz - 0.15); m.scale.setScalar(Math.max(0.05, Math.sin(f * Math.PI))); m.rotation.y = t * 3; });
  };
  g.userData.skin = 'fuego';
  return g;
}

/** Bastón ígneo: asta de obsidiana con anillos de oro y un tridente que sostiene una llama. */
function buildFireStaff(x, z, top) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const ob = obsid(), gold = goldMat(), gold2 = goldMat(GOLD2);
  box(g, 0.2, top, 0.2, 0, top / 2, 0, ob);
  [0.3, top * 0.45, top - 0.5].forEach((yy) => box(g, 0.34, 0.14, 0.34, 0, yy, 0, gold2));
  box(g, 0.56, 0.16, 0.3, 0, top - 0.1, 0, gold);
  for (const sx of [-1, 0, 1]) { box(g, 0.1, sx ? 0.7 : 0.95, 0.1, sx * 0.26, top + (sx ? 0.35 : 0.48), 0, gold); box(g, 0.14, 0.18, 0.14, sx * 0.26, top + (sx ? 0.75 : 0.98), 0, glow('#ffd23f')); }
  const flame = fireFeather(1.0, 0.4, 0.04); flame.position.set(0, top + 0.1, 0.0); g.add(flame);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), glow('#fff0a8')); core.position.set(0, top + 0.35, 0.1); g.add(core);
  g.userData.tick = (t) => { flame.scale.y = 1 + 0.18 * Math.sin(t * 8); flame.rotation.z = Math.sin(t * 3) * 0.08; core.scale.setScalar(1 + 0.2 * Math.sin(t * 9)); };
  return g;
}

function buildFireGodBody(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  const g = new THREE.Group();
  const quad = c.mode === 'drape';
  const cz = quad ? 0.2 : -0.1, R = quad ? 3.3 : 2.6;
  // Capa de magma: tela oscura con ribete de lava y cuello de llamas
  capeInto(g, c, {
    main: obsid('#4a0f14'), dark: obsid('#2a080c'), gold: new THREE.MeshBasicMaterial({ color: '#ff7a1a' }),
    collar: (parent, w, h, d, x, y, z) => {
      box(parent, w, h, d, x, y, z, new THREE.MeshBasicMaterial({ color: '#ff6a1a' }));
      const n = Math.max(2, Math.round(w / 0.5));
      for (let i = 0; i < n; i++) box(parent, 0.14, h * 0.7, d + 0.02, x - w / 2 + (i + 0.5) * (w / n), y + h * 0.35, z, glow(i % 2 ? '#ffd23f' : '#fff0a8'));
    },
  });
  // Hombreras de obsidiana con púas de lava
  for (const sx of [-1, 1]) {
    const p = new THREE.Group();
    p.position.set(sx * (quad ? c.hw + 0.1 : c.tw + 0.22), quad ? c.top + 0.12 : c.neck - 0.05, quad ? c.z1 - 0.5 : c.cz);
    box(p, 0.55, 0.32, 0.95, 0, 0, 0, obsid()); box(p, 0.6, 0.07, 1.0, 0, 0.17, 0, goldMat());
    for (let i = 0; i < 3; i++) { const sp = box(p, 0.16, 0.5 - i * 0.08, 0.16, sx * 0.05, 0.4 - i * 0.04, -0.3 + i * 0.3, glow(i === 1 ? FIRE[2] : FIRE[1])); sp.rotation.z = -sx * 0.25; }
    g.add(p);
  }
  const staff = buildFireStaff(...c.scepter); g.add(staff);
  // Columna de calor
  const col1 = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.82, R, 9, 24, 1, true), glow('#ff6a1a', 0.07)); col1.position.set(0, 4.5, cz);
  const col2 = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.5, R * 0.62, 9, 20, 1, true), glow('#ffd23f', 0.07)); col2.position.set(0, 4.5, cz);
  g.add(col1, col2);
  // Suelo agrietado: anillo de lava y grietas radiales que laten
  const ring = new THREE.Group(); ring.position.set(0, 0, cz);
  const hot = glow('#ff7a1a', 0.95), hot2 = glow('#fff0a8', 0.95);
  for (let i = 0; i < 44; i++) { const an = (i / 44) * Math.PI * 2; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.06, 0.24), i % 4 === 0 ? hot2 : hot); sg.position.set(Math.cos(an) * R, 0.07, Math.sin(an) * R); sg.rotation.y = -an + Math.PI / 2; ring.add(sg); }
  const cracks = [];
  for (let i = 0; i < 8; i++) {
    const an = i * Math.PI / 4 + 0.2, cg = new THREE.Group(); cg.rotation.y = an;
    let x = 0.9, zz = 0;
    for (let k = 0; k < 5; k++) { const L = 0.45 + (k % 2) * 0.15; const m = new THREE.Mesh(new THREE.BoxGeometry(L, 0.05, 0.12), glow(k % 2 ? '#ffb02e' : '#ff6a1a')); zz += (k % 2 ? 0.12 : -0.12); m.position.set(x + L / 2, 0.075, zz); m.rotation.y = (k % 2 ? 0.35 : -0.35); cg.add(m); x += L; }
    ring.add(cg); cracks.push(cg);
  }
  const flames = [];
  for (let i = 0; i < 18; i++) {
    const an = (i / 18) * Math.PI * 2, fh = 0.5 + (i % 3) * 0.2;
    const fm = new THREE.Group(); fm.position.set(Math.cos(an) * R, 0.07, Math.sin(an) * R);
    fm.add(fireFeather(fh, 0.26, 0.03)); ring.add(fm); flames.push({ fm, ph: i * 0.7 });
  }
  g.add(ring);
  // Géiseres de fuego que brotan fuera del anillo, por turnos
  const geysers = [];
  for (let i = 0; i < 4; i++) {
    const an = (i / 4) * Math.PI * 2 + Math.PI / 4, gg = new THREE.Group(); gg.position.set(Math.cos(an) * (R + 0.7), 0.05, cz + Math.sin(an) * (R + 0.7));
    gg.add(fireFeather(2.3, 0.5, 0.08)); g.add(gg); geysers.push({ gg, ph: i * 1.6 });
  }
  // Bolas de fuego en órbita
  const orbs = [];
  for (let i = 0; i < 4; i++) {
    const o = new THREE.Group();
    o.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), glow('#fff0a8')), new THREE.Mesh(new THREE.IcosahedronGeometry(0.4, 0), glow('#ffb02e', 0.5)));
    g.add(o); orbs.push(o);
  }
  const sp = [];
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.09 + (i % 3) * 0.04), glow(FIRE[1 + (i % 3)]));
    const an = (i * 2.399) % (Math.PI * 2), r = R * (0.2 + ((i * 37) % 70) / 100);
    m.userData = { x: Math.cos(an) * r, z: cz + Math.sin(an) * r, off: (i * 0.173) % 1, sp: 0.2 + (i % 4) * 0.06 };
    g.add(m); sp.push(m);
  }
  g.userData.tick = (t) => {
    staff.userData.tick(t);
    ring.rotation.y = -t * 0.25;
    cracks.forEach((cg, i) => cg.children.forEach((m) => { m.visible = Math.sin(t * 3 + i) > -0.6; }));
    flames.forEach(({ fm, ph }) => { fm.scale.y = 0.85 + 0.35 * Math.abs(Math.sin(t * 5 + ph)); });
    geysers.forEach(({ gg, ph }) => { const k = Math.max(0, Math.sin(t * 1.4 + ph)); gg.scale.set(0.5 + k * 0.6, 0.05 + k * 1.0, 0.5 + k * 0.6); gg.visible = k > 0.05; });
    col1.material.opacity = 0.07 + Math.sin(t * 2.4) * 0.025;
    orbs.forEach((o, i) => {
      const an = t * 0.8 + (i / orbs.length) * Math.PI * 2, rr = R * 0.92 + Math.sin(i * 1.7) * 0.3;
      o.position.set(Math.cos(an) * rr, (quad ? c.top : c.neck) - 1.1 + Math.sin(t * 1.7 + i * 1.3) * 0.5 + (i % 3) * 0.5, cz + Math.sin(an) * rr);
      o.rotation.set(t * 2 + i, t * 1.6, 0); o.scale.setScalar(0.9 + 0.2 * Math.sin(t * 8 + i));
    });
    sp.forEach((m) => { const f = (t * m.userData.sp + m.userData.off) % 1; m.position.set(m.userData.x + Math.sin(t * 2 + m.userData.off * 9) * 0.2, 0.2 + f * 7.5, m.userData.z); m.scale.setScalar(Math.max(0.05, Math.sin(f * Math.PI))); m.rotation.y = t * 3; });
  };
  g.userData.skin = 'fuego';
  return g;
}

/* ======================= Skin "rey del trueno" (Legendaria): corona de laurel con rayo, aros eléctricos, capa blanca y dorada, lanza con cristal, trono de nubes y tormenta ======================= */
const STORM = { cy: '#4fd8ff', wh: '#ffffff', ye: '#ffe45a', bl: '#1a2a7a' };

/** Rayo en zigzag (eje +y): halo cian y núcleo blanco. set(seed) vuelve a sacudir los quiebres para que chisporrotee. */
function makeBolt(L, w, n, cyan = STORM.cy, core = STORM.wh) {
  const g = new THREE.Group(), segs = [];
  const mo = glow(cyan), mi = glow(core);
  for (let i = 0; i < n; i++) {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, 1, w * 0.6), mo), c = new THREE.Mesh(new THREE.BoxGeometry(w * 0.45, 1, w * 0.4), mi);
    g.add(o, c); segs.push([o, c]);
  }
  const hash = (v) => { const x = Math.sin(v * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const set = (seed) => {
    let px = 0, py = 0;
    for (let i = 0; i < n; i++) {
      const nx = i === n - 1 ? 0 : (hash(seed * 7 + i) - 0.5) * w * 3.6, ny = py + L / n, dx = nx - px, dy = ny - py, len = Math.hypot(dx, dy);
      for (const m of segs[i]) { m.position.set((px + nx) / 2, (py + ny) / 2, 0); m.scale.y = len + 0.02; m.rotation.z = -Math.atan2(dx, dy); }
      px = nx; py = ny;
    }
  };
  set(1);
  return { g, set };
}

function buildStormHead(fit) {
  const g = new THREE.Group();
  const { w, d, cz } = fit;
  const y = fit.y + 0.14, W = w + 0.1, D = d + 0.1;
  const gold = goldMat(), gold2 = goldMat(GOLD2);
  // Corona de laurel dorado alrededor de la cabeza
  for (let i = 0; i < 22; i++) {
    const an = (i / 22) * Math.PI * 2, ca = Math.cos(an), sa = Math.sin(an);
    const lf = new THREE.Group(); lf.position.set(ca * W / 2, y, cz + sa * D / 2); lf.rotation.y = -an + Math.PI / 2;
    box(lf, 0.2, 0.1, 0.4, 0, 0.04, 0.05, i % 2 ? gold : gold2).rotation.x = -0.45;
    box(lf, 0.12, 0.08, 0.22, 0.12, 0.14, 0.12, gold).rotation.set(-0.5, 0, 0.5);
    g.add(lf);
  }
  box(g, W - 0.1, 0.08, 0.1, 0, y - 0.02, cz + D / 2 - 0.02, gold2);
  // Emblema del rayo al frente
  const em = makeBolt(0.55, 0.13, 3, STORM.ye, '#fffbe0'); em.g.position.set(0, y - 0.2, cz + D / 2 + 0.12); g.add(em.g);
  // Tres rayos que coronan la cabeza
  const crown = [];
  [[-0.42, 0.85, -0.5], [0, 1.45, 0], [0.42, 0.85, 0.5]].forEach(([x, L, rz], i) => {
    const b = makeBolt(L, 0.2, 5); b.g.position.set(x * W * 0.9, y + 0.1, cz - 0.1); b.g.rotation.z = rz * 0.55; g.add(b.g); crown.push(b);
  });
  // Aros giroscópicos que giran alrededor de la cabeza
  const gy = new THREE.Group(); gy.position.set(0, fit.y + 0.45, cz);
  const mkRing = (R, col, n) => { const r = new THREE.Group(); for (let i = 0; i < n; i++) { const an = (i / n) * Math.PI * 2; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.13, 0.13), glow(i % 5 === 0 ? STORM.wh : col)); sg.position.set(Math.cos(an) * R, Math.sin(an) * R, 0); sg.rotation.z = an + Math.PI / 2; r.add(sg); } return r; };
  const r1 = mkRing(W * 0.95 + 0.15, STORM.cy, 24), r2 = mkRing(W * 0.95 + 0.4, STORM.ye, 30);
  gy.add(r1, r2); g.add(gy);
  const nodes = [];
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.12), glow(STORM.wh)); g.add(m); nodes.push(m); }
  g.userData.tick = (t) => {
    const k = Math.floor(t * 12);
    crown.forEach((b, i) => { b.set(k + i * 17); b.g.scale.y = 0.92 + 0.12 * Math.sin(t * 9 + i); });
    em.set(Math.floor(t * 8));
    r1.rotation.set(0, 0, 0); gy.rotation.set(0.35, t * 0.9, 0);
    r2.rotation.set(1.1, 0, t * 0.7);
    nodes.forEach((m, i) => { const an = t * 1.6 + i * 1.571, R = W * 0.95 + 0.15; m.position.set(Math.cos(an) * R, fit.y + 0.45 + Math.sin(t * 3 + i) * 0.1, cz + Math.sin(an) * R); m.scale.setScalar(0.6 + 0.6 * Math.abs(Math.sin(t * 7 + i * 2))); m.rotation.y = t * 4; });
  };
  g.userData.skin = 'trueno';
  return g;
}

/** Lanza del trueno: asta de oro, garras que sujetan un cristal eléctrico y arcos que chisporrotean. */
function buildStormSpear(x, z, top) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const gold = goldMat(), gold2 = goldMat(GOLD2);
  box(g, 0.2, top, 0.2, 0, top / 2, 0, gold);
  [0.3, top * 0.45, top - 0.5].forEach((yy) => box(g, 0.34, 0.14, 0.34, 0, yy, 0, gold2));
  box(g, 0.5, 0.16, 0.5, 0, top - 0.1, 0, gold2);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(g, 0.1, 0.55, 0.1, sx * 0.22, top + 0.2, sz * 0.22, gold);
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.34), glow(STORM.cy)); crystal.position.set(0, top + 0.6, 0); crystal.scale.y = 1.5; g.add(crystal);
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), glow(STORM.wh)); core.position.copy(crystal.position); core.scale.y = 1.5; g.add(core);
  const arcs = [0, 1, 2].map((i) => { const b = makeBolt(0.9, 0.1, 4); b.g.position.set(0, top + 0.6, 0); b.g.rotation.z = (i - 1) * 1.1; b.g.rotation.y = i; g.add(b.g); return b; });
  g.userData.tick = (t) => { const k = Math.floor(t * 14); arcs.forEach((b, i) => { b.set(k + i * 11); b.g.visible = ((k + i) % 3) !== 0; }); crystal.scale.setScalar(1 + 0.12 * Math.sin(t * 8)); crystal.scale.y *= 1.5; crystal.rotation.y = t * 2; };
  return g;
}

function buildStormBody(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  const g = new THREE.Group();
  const quad = c.mode === 'drape';
  const cz = quad ? 0.2 : -0.1, R = quad ? 3.3 : 2.6;
  // Capa blanca con ribete dorado y cuello de nube
  const cloudM = solid('#ffffff'), puffM = solid('#dbe6ff');
  capeInto(g, c, {
    main: lit2('#2f56d8', '#0c1a52'), dark: lit2('#1c2f94', '#070f3a'), gold: goldMat(),
    collar: (parent, w, h, d, x, y, z) => {
      box(parent, w, h, d, x, y, z, cloudM);
      const n = Math.max(2, Math.round(w / 0.55));
      for (let i = 0; i < n; i++) { const p = new THREE.Mesh(new THREE.IcosahedronGeometry(Math.max(h, 0.3) * 0.6, 0), i % 2 ? cloudM : puffM); p.position.set(x - w / 2 + (i + 0.5) * (w / n), y + h * 0.35, z); parent.add(p); }
    },
  });
  // Hombreras doradas con emblema de rayo
  for (const sx of [-1, 1]) {
    const p = new THREE.Group();
    p.position.set(sx * (quad ? c.hw + 0.1 : c.tw + 0.22), quad ? c.top + 0.12 : c.neck - 0.05, quad ? c.z1 - 0.5 : c.cz);
    box(p, 0.55, 0.3, 0.95, 0, 0, 0, goldMat()); box(p, 0.6, 0.07, 1.0, 0, 0.17, 0, goldMat(GOLD2));
    const eb = makeBolt(0.5, 0.1, 3); eb.g.position.set(sx * 0.3, -0.15, 0); eb.g.rotation.y = sx * Math.PI / 2; p.add(eb.g);
    g.add(p);
  }
  const spear = buildStormSpear(...c.scepter); g.add(spear);
  // Trono de nubes alrededor de los pies
  const clouds = [];
  for (let i = 0; i < 18; i++) {
    const an = (i / 18) * Math.PI * 2 + (i % 2) * 0.1, rr = R * (0.8 + (i % 3) * 0.1), sz = 0.42 + (i % 4) * 0.12;
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(sz, 0), i % 3 ? cloudM : puffM); m.scale.y = 0.5;
    m.position.set(Math.cos(an) * rr, 0.2, cz + Math.sin(an) * rr); g.add(m); clouds.push({ m, ph: i * 0.9, y0: 0.22 });
  }
  // Anillo eléctrico en el suelo con runas
  const ring = new THREE.Group(); ring.position.set(0, 0, cz);
  for (let i = 0; i < 40; i++) { const an = (i / 40) * Math.PI * 2; if (i % 10 === 9) continue; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 0.2), glow(i % 4 === 0 ? STORM.wh : STORM.cy)); sg.position.set(Math.cos(an) * R, 0.55, Math.sin(an) * R); sg.rotation.y = -an + Math.PI / 2; ring.add(sg); }
  for (let i = 0; i < 6; i++) { const an = (i / 6) * Math.PI * 2; const rn = makeBolt(0.5, 0.1, 3, STORM.ye, '#fffbe0'); rn.g.rotation.x = -Math.PI / 2; rn.g.position.set(Math.cos(an) * (R - 0.7), 0.58, Math.sin(an) * (R - 0.7)); ring.add(rn.g); }
  g.add(ring);
  // Rayos que caen en pilares alrededor, a destellos
  const pillars = [];
  for (let i = 0; i < 5; i++) {
    const an = (i / 5) * Math.PI * 2 + 0.3, b = makeBolt(7, 0.28, 8); b.g.position.set(Math.cos(an) * (R + 0.5), 0.1, cz + Math.sin(an) * (R + 0.5)); g.add(b.g); pillars.push({ b, ph: i * 1.3 });
  }
  const flash = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.95, R, 9, 24, 1, true), glow('#9fe8ff', 0.05)); flash.position.set(0, 4.5, cz); g.add(flash);
  // Lluvia fina dentro de la tormenta
  const rain = [];
  for (let i = 0; i < 34; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.5, 0.04), glow('#bfeaff', 0.7)); const an = i * 2.399, rr = R * (0.2 + ((i * 29) % 75) / 100); m.userData = { x: Math.cos(an) * rr, z: cz + Math.sin(an) * rr, off: (i * 0.137) % 1, sp: 0.9 + (i % 5) * 0.15 }; g.add(m); rain.push(m); }
  // Esquirlas de rayo en órbita
  const shards = [];
  for (let i = 0; i < 4; i++) { const b = makeBolt(0.8, 0.12, 4, STORM.ye, '#fffbe0'); g.add(b.g); shards.push(b); }
  g.userData.tick = (t) => {
    spear.userData.tick(t);
    ring.rotation.y = -t * 0.3;
    clouds.forEach(({ m, ph, y0 }) => { m.position.y = y0 + Math.sin(t * 1.2 + ph) * 0.08; });
    const strike = (i) => Math.sin(t * 1.1 + i * 1.3) > 0.55;
    pillars.forEach(({ b, ph }, i) => { const on = strike(i + ph); b.g.visible = on; if (on) b.set(Math.floor(t * 20) + i * 13); });
    flash.material.opacity = 0.04 + (pillars.some((_, i) => strike(i + pillars[i].ph)) ? 0.07 : 0);
    rain.forEach((m) => { const f = (t * m.userData.sp * 0.7 + m.userData.off) % 1; m.position.set(m.userData.x, 8 - f * 8, m.userData.z); });
    shards.forEach((b, i) => {
      const an = t * 0.9 + (i / shards.length) * Math.PI * 2, rr = R * 0.9;
      b.g.position.set(Math.cos(an) * rr, (quad ? c.top : c.neck) - 1.0 + Math.sin(t * 1.7 + i * 1.3) * 0.4 + (i % 2) * 0.5, cz + Math.sin(an) * rr);
      b.g.rotation.set(0, -an, 0.3); b.set(Math.floor(t * 10) + i * 5);
    });
  };
  g.userData.skin = 'trueno';
  return g;
}

/* ======================= Skin "astronauta" (Épica): casco de cristal, mochila de oxígeno y bandera ======================= */
/** Caja de la cabeza (en coordenadas locales de la cabeza) a partir de sus mallas, para que el casco se ajuste a cada personaje. */
export function headBounds(head) {
  head.updateWorldMatrix(true, true);
  const inv = new THREE.Matrix4().copy(head.matrixWorld).invert();
  const box = new THREE.Box3();
  head.traverse((o) => {
    if (!o.isMesh || !o.geometry) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    o.updateWorldMatrix(true, false);
    box.union(o.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld)));
  });
  return box.isEmpty() ? null : box;
}

export function buildHelmet(fit, hb = null) {
  const g = new THREE.Group();
  // Medidas del casco: la caja real de la cabeza (orejas, cuernos y hocico incluidos) más un margen
  let cx = 0, cy = fit.y - 0.45, zc = fit.cz + 0.12, W = fit.w + 0.55, H = 2.05, D = fit.d + 0.6;
  if (hb) {
    const pad = { x: 0.28, top: 0.3, bot: 0.34, front: 0.3, back: 0.22 };
    const x0 = hb.min.x - pad.x, x1 = hb.max.x + pad.x, y0 = hb.min.y - pad.bot, y1 = hb.max.y + pad.top, z0 = hb.min.z - pad.back, z1 = hb.max.z + pad.front;
    W = Math.max(x1 - x0, 1.6); H = y1 - y0; D = z1 - z0;
    cx = (x0 + x1) / 2; cy = (y0 + y1) / 2; zc = (z0 + z1) / 2;
  }
  const glassM = new THREE.MeshLambertMaterial({ color: '#bfe6ff', emissive: '#2a5a80', transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
  const white = new THREE.MeshLambertMaterial({ color: '#f4f6fb', emissive: '#4a5060' });
  const gray = solid('#aeb6c8');
  box(g, W, H, D, cx, cy, zc, glassM);                                             // burbuja
  box(g, W - 0.3, 0.12, D - 0.3, cx, cy + H / 2 + 0.04, zc, glassM);              // tapa redondeada
  box(g, W + 0.12, 0.34, D + 0.12, cx, cy - H / 2 + 0.14, zc, white);            // aro del cuello
  box(g, W + 0.18, 0.08, D + 0.18, cx, cy - H / 2 + 0.36, zc, gray);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(g, 0.1, H - 0.2, 0.1, cx + sx * W / 2, cy + 0.1, zc + sz * D / 2, white);   // postes del casco
  box(g, W, 0.1, 0.1, cx, cy + H / 2 - 0.02, zc + D / 2, white);
  box(g, 0.34, 0.12, 0.05, cx - W / 2 + 0.3, cy + H / 2 - 0.35, zc + D / 2 + 0.03, white);   // brillo
  box(g, 0.12, 0.42, 0.05, cx - W / 2 + 0.25, cy + H / 2 - 0.65, zc + D / 2 + 0.03, white);
  // Antena con luz intermitente
  box(g, 0.08, 0.5, 0.08, cx + W / 2 - 0.2, cy + H / 2 + 0.3, zc - 0.2, gray);
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), new THREE.MeshBasicMaterial({ color: '#ff3b3b' }));
  bulb.position.set(cx + W / 2 - 0.2, cy + H / 2 + 0.62, zc - 0.2);
  g.add(bulb);
  // Parche de la misión en el aro
  box(g, 0.34, 0.2, 0.05, cx, cy - H / 2 + 0.14, zc + D / 2 + 0.09, solid('#ff4b63'));
  box(g, 0.14, 0.14, 0.06, cx, cy - H / 2 + 0.14, zc + D / 2 + 0.12, solid('#ffffff'));
  // Mini satélite que orbita el casco
  const sat = new THREE.Group(); g.add(sat);
  box(sat, 0.2, 0.2, 0.2, 0, 0, 0, solid('#ffd23f'));
  for (const sx of [-1, 1]) box(sat, 0.36, 0.22, 0.04, sx * 0.3, 0, 0, new THREE.MeshLambertMaterial({ color: '#35a8ff', emissive: '#103a70' }));
  box(sat, 0.05, 0.16, 0.05, 0, 0.16, 0, gray);
  g.userData.tick = (t) => {
    bulb.material.color.set(Math.sin(t * 5) > 0 ? '#ff3b3b' : '#5a1010');
    const a = t * 0.9;
    sat.position.set(cx + Math.cos(a) * (W / 2 + 0.75), cy + H / 2 + 0.55 + Math.sin(a * 2) * 0.12, zc + Math.sin(a) * (D / 2 + 0.75));
    sat.rotation.y = -a;
  };
  g.userData.skin = 'astronauta';
  return g;
}

function buildAstronautBody(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  const g = new THREE.Group();
  const white = new THREE.MeshLambertMaterial({ color: '#f4f6fb', emissive: '#4a5060' });
  const gray = solid('#aeb6c8'), dark = solid('#4b5468'), blue = solid('#35a8ff'), red = solid('#ff4b63');
  const pack = new THREE.Group();
  box(pack, 1.5, 1.5, 0.9, 0, 0, 0, white);                           // mochila de soporte vital
  box(pack, 1.62, 0.16, 1.0, 0, 0.68, 0, gray);
  box(pack, 1.62, 0.16, 1.0, 0, -0.68, 0, gray);
  for (const sx of [-1, 1]) box(pack, 0.4, 1.1, 0.12, sx * 0.38, 0, -0.5, blue);   // tanques
  box(pack, 1.0, 0.36, 0.06, 0, 0.1, 0.48, dark);                      // panel de control
  for (let i = 0; i < 3; i++) box(pack, 0.16, 0.16, 0.08, -0.32 + i * 0.32, 0.1, 0.52, [red, solid('#4be06a'), solid('#ffd23f')][i]);
  if (c.mode === 'drape') { pack.position.set(0, c.top + 0.5, c.z0 + 1.0); }
  else { pack.position.set(0, c.neck - 0.95, c.back - 0.5); }
  g.add(pack);
  // Mangueras de oxígeno hacia el casco
  const hose = c.mode === 'drape' ? [[0.75, c.top + 0.2, c.z0 + 1.5]] : [[0.5, c.neck - 0.2, c.back - 0.1]];
  hose.forEach(([x, y, z]) => { for (const sx of [-1, 1]) box(g, 0.12, 0.12, 0.7, sx * x, y, z, dark); });
  // Bandera plantada con estrella
  const ftop = Math.max(c.scepter[2], 3.2);
  const flag = new THREE.Group();
  // Atrás y al costado: lejos del casco (que ocupa la parte delantera) y de la mochila
  const half = c.mode === 'drape' ? c.hw : c.tw + 0.3;
  flag.position.set(half + 0.85, 0, c.mode === 'drape' ? c.z0 + 0.1 : c.back - 0.3);
  box(flag, 0.14, ftop, 0.14, 0, ftop / 2, 0, gray);
  box(flag, 0.2, 0.2, 0.2, 0, ftop + 0.08, 0, solid('#ffd23f'));
  const cloth = new THREE.Group();
  cloth.position.set(0.07, ftop - 0.55, 0);
  const bands = ['#006847', '#ffffff', '#ce1126'].map((col, i) => {
    const bg = new THREE.Group();
    bg.position.x = 0.25 + i * 0.5;
    box(bg, 0.5, 1.0, 0.07, 0, 0, 0, new THREE.MeshLambertMaterial({ color: col, emissive: i === 1 ? '#555555' : '#101010' }));
    cloth.add(bg);
    return bg;
  });
  box(bands[1], 0.26, 0.26, 0.05, 0, 0, 0.05, solid('#8a5a2b'));       // escudo (águila sobre nopal)
  box(bands[1], 0.34, 0.1, 0.05, 0, -0.2, 0.05, solid('#2e8b3a'));
  box(bands[1], 0.12, 0.1, 0.05, 0.02, 0.17, 0.06, solid('#6b4220'));
  flag.add(cloth);
  g.add(flag);
  // Propulsores de la mochila con llamas que parpadean
  const fl = [];
  for (const sx of [-1, 1]) {
    const f = new THREE.Group(); f.position.set(sx * 0.38, -0.95, -0.5); pack.add(f);
    box(f, 0.3, 0.14, 0.3, 0, 0.05, 0, dark);
    const o = box(f, 0.22, 0.5, 0.22, 0, -0.25, 0, new THREE.MeshBasicMaterial({ color: '#ff9a1f' }));
    const i = box(f, 0.12, 0.34, 0.12, 0, -0.2, 0, new THREE.MeshBasicMaterial({ color: '#fff3a0' }));
    fl.push({ o, i, ph: sx > 0 ? 0 : 1.7 });
  }
  box(pack, 0.5, 0.3, 0.05, 0, -0.35, 0.48, solid('#ff4b63'));          // placa de la misión
  box(pack, 0.3, 0.1, 0.06, 0, -0.35, 0.52, solid('#ffffff'));
  // Rocas lunares junto al pie de la bandera
  [[0.7, 0.3, 0.45], [-0.55, 0.9, 0.3], [0.2, -0.7, 0.26], [1.2, -0.3, 0.2]].forEach(([rx, rz, rs], i) => {
    const rk = box(flag, rs * 1.2, rs * 0.7, rs, rx, rs * 0.35, rz, solid(i % 2 ? '#8e97ab' : '#aab2c4'));
    rk.rotation.y = i * 0.9;
  });
  // Estrellitas que titilan alrededor
  const stars = [];
  for (let i = 0; i < 9; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), new THREE.MeshBasicMaterial({ color: i % 3 ? '#ffffff' : '#ffe45a' }));
    const ang = i * 2.4, rr = 2.6 + (i % 3) * 0.5;
    m.position.set(Math.sin(ang) * rr, 2.4 + (i % 4) * 0.75, Math.cos(ang) * rr * 0.8);
    g.add(m); stars.push(m);
  }
  g.userData.tick = (t) => {
    stars.forEach((m, i) => { const k = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7); m.scale.setScalar(0.4 + k * 0.9); });
    fl.forEach((f) => { const k = 0.7 + 0.5 * Math.abs(Math.sin(t * 14 + f.ph)); f.o.scale.y = k; f.o.position.y = -0.0 - 0.25 * k; f.i.scale.y = k * 0.9; f.i.position.y = -0.0 - 0.2 * k; });
    cloth.rotation.y = Math.sin(t * 2.4) * 0.1; bands.forEach((m, i) => { m.position.z = Math.sin(t * 4 + i * 1.2) * 0.05; m.rotation.y = Math.sin(t * 4 + i * 1.2) * 0.12; }); };
  g.userData.skin = 'astronauta';
  return g;
}

/* ======================= Skin "de cumpleaños" (Muy rara, no se vende): gorro de fiesta y espanta suegras ======================= */
const MOUTH = {
  oveja:   { y: -0.5,  z: 1.03 },
  perro:   { y: -0.55, z: 1.38 },
  gato:    { y: -0.42, z: 1.08 },
  borrego: { y: -0.6,  z: 1.55 },
  vaca:    { y: -0.6,  z: 1.18 },
  zorro:   { y: -0.52, z: 1.42 },
  jirafa:  { y: -0.45, z: 1.28 },
  cerdo:   { y: -0.55, z: 1.3 },
};
function buildPartyHead(fit, charId) {
  const g = new THREE.Group();
  const { w, cz } = fit;
  const cols = ['#ff5fa2', '#ffd23f', '#35d0ff', '#8fe04b'].map((c) => new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: 0.18 }));
  const white = solid('#ffffff');
  // Gorro de fiesta cónico con rayas y lunares
  const hat = new THREE.Group();
  hat.position.set(0, fit.y + 0.12, cz);
  hat.rotation.z = -0.14;
  const n = 6;
  for (let i = 0; i < n; i++) {
    const k = 1 - i / n;
    const sw = (w * 0.62) * k + 0.12;
    box(hat, sw, 0.3, sw, 0, 0.15 + i * 0.28, 0, cols[i % cols.length]);
    if (i % 2 === 0 && i < 4) box(hat, 0.1, 0.1, 0.05, sw * 0.2, 0.15 + i * 0.28, sw / 2 + 0.03, white);
  }
  const pom = new THREE.Group();
  pom.position.set(0, 0.15 + n * 0.28 + 0.08, 0);
  box(pom, 0.3, 0.3, 0.3, 0, 0, 0, white);
  box(pom, 0.18, 0.18, 0.18, 0.15, 0.1, 0.1, cols[0]);
  box(pom, 0.18, 0.18, 0.18, -0.12, 0.05, -0.1, cols[2]);
  hat.add(pom);
  g.add(hat);
  // Goma elástica bajo la barbilla (a los lados)
  for (const sx of [-1, 1]) box(g, 0.05, 0.9, 0.05, sx * (w * 0.32), fit.y - 0.35, cz + 0.1, solid('#e8e8e8'));
  // Espanta suegras en la boca
  const m = MOUTH[charId] || MOUTH.oveja;
  const horn = new THREE.Group();
  horn.position.set(0, m.y, m.z);
  horn.rotation.x = -0.12;
  box(horn, 0.24, 0.2, 0.2, 0, 0, 0.04, solid('#ffd23f'));            // boquilla
  for (let i = 0; i < 4; i++) box(horn, 0.18, 0.16, 0.2, 0, 0, 0.2 + i * 0.2, i % 2 ? cols[1] : cols[0]);   // tubo rayado
  const tip = new THREE.Group();
  tip.position.set(0, 0, 1.0);
  const seg = [];
  for (let i = 0; i < 6; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.22), cols[(i + 2) % cols.length]);
    b.position.set(0, i * 0.01, 0.11 + i * 0.22);
    tip.add(b); seg.push(b);
  }
  horn.add(tip);
  g.add(horn);
  g.userData.tick = (t) => {
    const k = 0.15 + 0.85 * Math.abs(Math.sin(t * 1.3));       // el espanta suegras se desenrolla y se enrolla
    seg.forEach((b, i) => { const on = i / seg.length < k; b.visible = on; b.position.y = i * 0.02 * k + (i / seg.length) * k * 0.12; });
  };
  g.userData.skin = 'cumple';
  return g;
}

/* ======================= Skin "disco" (Mítica): afro, lentes de sol, diadema neón, chaqueta de lentejuelas, pista de baile y bola de espejos ======================= */
function buildDiscoHead(fit, charId) {
  const g = new THREE.Group();
  const { w, d, cz } = fit, e = EYE[charId] || EYE.oveja;
  const hairA = solid('#2e1a10'), hairB = solid('#432616'), hairC = solid('#1f110a');
  const glint = glow('#ff9ad8');
  // Afro: esfera de vóxeles que rodea la parte alta de la cabeza (deja libre la cara)
  const cs = 0.42, rx = w * 0.9 + 0.2, ry = 0.85, rz = d * 0.9 + 0.2, cy = fit.y + 0.2 + ry * 0.5;
  const nx = Math.ceil(rx / cs), ny = Math.ceil(ry / cs), nz = Math.ceil(rz / cs);
  const afro = new THREE.Group(); g.add(afro);
  const sparkles = [];
  let n = 0;
  for (let ix = -nx; ix <= nx; ix++) for (let iy = -ny; iy <= ny; iy++) for (let iz = -nz; iz <= nz; iz++) {
    const x = ix * cs, y = cy + iy * cs, z = cz - 0.12 + iz * cs;
    if ((x / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz + 0.12) / rz) ** 2 > 1) continue;
    if (y < fit.y + 0.16) continue;                                                       // no baja de la frente
    if (Math.abs(x) < w / 2 - 0.12 && Math.abs(z - cz) < d / 2 - 0.12 && y < fit.y + 0.3) continue;   // lo que queda dentro de la cabeza
    if (z > cz + d / 2 - 0.1 && y < fit.y + 0.62) continue;                                // frente despejada
    const h = Math.sin(ix * 12.9898 + iy * 78.233 + iz * 37.719) * 43758.5453; const r = h - Math.floor(h);
    const m = box(afro, cs * 1.02, cs * 1.02, cs * 1.02, x, y, z, r < 0.34 ? hairA : r < 0.7 ? hairB : hairC);
    if (r > 0.94) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.07), glint); s.position.set(x, y, z).add({ x: 0, y: 0, z: 0 }); s.position.set(x + (x > 0 ? 0.22 : -0.22) * 0, y, z + (z > cz ? cs * 0.55 : -cs * 0.55)); afro.add(s); sparkles.push(s); }
    n++;
  }
  // Diadema neón
  const bw = w + 0.14, bd = d + 0.14, by = fit.y + 0.06, bh = 0.2;
  const pink = new THREE.MeshLambertMaterial({ color: '#ff2fa0', emissive: '#a0005a' }), cyan = new THREE.MeshLambertMaterial({ color: '#2fe0ff', emissive: '#007a9a' }), yel = new THREE.MeshLambertMaterial({ color: '#ffe23a', emissive: '#8a7000' });
  const tri = [pink, cyan, yel];
  const band = new THREE.Group(); g.add(band);
  for (let i = 0; i < 3; i++) {
    const yy = by + (i - 1) * 0.0, z0 = i * 0.0;
    void yy; void z0;
  }
  box(band, bw, bh * 0.5, 0.1, 0, by + bh * 0.25, cz + bd / 2, pink); box(band, bw, bh * 0.5, 0.1, 0, by - bh * 0.25, cz + bd / 2, cyan);
  box(band, bw, bh * 0.5, 0.1, 0, by + bh * 0.25, cz - bd / 2, pink); box(band, bw, bh * 0.5, 0.1, 0, by - bh * 0.25, cz - bd / 2, cyan);
  for (const sx of [-1, 1]) { box(band, 0.1, bh * 0.5, bd, sx * bw / 2, by + bh * 0.25, cz, pink); box(band, 0.1, bh * 0.5, bd, sx * bw / 2, by - bh * 0.25, cz, cyan); }
  void tri;
  // Lentes de sol de espejo (rosa → morado)
  const frame = solid('#101018'), lens = new THREE.MeshLambertMaterial({ color: '#b43cff', emissive: '#5a14a0' }), lens2 = new THREE.MeshLambertMaterial({ color: '#ff5ac8', emissive: '#a01a78' }), shine = glow('#ffffff');
  const glass2 = [];
  if (e.front) {
    for (const sx of [-1, 1]) {
      box(g, 0.74, 0.58, 0.14, sx * e.x, e.y, e.z + 0.1, frame);
      box(g, 0.6, 0.44, 0.16, sx * e.x, e.y + 0.0, e.z + 0.12, lens);
      box(g, 0.6, 0.18, 0.17, sx * e.x, e.y - 0.13, e.z + 0.125, lens2);
      const gl = box(g, 0.16, 0.06, 0.18, sx * e.x - 0.15, e.y + 0.14, e.z + 0.135, shine); glass2.push(gl);
      box(g, 0.1, 0.1, e.d * 0.6, sx * (e.x + 0.4), e.y + 0.05, e.z - e.d * 0.3 + 0.05, frame);
    }
    box(g, e.x * 2 - 0.6, 0.12, 0.14, 0, e.y + 0.12, e.z + 0.1, frame);
  } else {
    for (const sx of [-1, 1]) {
      const px = sx * (e.x + 0.06);
      box(g, 0.14, 0.58, 0.74, px, e.y, e.z, frame);
      box(g, 0.16, 0.44, 0.6, px + sx * 0.02, e.y, e.z, lens);
      box(g, 0.17, 0.18, 0.6, px + sx * 0.03, e.y - 0.13, e.z, lens2);
      glass2.push(box(g, 0.18, 0.06, 0.16, px + sx * 0.04, e.y + 0.14, e.z + 0.15, shine));
      box(g, 0.1, 0.1, 0.5, px, e.y + 0.1, e.z - 0.6, frame);
      // Puente: del frente de cada lente, por delante de la cara
      const fz = e.cz + e.d / 2 + 0.06;
      box(g, 0.1, 0.12, fz - e.z - 0.3, px, e.y + 0.12, (fz + e.z + 0.3) / 2, frame);
    }
    box(g, (e.x + 0.06) * 2 + 0.1, 0.12, 0.1, 0, e.y + 0.12, e.cz + e.d / 2 + 0.06, frame);
  }
  g.userData.tick = (t) => {
    glass2.forEach((s, i) => { s.visible = Math.sin(t * 3 + i * 2) > -0.4; });
    sparkles.forEach((s, i) => { s.scale.setScalar(0.4 + 1.1 * Math.max(0, Math.sin(t * 5 + i * 1.7))); });
    afro.rotation.z = Math.sin(t * 2) * 0.012;
  };
  g.userData.skin = 'disco';
  return g;
}

/** Nota musical de vóxeles: corchea (♪) o dos corcheas unidas (♫). */
function buildNote(color, double) {
  const n = new THREE.Group();
  const m = glow(color);
  const head = (x, y) => { const h = box(n, 0.3, 0.22, 0.12, x, y, 0, m); h.rotation.z = 0.35; };
  if (!double) {
    head(0, 0); box(n, 0.07, 0.8, 0.1, 0.13, 0.4, 0, m); box(n, 0.2, 0.1, 0.1, 0.25, 0.78, 0, m); box(n, 0.12, 0.1, 0.1, 0.33, 0.62, 0, m);
  } else {
    head(-0.25, 0); head(0.3, -0.1);
    box(n, 0.07, 0.8, 0.1, -0.12, 0.4, 0, m); box(n, 0.07, 0.8, 0.1, 0.43, 0.3, 0, m);
    const bm = box(n, 0.62, 0.14, 0.1, 0.16, 0.76, 0, m); bm.rotation.z = -0.1;
  }
  n.scale.setScalar(0.38);
  return n;
}

/** Pista de baile cuadrada que calza exacto con la base del visor (5.6 × 5.6): una capa sobre la mesa, al ras de sus bordes. */
export function buildDanceFloor(size = 5.6, n = 6) {
  const g = new THREE.Group();
  const cell = size / n, tiles = [];
  const under = new THREE.Mesh(new THREE.BoxGeometry(size, 0.05, size), new THREE.MeshBasicMaterial({ color: '#15102c' })); under.position.y = 0.04; g.add(under);
  for (let ix = 0; ix < n; ix++) for (let iz = 0; iz < n; iz++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(cell - 0.05, 0.06, cell - 0.05), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    m.position.set((ix - (n - 1) / 2) * cell, 0.085, (iz - (n - 1) / 2) * cell); g.add(m); tiles.push({ m, ix, iz });
  }
  g.userData.tick = (t) => tiles.forEach(({ m, ix, iz }, i) => { const hue = ((ix + iz) * 0.09 + t * 0.35) % 1; m.material.color.setHSL(hue < 0 ? hue + 1 : hue, 1, 0.5 + 0.12 * Math.sin(t * 6 + i)); });
  return g;
}

function buildDiscoBody(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  const g = new THREE.Group();
  const jacket = new THREE.MeshLambertMaterial({ color: '#ff2fa0', emissive: '#7a0048' }), jacket2 = new THREE.MeshLambertMaterial({ color: '#8a24e0', emissive: '#380a78' });
  const trim = new THREE.MeshLambertMaterial({ color: '#2fe0ff', emissive: '#006a88' });
  const pal = {
    main: jacket, dark: jacket2, gold: trim,
    collar: (parent, w, h, d, x, y, z) => {
      box(parent, w, h, d, x, y, z, trim);
      const n = Math.max(2, Math.round(w / 0.6));
      for (let i = 0; i < n; i++) box(parent, 0.12, 0.12, d + 0.02, x - w / 2 + (i + 0.5) * (w / n), y, z, solid('#ffffff'));
    },
  };
  capeInto(g, c, pal);
  // Lentejuelas que titilan sobre la chaqueta
  const seq = [];
  const sqm = [glow('#ffffff'), glow('#ffe23a'), glow('#7ff0ff')];
  for (let i = 0; i < 12; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.14), sqm[i % 3]);
    if (c.mode === 'drape') m.position.set((hash01(i * 1.7) - 0.5) * c.hw * 1.7, c.top + 0.12, c.z0 + hash01(i * 3.3) * (c.z1 - c.z0));
    else m.position.set((hash01(i * 1.7) - 0.5) * c.tw * 1.5, c.neck - 0.6 - hash01(i * 3.3) * (c.neck - c.bottom - 0.9), c.back - 0.12 + (c.hips - c.back) * 0.2), m.rotation.x = Math.PI / 2;
    g.add(m); seq.push(m);
  }
  // Pista de baile iluminada
  const R = c.mode === 'drape' ? 3.3 : 2.5, cell = 0.86, oz = c.mode === 'drape' ? 0.2 : -0.1;
  const floor = new THREE.Group(); floor.position.set(0, 0, oz); g.add(floor);
  g.userData.floor = floor;   // el visor puede cambiarla por una pista que calce exacto con la base (ver buildDanceFloor)
  const tiles = [];
  const K = Math.ceil(R / cell);
  for (let ix = -K; ix <= K; ix++) for (let iz = -K; iz <= K; iz++) {
    if (Math.hypot(ix * cell, iz * cell) > R) continue;
    const m = new THREE.Mesh(new THREE.BoxGeometry(cell - 0.06, 0.05, cell - 0.06), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    m.position.set(ix * cell, 0.045, iz * cell); floor.add(m); tiles.push({ m, ix, iz });
  }
  // Bola de espejos sobre un pedestal
  const [sx, sz, top] = c.scepter;
  const stand = new THREE.Group(); stand.position.set(Math.abs(sx) * 1.4 + 0.3, 0, sz - 1.5); g.add(stand);
  const H = top * 0.8;
  box(stand, 0.7, 0.14, 0.7, 0, 0.07, 0, solid('#1a1a24')); box(stand, 0.14, H, 0.14, 0, H / 2, 0, solid('#c8d0e0')); box(stand, 0.3, 0.12, 0.3, 0, H, 0, solid('#c8d0e0'));
  const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(0.78, 1), new THREE.MeshLambertMaterial({ color: '#e8f0ff', emissive: '#5a6a9a', flatShading: true }));
  ball.position.y = H + 0.8; stand.add(ball);
  const bhalo = new THREE.Mesh(new THREE.SphereGeometry(1.15, 12, 10), glow('#bfd2ff', 0.18)); bhalo.position.y = H + 0.8; stand.add(bhalo);
  const spots = [];
  for (let i = 0; i < 9; i++) { const s = buildNote(['#ffffff', '#ff5ac8', '#7ff0ff', '#ffe23a'][i % 4], i % 2 === 1); g.add(s); spots.push(s); }
  // Destellos de colores alrededor
  const cy = c.mode === 'drape' ? c.top - 0.4 : c.neck - 0.3, orad = c.mode === 'drape' ? 3.1 : 2.3;
  g.userData.tick = (t) => {
    ball.rotation.y = t * 0.9; bhalo.scale.setScalar(1 + Math.sin(t * 4) * 0.1);
    tiles.forEach(({ m, ix, iz }, i) => { const hue = ((ix + iz) * 0.09 + t * 0.35) % 1; m.material.color.setHSL(hue < 0 ? hue + 1 : hue, 1, 0.5 + 0.12 * Math.sin(t * 6 + i)); });
    seq.forEach((m, i) => { m.scale.setScalar(0.3 + 1.2 * Math.max(0, Math.sin(t * 4 + i * 1.9))); });
    spots.forEach((s, i) => {
      const a = t * (0.9 + (i % 3) * 0.2) + i * 0.7;
      s.position.set(Math.cos(a) * orad, cy + Math.sin(t * 2 + i) * 0.9 + (i % 4) * 0.35, oz + Math.sin(a) * orad); s.rotation.y = Math.sin(t * 1.5 + i) * 0.5; s.rotation.z = Math.sin(t * 2.2 + i * 1.3) * 0.18;
    });
  };
  g.userData.skin = 'disco';
  return g;
}
const hash01 = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ======================= Skin "vaquero" (Rara): sombrero de vaquero y una paja en la boca ======================= */
function buildCowboy(fit, charId) {
  const g = new THREE.Group();
  const { w, d, cz } = fit;
  const felt = new THREE.MeshLambertMaterial({ color: '#8a5a2b' }), feltDk = solid('#6b4220'), band = solid('#2a1a10'), buckle = new THREE.MeshLambertMaterial({ color: '#ffd23f', emissive: '#6a4a00' });
  const lift = { oveja: 0.14, perro: 0, gato: 0, borrego: 0.16, vaca: 0, zorro: 0.14, jirafa: 0, cerdo: 0 }[charId] ?? 0.2;
  const hat = new THREE.Group(); hat.position.set(0, fit.y + 0.08 + lift, cz); hat.rotation.z = -0.05; g.add(hat);
  // Ala ancha, curvada hacia arriba en los lados
  const bw = w * 1.45, bd = d * 1.3;
  box(hat, bw * 0.7, 0.12, bd, 0, 0, 0, feltDk);
  for (const sx of [-1, 1]) { const s = box(hat, bw * 0.22, 0.12, bd * 0.96, sx * bw * 0.4, 0.1, 0, felt); s.rotation.z = sx * -0.38; }
  const fr = box(hat, bw * 0.62, 0.12, bd * 0.12, 0, 0.04, bd * 0.5, felt); fr.rotation.x = 0.2;
  // Copa con hendidura y cinta
  const cw = w * 0.74, cd = d * 0.74;
  box(hat, cw, 0.55, cd, 0, 0.36, 0, felt);
  box(hat, cw * 1.04, 0.16, cd * 1.04, 0, 0.2, 0, band);
  box(hat, 0.2, 0.2, 0.06, 0, 0.2, cd * 0.53, buckle);
  for (const sx of [-1, 1]) box(hat, cw * 0.4, 0.22, cd * 0.96, sx * cw * 0.3, 0.74, 0, felt);
  box(hat, cw * 0.34, 0.14, cd * 0.92, 0, 0.7, 0, feltDk);
  // Paja entre los dientes
  const m = MOUTH[charId] || MOUTH.oveja;
  const straw = new THREE.Group(); straw.position.set(m.x || 0.18, m.y + 0.04, m.z); straw.rotation.x = -0.45; straw.rotation.y = 0.12; g.add(straw);
  const gold = solid('#e8c84a'), gold2 = solid('#c9a52e');
  box(straw, 0.09, 0.09, 1.25, 0, 0, 0.5, gold);
  box(straw, 0.12, 0.12, 0.3, 0, 0, 1.2, gold2);
  box(straw, 0.05, 0.05, 0.28, 0.05, 0.05, 1.45, gold);
  box(straw, 0.05, 0.05, 0.28, -0.05, 0.03, 1.45, gold2);
  g.userData.tick = (t) => { straw.rotation.x = -0.45 + Math.sin(t * 1.6) * 0.05; };
  g.userData.skin = 'vaquero';
  return g;
}

/* ======================= Skin "de navidad" (Rara, no se vende): gorro de Santa ======================= */
function buildSantaHat(fit) {
  const g = new THREE.Group();
  const { w, d, cz } = fit;
  const red = new THREE.MeshLambertMaterial({ color: '#d8202f', emissive: '#4a0508', emissiveIntensity: 0.25 });
  const redDk = solid('#b01522');
  const white = solid('#ffffff');
  const hat = new THREE.Group();
  hat.position.set(0, fit.y + 0.1, cz);
  // Ribete blanco que rodea la cabeza
  const bw = w * 0.92, bd = d * 0.92, bh = 0.34;
  box(hat, bw, bh, bd, 0, bh / 2, 0, white);
  // Cuerpo del gorro: capas que se estrechan y se doblan hacia atrás
  const layers = 5;
  let y = bh;
  for (let i = 0; i < layers; i++) {
    const k = 1 - i * 0.16;
    const sw = bw * 0.9 * k, sd = bd * 0.86 * k, lh = 0.3;
    box(hat, sw, lh, sd, 0, y + lh / 2, -i * 0.13, i % 2 ? redDk : red);
    y += lh;
  }
  // Punta caída hacia un lado con la borla
  const tip = new THREE.Group();
  tip.position.set(0, y, -layers * 0.13);
  for (let i = 0; i < 5; i++) {
    const s = 0.62 - i * 0.05;
    box(tip, s, s, s, 0.12 + i * 0.3, -0.05 - i * 0.26, -0.05 * i, i % 2 ? redDk : red);
  }
  const pom = new THREE.Group();
  pom.position.set(1.55, -1.55, -0.2);
  box(pom, 0.6, 0.6, 0.6, 0, 0, 0, white);
  box(pom, 0.38, 0.38, 0.38, 0.14, 0.18, 0.14, white);
  tip.add(pom);
  hat.add(tip);
  g.add(hat);
  g.userData.tick = (t) => { tip.rotation.x = Math.sin(t * 2) * 0.05; };
  g.userData.skin = 'navidad';
  return g;
}

/* ======================= Pase de Batalla · Día de Muertos (no se venden) =======================
 * cempasuchil (Rara) · catrin (Ultra rara) · catrina (Épica) · alebrije (Mítica) · mictlan (Legendaria) */
const DM = { or: '#ff8a14', or2: '#ffb52e', yel: '#ffd84a', grn: '#2f9a46', grn2: '#1f6e32', mag: '#e0267a', teal: '#14b8b0', pur: '#5b2a9e', bone: '#f4efe0', bone2: '#d9d2bd', ink: '#17132b', cy: '#5ff3ff', lime: '#9be22b' };
const dmat = (c, em = '#000000') => new THREE.MeshLambertMaterial({ color: c, emissive: em });
const bright = (c, k = 0.35) => new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: k });
const HAT_LIFT = { oveja: 0.14, perro: 0, gato: 0, borrego: 0.16, vaca: 0, zorro: 0.14, jirafa: 0, cerdo: 0 };

/** Flor de cempasúchil en vóxeles (mira a +z; rotar en y para orientarla). */
function marigold(parent, x, y, z, s, ry = 0, tone = 0) {
  const f = new THREE.Group(); f.position.set(x, y, z); f.rotation.y = ry; parent.add(f);
  const a = bright(tone ? DM.or2 : DM.or), b = bright(tone ? DM.yel : DM.or2), c = dmat('#b34a00', '#3a1600');
  const p = s / 5;
  box(f, p * 5, p, p * 0.8, 0, 0, 0, a);
  box(f, p, p * 5, p * 0.8, 0, 0, 0, a);
  box(f, p * 3, p * 3, p * 0.8, 0, 0, 0.03, b);
  box(f, p * 4, p * 2, p * 0.7, 0, 0, -0.02, a);
  box(f, p * 2, p * 2, p * 0.9, 0, 0, p * 0.45, c);
  return f;
}
function rose(parent, x, y, z, s, ry = 0, col = DM.mag) {
  const f = new THREE.Group(); f.position.set(x, y, z); f.rotation.y = ry; parent.add(f);
  const a = bright(col, 0.3), d = dmat('#7a0f3e', '#2a0516');
  box(f, s, s, s * 0.6, 0, 0, 0, a);
  box(f, s * 0.55, s * 0.55, s * 0.5, 0, 0, s * 0.25, d);
  box(f, s * 0.25, s * 0.25, s * 0.5, 0, 0, s * 0.45, a);
  return f;
}
function ring(n, fn) { for (let i = 0; i < n; i++) fn(i, (i / n) * Math.PI * 2); }
function backAnchor(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  return c.mode === 'drape' ? { c, y: c.top + 0.15, z: c.z0 + 0.35 } : { c, y: c.neck - 0.75, z: c.back - 0.12 };
}

/** Corona de cempasúchil (Rara): diadema de hojas con flores naranjas y pétalos que caen. */
function buildMarigoldCrown(fit) {
  const g = new THREE.Group();
  const { y, w, d, cz, h } = fit;
  const leaf = dmat(DM.grn, '#0a2a10'), leaf2 = dmat(DM.grn2, '#06180a');
  const yy = y + 0.12, t = 0.2, hh = h + 0.1;
  box(g, w + 0.1, hh, t, 0, yy, cz + d / 2, leaf);
  box(g, w + 0.1, hh, t, 0, yy, cz - d / 2, leaf2);
  box(g, t, hh, d, -w / 2, yy, cz, leaf2);
  box(g, t, hh, d, w / 2, yy, cz, leaf2);
  // hojitas que sobresalen
  ring(12, (i, a) => box(g, 0.14, 0.26 + (i % 2) * 0.12, 0.14, Math.sin(a) * (w / 2 + 0.02), yy + hh / 2 + 0.1, cz + Math.cos(a) * (d / 2 + 0.02), i % 2 ? leaf : leaf2));
  const ang = [0, 0.7, -0.7, 1.4, -1.4, 2.1, -2.1, Math.PI];
  ang.forEach((a, i) => marigold(g, Math.sin(a) * (w / 2 + 0.12), yy + 0.04, cz + Math.cos(a) * (d / 2 + 0.12), i === 0 ? 0.78 : i < 3 ? 0.62 : 0.5, a, i % 2));
  // pétalos que caen
  const pet = [];
  for (let i = 0; i < 5; i++) { const m = box(g, 0.1, 0.1, 0.04, 0, 0, 0, bright(i % 2 ? DM.or : DM.or2)); pet.push(m); }
  g.userData.tick = (tt) => pet.forEach((m, i) => {
    const k = ((tt * 0.35 + i / pet.length) % 1);
    const a = i * 1.3 + tt * 0.6;
    m.position.set(Math.sin(a) * (w / 2 + 0.3 + k * 0.25), yy + 0.7 - k * 1.7, cz + Math.cos(a) * (d / 2 + 0.3 + k * 0.25));
    m.rotation.set(tt * 2 + i, tt * 1.5, 0);
    m.material.opacity = 1;
  });
  g.userData.skin = 'cempasuchil';
  return g;
}

/** Calavera de azúcar (cubos) mirando a +z. */
function sugarSkull(parent, x, y, z, s, glowEyes = null) {
  const k = new THREE.Group(); k.position.set(x, y, z); parent.add(k);
  const bone = dmat(DM.bone, '#3a3a30'), eye = glowEyes ? bright(glowEyes, 0.9) : solid('#15102a');
  box(k, s, s * 0.85, s * 0.8, 0, 0, 0, bone);
  box(k, s * 0.62, s * 0.3, s * 0.7, 0, -s * 0.52, -s * 0.02, dmat(DM.bone2, '#2a2a22'));
  for (const sx of [-1, 1]) box(k, s * 0.24, s * 0.26, s * 0.1, sx * s * 0.22, s * 0.04, s * 0.41, eye);
  box(k, s * 0.1, s * 0.14, s * 0.1, 0, -s * 0.14, s * 0.41, solid('#15102a'));
  for (let i = -2; i <= 2; i++) box(k, s * 0.06, s * 0.16, s * 0.1, i * s * 0.1, -s * 0.5, s * 0.36, solid('#15102a'));
  return k;
}

/** Catrín (Ultra rara): sombrero de copa negro con calavera de azúcar y cempasúchil. */
function buildCatrinHat(fit, charId) {
  const g = new THREE.Group();
  const { w, d, cz } = fit;
  const hat = new THREE.Group(); hat.position.set(0, fit.y + 0.08 + (HAT_LIFT[charId] ?? 0.2), cz); g.add(hat);
  const black = dmat(DM.ink, '#05030f'), black2 = dmat('#251c48', '#07041a'), purple = dmat(DM.pur, '#1d0a4a'), gold = dmat('#ffc928', '#5a3a00');
  const bw = w * 1.3, bd = d * 1.3, cw = w * 0.8, cd = d * 0.8;
  box(hat, bw, 0.12, bd, 0, 0, 0, black2);
  box(hat, bw * 0.96, 0.05, bd * 0.96, 0, 0.085, 0, black);
  box(hat, cw, 1.05, cd, 0, 0.6, 0, black);
  box(hat, cw * 1.08, 0.1, cd * 1.08, 0, 1.17, 0, black2);
  box(hat, cw * 1.04, 0.3, cd * 1.04, 0, 0.3, 0, purple);
  box(hat, cw * 1.06, 0.06, cd * 1.06, 0, 0.47, 0, gold);
  box(hat, cw * 1.06, 0.06, cd * 1.06, 0, 0.13, 0, gold);
  sugarSkull(hat, 0, 0.3, cd / 2 + 0.16, 0.42);
  marigold(hat, cw / 2 + 0.12, 0.34, cd * 0.12, 0.62, Math.PI / 2);
  marigold(hat, cw / 2 + 0.1, 0.62, -cd * 0.14, 0.42, Math.PI / 2, 1);
  box(hat, 0.12, 0.2, 0.5, cw / 2 + 0.16, 0.1, -cd * 0.34, dmat(DM.grn, '#0a2a10'));
  g.userData.tick = (t) => { hat.rotation.z = Math.sin(t * 1.4) * 0.012; };
  g.userData.skin = 'catrin';
  return g;
}

/** Catrina (Épica): sombrero de ala ancha cubierto de flores y pluma, más rebozo. */
function buildCatrinaHat(fit, charId) {
  const g = new THREE.Group();
  const { w, d, cz } = fit;
  const hat = new THREE.Group(); hat.position.set(0, fit.y + 0.06 + (HAT_LIFT[charId] ?? 0.2), cz); hat.rotation.z = -0.1; g.add(hat);
  const dk = dmat('#2a1352', '#0b0420'), dk2 = dmat('#3c1c74', '#10052e'), teal = dmat(DM.teal, '#05403c');
  const bw = w * 1.75, bd = d * 1.6;
  box(hat, bw, 0.1, bd, 0, 0, 0, dk);
  for (const sx of [-1, 1]) { const s = box(hat, bw * 0.2, 0.1, bd * 0.95, sx * bw * 0.4, 0.1, 0, dk2); s.rotation.z = sx * -0.3; }
  box(hat, w * 0.78, 0.5, d * 0.78, 0, 0.3, 0, dk2);
  box(hat, w * 0.82, 0.18, d * 0.82, 0, 0.12, 0, teal);
  // Flores y rosas amontonadas del lado derecho
  marigold(hat, bw * 0.3, 0.42, bd * 0.18, 0.78, 0.5);
  marigold(hat, bw * 0.34, 0.34, -bd * 0.1, 0.62, 1.2, 1);
  rose(hat, bw * 0.18, 0.62, bd * 0.2, 0.42, 0.2, DM.mag);
  rose(hat, bw * 0.4, 0.5, bd * 0.02, 0.34, 0.9, '#ff5a9a');
  marigold(hat, -bw * 0.28, 0.3, bd * 0.2, 0.5, -0.4, 1);
  rose(hat, -bw * 0.34, 0.32, -bd * 0.05, 0.3, -1, DM.mag);
  // hojas y pluma
  for (let i = 0; i < 4; i++) box(hat, 0.16, 0.12, 0.34, bw * 0.2 + i * 0.22, 0.2, bd * 0.34 - i * 0.2, dmat(DM.grn, '#0a2a10'));
  const fe = new THREE.Group(); fe.position.set(bw * 0.2, 0.55, -bd * 0.1); hat.add(fe);
  // abanico de tres plumas anchas y curvas
  [[0.1, DM.mag, 4], [-0.45, DM.or, 5], [-0.95, DM.teal, 4]].forEach(([rz, col, n], k) => {
    const pl = new THREE.Group(); pl.rotation.z = rz; pl.rotation.x = -0.25; fe.add(pl);
    let x = 0, y = 0, ang = 0;
    for (let i = 0; i < n; i++) {
      const wd = 0.5 - i * 0.07;
      const seg = new THREE.Group(); seg.position.set(x, y, -i * 0.04); seg.rotation.z = ang; pl.add(seg);
      box(seg, wd, 0.34, 0.12, 0, 0.17, 0, bright(col, 0.32));
      box(seg, 0.06, 0.34, 0.14, 0, 0.17, 0, dmat('#fff0c0', '#4a3a10'));
      x += Math.sin(-ang) * 0.34; y += Math.cos(ang) * 0.34; ang -= 0.16;
    }
  });
  g.userData.tick = (t) => { fe.rotation.z = Math.sin(t * 1.8) * 0.05; };
  g.userData.skin = 'catrina';
  return g;
}
/** Catrín (Ultra rara): bastón con puño de calavera y flor de cempasúchil al pie (sin capa). */
function buildCatrinBody(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  const g = new THREE.Group();
  const gold = dmat('#ffc928', '#5a3a00');
  // Bastón con puño de calavera de azúcar
  const [cx, cz, ct] = c.scepter;
  const cane = new THREE.Group(); cane.position.set(cx, 0, cz); g.add(cane);
  box(cane, 0.16, ct - 0.5, 0.16, 0, (ct - 0.5) / 2, 0, dmat('#17132b', '#06040f'));
  box(cane, 0.24, 0.14, 0.24, 0, 0.3, 0, gold); box(cane, 0.24, 0.14, 0.24, 0, ct - 0.6, 0, gold);
  sugarSkull(cane, 0, ct - 0.1, 0, 0.55);
  box(cane, 0.7, 0.08, 0.7, 0, ct - 0.45, 0, gold);
  marigold(cane, 0.28, 0.45, 0.12, 0.5, 0.6);
  g.userData.skin = 'catrin';
  return g;
}
function buildCatrinaBody(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  const g = new THREE.Group();
  const orange = bright(DM.or2, 0.2);
  const pal = {
    main: dmat('#d41f7a', '#4a0a2a'), dark: dmat('#8e1253', '#2a0518'), gold: orange,
    collar: (parent, bw, bh, bd, x, y, z) => {
      box(parent, bw, bh, bd, x, y, z, dmat(DM.grn, '#0a2a10'));
      const n = Math.max(2, Math.round(bw / 0.55));
      for (let i = 0; i < n; i++) box(parent, 0.22, 0.22, bd + 0.04, x - bw / 2 + (i + 0.5) * (bw / n), y, z, bright(i % 2 ? DM.or : DM.or2, 0.3));
    },
  };
  capeInto(g, c, pal);
  // flores bordadas en el rebozo
  if (c.mode === 'drape') [[-0.5, -0.9], [0.45, -0.3], [-0.2, 0.3], [0.5, -1.3]].forEach(([fx, fz]) => box(g, 0.24, 0.05, 0.24, fx * c.hw, c.top + 0.1, fz, bright(DM.yel, 0.4)));
  else { const H = c.neck - c.bottom, rows = 6, step = H / rows; [[1, -0.24], [3, 0.22], [4, -0.1], [5, 0.26]].forEach(([i, fx]) => { const k = i / (rows - 1); box(g, 0.2, 0.2, 0.05, fx, c.neck - 0.17 - step * (i + 0.5), c.back + (c.hips - c.back) * k * k - 0.2, bright(DM.yel, 0.4)); }); }
  // Guirnalda de flores sobre el rebozo
  const garland = (x, y, z, tone) => { marigold(g, x, y, z, 0.42, 0, tone); };
  if (c.mode === 'drape') {
    for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) {
      const fz = c.z1 - 0.2 - i * ((c.z1 - c.z0 - 0.4) / 4);
      if (i % 2) rose(g, sx * c.hw, c.top - 0.12, fz, 0.3, Math.PI / 2, i % 4 === 1 ? DM.mag : '#ff5a9a');
      else marigold(g, sx * c.hw + sx * 0.1, c.top - 0.12, fz, 0.42, Math.PI / 2, i % 4);
      box(g, 0.1, 0.1, 0.34, sx * c.hw, c.top - 0.12, fz - 0.18, dmat(DM.grn, '#0a2a10'));
    }
  } else {
    for (let i = 0; i < 6; i++) { const k = i / 5; garland((i % 2 ? 1 : -1) * c.tw * 0.8, c.neck - 0.35 - k * 0.5, c.back - 0.3 + 0.0, i % 2); }
  }
  // Ramo de flores parado junto al personaje (en el lugar del cetro)
  const [bx, bz, btop] = c.scepter;
  const bq = new THREE.Group(); bq.position.set(bx, 0, bz); g.add(bq);
  box(bq, 0.14, btop * 0.8, 0.14, 0, btop * 0.4, 0, dmat(DM.grn, '#0a2a10'));
  for (const sx of [-1, 1]) box(bq, 0.5, 0.12, 0.2, sx * 0.3, btop * 0.45, 0, dmat(DM.grn2, '#06180a'));   // hojas
  const bh = btop * 0.8;
  marigold(bq, 0, bh + 0.15, 0, 0.9, 0.4); marigold(bq, 0.5, bh - 0.15, 0.2, 0.62, 1.1, 1); marigold(bq, -0.5, bh - 0.1, -0.1, 0.62, -0.7, 1);
  rose(bq, 0.25, bh + 0.5, 0.15, 0.4, 0.3, DM.mag); rose(bq, -0.3, bh + 0.42, 0.1, 0.34, -0.3, '#ff5a9a');
  // Pétalos que caen alrededor
  const pet = [];
  for (let i = 0; i < 10; i++) pet.push(box(g, 0.12, 0.12, 0.05, 0, 0, 0, bright(i % 3 === 0 ? DM.mag : i % 2 ? DM.or : DM.or2, 0.6)));
  g.userData.tick = (t) => pet.forEach((m, i) => {
    const k = ((t * 0.28 + i / pet.length) % 1), an = i * 1.9 + t * 0.4;
    m.position.set(Math.sin(an) * (2.3 + (i % 3) * 0.3), 3.8 - k * 3.6, Math.cos(an) * (2.3 + (i % 3) * 0.3));
    m.rotation.set(t * 2 + i, t * 1.5, 0);
  });
  g.userData.skin = 'catrina';
  return g;
}

/** Alebrije (Mítica): cuernos y cresta de colores, franja pintada, alas, cola y destellos. */
const ALE = [DM.mag, DM.teal, DM.or, DM.lime, DM.pur, DM.yel];
function buildAlebrijeHead(fit) {
  const g = new THREE.Group();
  const { y, w, d, cz } = fit;
  const yy = y + 0.1;
  // franja pintada alrededor de la cabeza
  const n = 9;
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + (i + 0.5) * (w / n);
    box(g, w / n, 0.2, 0.16, x, yy + (i % 2) * 0.06, cz + d / 2, bright(ALE[i % ALE.length], 0.3));
    box(g, w / n, 0.2, 0.16, x, yy + (i % 2) * 0.06, cz - d / 2, bright(ALE[(i + 2) % ALE.length], 0.3));
  }
  const m = Math.round(d / (w / n));
  for (let i = 0; i < m; i++) { const z = cz - d / 2 + (i + 0.5) * (d / m); for (const sx of [-1, 1]) box(g, 0.16, 0.2, d / m, sx * w / 2, yy + (i % 2) * 0.06, z, bright(ALE[(i + 1) % ALE.length], 0.3)); }
  // cuernos curvos con cubos de colores
  const horns = [];
  for (const sx of [-1, 1]) {
    const hg = new THREE.Group(); hg.position.set(sx * w * 0.3, yy + 0.15, cz); g.add(hg);
    for (let i = 0; i < 5; i++) {
      const s = 0.4 - i * 0.04;
      box(hg, s, s, s, sx * (0.1 + i * 0.1 + i * i * 0.025), 0.1 + i * 0.36, -i * 0.03, bright(ALE[(i + (sx > 0 ? 0 : 3)) % ALE.length], 0.3));
    }
    box(hg, 0.18, 0.18, 0.18, sx * (0.1 + 4 * 0.1 + 16 * 0.025 + 0.12), 0.1 + 4 * 0.36 + 0.28, -0.12, bright(DM.yel, 0.9));
    horns.push(hg);
  }
  // cresta central
  for (let i = 0; i < 4; i++) box(g, 0.26 - i * 0.03, 0.3, 0.46 - i * 0.04, 0, yy + 0.2 + i * 0.28, cz - 0.1 - i * 0.12, bright(ALE[(i + 1) % ALE.length], 0.3));
  g.userData.tick = (t) => horns.forEach((h, i) => { h.rotation.z = Math.sin(t * 1.6 + i * 1.5) * 0.04; });
  g.userData.skin = 'alebrije';
  return g;
}
// Alas de mariposa pintadas a mano: cuadrícula de cubos con borde oscuro, colores concéntricos y puntos blancos
const ALE_UP = [
  '....mmm.',
  '..mmaaam',
  '.maabbbm',
  '.mabcccm',
  'mabbcdcm',
  'mabcdocm',
  'mabbcdcm',
  '.mabcccm',
  '.maabbbm',
  '..mmaaam',
  '....mmm.',
];
const ALE_LO = [
  '.mmmm.',
  'mabbam',
  'mabcbm',
  '.mbobm',
  '..mbm.',
  '...m..',
];
function aleWing(sx, anchor) {
  const wg = new THREE.Group();
  wg.position.set(sx * 0.4, anchor.y, anchor.z);
  const pivot = new THREE.Group(); wg.add(pivot);
  const cell = 0.3;
  const pal = { m: '#2a0f4a', a: DM.mag, b: DM.or, c: DM.teal, d: DM.yel, o: '#ffffff' };
  const mats = {};
  const mat = (k) => (mats[k] ||= k === 'm' ? dmat(pal.m, '#0a0418') : bright(pal[k], k === 'o' ? 0.6 : 0.3));
  const make = (grid, y0, flip, phase) => {
    const part = new THREE.Group(); part.position.y = y0; pivot.add(part);
    const rows = grid.length;
    grid.forEach((row, r) => {
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === '.') continue;
        const m = box(part, cell * 0.98, cell * 0.98, 0.1, sx * (0.1 + c * cell), (rows / 2 - r) * cell, 0, mat(ch));
        // el color se alterna por ala para que no se vea repetido
        if (flip && ch !== 'm' && ch !== 'o') m.material = mat('abcd'[('abcd'.indexOf(ch) + 2) % 4]);
      }
    });
    part.userData.phase = phase;
    return part;
  };
  const up = make(ALE_UP, 0.95, false, 0);
  const lo = make(ALE_LO, -0.55, true, 0.7);
  up.rotation.y = sx * 0.55; lo.rotation.y = sx * 0.65; up.rotation.z = sx * -0.35; lo.rotation.z = sx * -0.2;
  wg.userData.pivot = pivot;
  wg.userData.parts = [up, lo];
  return wg;
}
function buildAlebrijeBody(charId) {
  const a = backAnchor(charId);
  const g = new THREE.Group();
  const wl = aleWing(-1, a), wr = aleWing(1, a);
  g.add(wl, wr);
  // cola de cubos con espiral
  const tail = new THREE.Group(); tail.position.set(0, a.c.mode === 'drape' ? a.c.top - 0.5 : a.c.hips + 0.2, a.c.mode === 'drape' ? a.c.z0 - 0.3 : a.c.back - 0.4); g.add(tail);
  for (let i = 0; i < 8; i++) { const s = 0.4 - i * 0.03; box(tail, s, s, s, Math.sin(i * 0.8) * 0.3, 0.2 + i * 0.22, -i * 0.24, bright(ALE[i % ALE.length], 0.3)); }
  // destellos de colores alrededor
  const motes = new THREE.Group(); motes.position.set(0, 2.2, a.c.mode === 'drape' ? -0.3 : 0); g.add(motes);
  ring(10, (i, an) => box(motes, 0.14, 0.14, 0.14, Math.cos(an) * 2.7, Math.sin(i * 1.7) * 0.9, Math.sin(an) * 2.7, bright(ALE[i % ALE.length], 0.9)));
  // Anillo de colores en el piso: cubos pintados como un alebrije, con rombos amarillos
  const fr = new THREE.Group(); fr.position.set(0, 0.05, a.c.mode === 'drape' ? 0.1 : -0.1); g.add(fr);
  const R0 = a.c.mode === 'drape' ? 2.75 : 2.3;
  const outer = new THREE.Group(), inner = new THREE.Group(); fr.add(outer, inner);
  for (let i = 0; i < 32; i++) {
    const an = (i / 32) * Math.PI * 2;
    const m = box(outer, 0.34, 0.08, 0.34, Math.cos(an) * R0, 0, Math.sin(an) * R0, bright(ALE[i % ALE.length], 0.35)); m.rotation.y = -an;
    if (i % 2 === 0) box(outer, 0.14, 0.1, 0.14, Math.cos(an) * R0, 0.05, Math.sin(an) * R0, bright('#ffffff', 0.7)).rotation.y = -an;
  }
  for (let i = 0; i < 20; i++) {
    const an = (i / 20) * Math.PI * 2 + 0.15;
    const m = box(inner, 0.22, 0.07, 0.22, Math.cos(an) * (R0 - 0.5), 0, Math.sin(an) * (R0 - 0.5), bright(ALE[(i + 3) % ALE.length], 0.3)); m.rotation.y = -an;
  }
  for (let i = 0; i < 8; i++) {
    const an = (i / 8) * Math.PI * 2;
    const m = box(inner, 0.3, 0.07, 0.3, Math.cos(an) * (R0 - 1.0), 0, Math.sin(an) * (R0 - 1.0), bright(DM.yel, 0.7)); m.rotation.y = Math.PI / 4 - an;
  }
  g.userData.tick = (t) => {
    const f = Math.sin(t * 2.4) * 0.22;
    outer.rotation.y = t * 0.3; inner.rotation.y = -t * 0.45;
    wl.userData.pivot.rotation.z = -f; wr.userData.pivot.rotation.z = f;
    wl.userData.pivot.rotation.y = f * 0.4; wr.userData.pivot.rotation.y = -f * 0.4;
    // el ala trasera se mueve con un pequeño retraso, como una mariposa
    [[wl, -1], [wr, 1]].forEach(([w, k]) => w.userData.parts.forEach((p, i) => { p.rotation.z = k * -Math.sin(t * 2.4 - i * 0.7) * 0.08; }));
    motes.rotation.y = t * 0.5;
    tail.rotation.y = Math.sin(t * 1.5) * 0.25;
  };
  g.userData.skin = 'alebrije';
  return g;
}

/** Llama espiritual (cubos que se apilan y se estrechan). */
function spiritFlame(col, s = 1) {
  const f = new THREE.Group();
  const outer = glow(col, 0.5), inner = glow('#ffffff', 0.9);
  for (let i = 0; i < 5; i++) { const k = (1 - i * 0.17) * s; box(f, 0.5 * k, 0.34 * s, 0.5 * k, Math.sin(i * 1.6) * 0.06, i * 0.3 * s, 0, outer); }
  box(f, 0.2 * s, 0.7 * s, 0.2 * s, 0, 0.35 * s, 0, inner);
  f.userData.s = s;
  return f;
}

/** Mictlán (Legendaria): corona de hueso con calavera, llamas espirituales y capa de la noche. */
function buildMictlanHead(fit) {
  const g = new THREE.Group();
  const { y, w, d, cz, h } = fit;
  const bone = dmat(DM.bone, '#3a3a30'), bone2 = dmat(DM.bone2, '#2a2a22'), gold = bright('#ffc928', 0.25);
  const yy = y + 0.14, t = 0.2;
  box(g, w + 0.14, h + 0.1, t, 0, yy, cz + d / 2, bone);
  box(g, w + 0.14, h + 0.1, t, 0, yy, cz - d / 2, bone2);
  box(g, t, h + 0.1, d, -w / 2, yy, cz, bone2);
  box(g, t, h + 0.1, d, w / 2, yy, cz, bone2);
  box(g, w + 0.2, 0.06, t + 0.04, 0, yy - h / 2 - 0.02, cz + d / 2, gold);
  // puntas de hueso a todo el contorno, más altas al frente
  ring(14, (i, a) => {
    const hgt = 0.35 + Math.max(0, Math.cos(a)) * 0.55 + (i % 2) * 0.12;
    box(g, 0.18, hgt, 0.18, Math.sin(a) * (w / 2 + 0.02), yy + (h + 0.1) / 2 + hgt / 2, cz + Math.cos(a) * (d / 2 + 0.02), i % 2 ? bone : bone2);
  });
  // calavera al frente, con ojos brillantes
  const sk = sugarSkull(g, 0, yy + 0.95, cz + d / 2 + 0.05, 0.62, DM.cy);
  // llamas laterales
  const fl = [];
  for (const sx of [-1, 1]) { const f = spiritFlame(DM.cy, 0.95); f.position.set(sx * (w / 2 + 0.5), yy + 0.1, cz); g.add(f); fl.push(f); }
  const f2 = spiritFlame('#7dffb0', 0.75); f2.position.set(0, yy + 1.35, cz - d * 0.1); g.add(f2); fl.push(f2);
  g.userData.tick = (tt) => {
    fl.forEach((f, i) => { f.scale.set(1 + Math.sin(tt * 7 + i) * 0.08, 1 + Math.sin(tt * 9 + i * 2) * 0.16, 1); f.rotation.y = tt * 1.4; });
    sk.position.y = yy + 0.95 + Math.sin(tt * 2) * 0.04;
  };
  g.userData.skin = 'mictlan';
  return g;
}
function buildMictlanBody(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  const g = new THREE.Group();
  const gold = bright('#ffb52e', 0.3);
  const pal = {
    main: dmat('#1d1550', '#08041f'), dark: dmat('#0e0a30', '#030112'), gold,
    collar: (parent, bw, bh, bd, x, y, z) => {
      box(parent, bw, bh, bd, x, y, z, dmat(DM.bone, '#3a3a30'));
      const n = Math.max(2, Math.round(bw / 0.6));
      for (let i = 0; i < n; i++) box(parent, 0.14, 0.14, bd + 0.03, x - bw / 2 + (i + 0.5) * (bw / n), y, z, solid('#17132b'));
    },
  };
  capeInto(g, c, pal);
  // cempasúchil bordado en la capa
  if (c.mode === 'drape') [[-0.5, -0.9], [0.45, -0.3], [-0.2, 0.3], [0.5, -1.3]].forEach(([fx, fz]) => box(g, 0.22, 0.05, 0.22, fx * c.hw, c.top + 0.1, fz, bright(DM.or, 0.5)));
  else { const H = c.neck - c.bottom, rows = 6, step = H / rows; [[1, -0.24], [3, 0.22], [4, -0.1], [5, 0.26]].forEach(([i, fx]) => { const k = i / (rows - 1); box(g, 0.2, 0.2, 0.05, fx, c.neck - 0.17 - step * (i + 0.5), c.back + (c.hips - c.back) * k * k - 0.2, bright(DM.or, 0.5)); }); }
  // llamas que orbitan + pétalos
  const orb = new THREE.Group(); orb.position.set(0, 1.6, c.mode === 'drape' ? -0.35 : 0); g.add(orb);
  const flames = [];
  ring(5, (i, a) => { const f = spiritFlame(i % 2 ? '#7dffb0' : DM.cy, 0.9); f.position.set(Math.cos(a) * 2.7, 0.1 * (i % 3), Math.sin(a) * 2.7); orb.add(f); flames.push(f); });
  const pet = new THREE.Group(); pet.position.copy(orb.position); g.add(pet);
  ring(12, (i, a) => box(pet, 0.12, 0.12, 0.05, Math.cos(a) * 2.2, (i % 4) * 0.5 - 0.5, Math.sin(a) * 2.2, bright(i % 2 ? DM.or : DM.or2, 0.7)));
  // círculo de cempasúchil bajo los pies
  const fl = new THREE.Group(); fl.position.set(0, 0.04, c.mode === 'drape' ? -0.35 : 0); g.add(fl);
  ring(16, (i, a) => { const m = box(fl, 0.3, 0.06, 0.3, Math.cos(a) * 2.2, 0, Math.sin(a) * 2.2, bright(i % 2 ? DM.or : DM.or2, 0.45)); m.rotation.y = a; });
  // Calaveras en el suelo con llamas azules que salen de sus ojos
  const eyeFlames = [];
  const SK = 6;
  for (let i = 0; i < SK; i++) {
    const an = (i / SK) * Math.PI * 2 + 0.3, rr = 2.75 + (i % 2) * 0.35, sz = 0.78;
    const zc0 = c.mode === 'drape' ? -0.35 : 0;
    const sk = sugarSkull(g, Math.sin(an) * rr, sz * 0.46, zc0 + Math.cos(an) * rr, sz, i % 3 === 2 ? '#7dffb0' : DM.cy);
    sk.rotation.y = an + (i % 2 ? 0.25 : -0.25);
    for (const ex of [-1, 1]) {
      const f = spiritFlame(i % 3 === 2 ? '#7dffb0' : DM.cy, 0.42);
      f.position.set(ex * sz * 0.22, sz * 0.12, sz * 0.4);
      sk.add(f); eyeFlames.push({ f, ph: i * 1.3 + ex });
    }
    // dos huesos cruzados al pie de cada calavera
    const bm = dmat(DM.bone, '#3a3a30');
    for (const rz of [0.6, -0.6]) { const bn = box(sk, sz * 1.1, 0.1, 0.1, 0, -sz * 0.4, sz * 0.5, bm); bn.rotation.y = rz; }
  }
  g.userData.tick = (t) => {
    orb.rotation.y = t * 0.7; pet.rotation.y = -t * 0.5;
    eyeFlames.forEach(({ f, ph }) => { f.scale.set(1 + Math.sin(t * 7 + ph) * 0.1, 1 + Math.sin(t * 10 + ph * 2) * 0.22, 1); f.rotation.y = t * 1.2; });
    flames.forEach((f, i) => { f.rotation.y = -t * 0.7; f.scale.y = 1 + Math.sin(t * 8 + i * 2) * 0.16; f.position.y = Math.sin(t * 2 + i) * 0.25; });
  };
  g.userData.skin = 'mictlan';
  return g;
}

/** Aproximación para modelos GLB sin cabeza identificable: a partir de la caja del modelo ya ajustado.
 *  Si el GLB tiene un nodo cuyo nombre contenga "head"/"cabeza", se usa ese nodo. */
export function placeBodyOnGlb(model, hero, bodyGroup) {
  model.updateWorldMatrix(true, true);
  hero.updateWorldMatrix(true, false);
  const inv = new THREE.Matrix4().copy(hero.matrixWorld).invert();
  const box = new THREE.Box3().setFromObject(model).applyMatrix4(inv);
  const size = new THREE.Vector3(); box.getSize(size);
  const c = new THREE.Vector3(); box.getCenter(c);
  const s = size.y / 3.9;
  bodyGroup.scale.setScalar(s);
  bodyGroup.position.set(c.x, box.min.y, c.z - 0.3 * s);
  hero.add(bodyGroup);
}

export function placeOnGlb(model, hero, skinGroup, charId) {
  let headNode = null;
  model.traverse((o) => { if (!headNode && /head|cabeza/i.test(o.name || '')) headNode = o; });
  const fit = HEAD_FIT[charId] || HEAD_FIT.oveja;
  model.updateWorldMatrix(true, true);
  hero.updateWorldMatrix(true, false);
  const inv = new THREE.Matrix4().copy(hero.matrixWorld).invert();
  const box = new THREE.Box3().setFromObject(headNode || model).applyMatrix4(inv);
  const size = new THREE.Vector3(); box.getSize(size);
  const c = new THREE.Vector3(); box.getCenter(c);
  let s, pos;
  if (headNode) {
    s = Math.max(0.3, size.x / (fit.w * 0.92));
    pos = new THREE.Vector3(c.x, box.min.y + size.y * 0.78 - fit.y * s, c.z);
  } else {
    // Cabeza al frente y arriba (+z hacia la cámara): proporciones del modelo vóxel
    s = size.y / 3.9;
    pos = new THREE.Vector3(c.x, box.max.y - 0.14 * size.y - fit.y * s, box.max.z - 0.5 * s - fit.cz * s);
  }
  skinGroup.scale.setScalar(s);
  skinGroup.position.copy(pos);
  hero.add(skinGroup);
}



/* ======================= Skin "caballero" (Épica): yelmo con penacho, armadura de placas completa con cruz dorada, hombreras y escudo ======================= */
const KN = { st: '#b9c2d0', st2: '#7f8a9e', st3: '#4f586b', blue: '#2447b8', blue2: '#162d7e', gold: '#ffc928', red: '#d41f2e', red2: '#8f1220' };

function knightCross(parent, x, y, z, s, flat = 'y') {
  const gm = dmat(KN.gold, '#5a3a00');
  const c = new THREE.Group(); c.position.set(x, y, z); parent.add(c);
  if (flat === 'y') { box(c, s * 0.28, 0.05, s, 0, 0, 0, gm); box(c, s * 0.8, 0.05, s * 0.28, 0, 0, -s * 0.12, gm); }
  else { box(c, s * 0.28, s, 0.05, 0, 0, 0, gm); box(c, s * 0.8, s * 0.28, 0.05, 0, s * 0.12, 0, gm); }
  return c;
}

function buildKnightHead(fit) {
  const g = new THREE.Group();
  const { y, w, d, cz, h } = fit;
  const yy = y + 0.1;
  const steel = dmat(KN.st, '#1c2130'), steel2 = dmat(KN.st2, '#10131c'), dark = dmat(KN.st3, '#080a10'), gold = dmat(KN.gold, '#5a3a00');
  const red = dmat(KN.red, '#4a0710'), red2 = dmat(KN.red2, '#2a0408');
  // Casco: cúpula, banda dorada, y cubrenucas/carrilleras
  box(g, w + 0.24, 0.55, d + 0.24, 0, yy + h / 2 + 0.28, cz, steel);
  box(g, w * 0.78, 0.3, d * 0.78, 0, yy + h / 2 + 0.7, cz, steel2);
  box(g, w + 0.3, h + 0.04, d + 0.3, 0, yy, cz, steel2);
  box(g, w + 0.34, 0.08, d + 0.34, 0, yy + h / 2 + 0.02, cz, gold);
  box(g, w + 0.34, 0.08, d + 0.34, 0, yy - h / 2 - 0.02, cz, gold);
  for (const sx of [-1, 1]) {
    box(g, 0.2, 1.0, d * 0.62, sx * (w / 2 + 0.2), yy - 0.55, cz - d * 0.1, steel);     // carrillera
    box(g, 0.24, 0.12, d * 0.66, sx * (w / 2 + 0.2), yy - 1.1, cz - d * 0.1, dark);
  }
  box(g, w + 0.2, 0.9, 0.22, 0, yy - 0.5, cz - d / 2 - 0.2, steel);                       // cubrenuca
  box(g, w + 0.26, 0.12, 0.26, 0, yy - 0.98, cz - d / 2 - 0.2, dark);
  // Remaches
  for (let i = -2; i <= 2; i++) box(g, 0.1, 0.1, 0.08, i * (w / 5.4), yy, cz + d / 2 + 0.2, gold);
  // Penacho rojo que cae hacia atrás
  const plume = new THREE.Group(); plume.position.set(0, yy + h / 2 + 0.85, cz + d * 0.3); g.add(plume);
  const n = 7;
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1);
    box(plume, 0.3, 0.55 - k * 0.2, 0.34, 0, 0.12 - k * k * 0.5, -k * d * 0.95, i % 2 ? red2 : red);
  }
  box(plume, 0.36, 0.1, d * 0.95, 0, -0.14, -d * 0.4, dark);
  g.userData.tick = (t) => { plume.rotation.x = Math.sin(t * 2.2) * 0.04; };
  g.userData.skin = 'caballero';
  return g;
}

/** Espada clavada de punta en el suelo: hoja de acero, guarda y empuñadura. */
function buildKnightSword(x, z, top) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const blade = dmat('#dfe5ee', '#2a3040'), edge = dmat('#9aa5b8', '#141824'), gold = dmat(KN.gold, '#5a3a00'), grip = dmat('#5a2a14', '#1a0a04'), red = dmat(KN.red, '#4a0710');
  const H = top - 0.9;               // largo de la hoja (la punta toca el suelo)
  box(g, 0.34, H - 0.5, 0.1, 0, 0.5 + (H - 0.5) / 2, 0, blade);
  box(g, 0.08, H - 0.6, 0.12, 0, 0.5 + (H - 0.5) / 2, 0, edge);          // canal central
  box(g, 0.24, 0.3, 0.1, 0, 0.35, 0, blade);                              // punta escalonada
  box(g, 0.12, 0.3, 0.1, 0, 0.15, 0, blade);
  box(g, 0.06, 0.16, 0.1, 0, 0.03, 0, edge);
  box(g, 1.1, 0.16, 0.22, 0, H, 0, gold);                                 // guarda
  box(g, 0.2, 0.2, 0.26, -0.55, H, 0, gold); box(g, 0.2, 0.2, 0.26, 0.55, H, 0, gold);
  box(g, 0.2, 0.62, 0.2, 0, H + 0.39, 0, grip);                           // empuñadura
  for (const yy of [0.2, 0.4, 0.58]) box(g, 0.24, 0.06, 0.24, 0, H + yy, 0, red);
  box(g, 0.34, 0.2, 0.34, 0, H + 0.78, 0, gold);                          // pomo
  g.userData.skin = 'caballero';
  return g;
}

function buildKnightBody(charId) {
  const c = ROYAL[charId] || ROYAL.oveja;
  const g = new THREE.Group();
  const steel = dmat(KN.st, '#1c2130'), steel2 = dmat(KN.st2, '#10131c'), steel3 = dmat('#9aa5b8', '#141824'), gold = dmat(KN.gold, '#5a3a00');
  const pal = {
    main: steel, dark: steel3, gold: gold,
    collar: (parent, bw, bh, bd, x, y, z) => {
      box(parent, bw, bh, bd, x, y, z, steel);
      const n = Math.max(3, Math.round(bw / 0.55));
      for (let i = 0; i < n; i++) box(parent, 0.1, 0.1, bd + 0.03, x - bw / 2 + (i + 0.5) * (bw / n), y, z, steel2);
    },
  };
  capeInto(g, c, pal);
  // Placas: remaches y crestas de la armadura
  if (c.mode === 'drape') {
    for (let i = 0; i < 5; i++) for (const sx of [-1, 1]) box(g, 0.1, 0.1, 0.1, sx * (c.hw - 0.1), c.top + 0.1, c.z0 + 0.3 + i * ((c.z1 - c.z0 - 0.6) / 4), steel2);
    box(g, 0.16, 0.1, c.z1 - c.z0 - 0.1, 0, c.top + 0.12, (c.z0 + c.z1) / 2, steel2);
    for (const sx of [-1, 1]) box(g, 0.22, 0.1, c.z1 - c.z0 - 0.5, sx * c.hw, c.top - c.drop * 0.5, (c.z0 + c.z1) / 2 - 0.1, gold);
  } else {
    box(g, 0.16, c.neck - c.bottom - 0.5, 0.1, 0, (c.neck + c.bottom) / 2, c.back + (c.hips - c.back) * 0.3 - 0.22, steel2);
  }
  if (c.mode === 'drape') {
    const mz = (c.z0 + c.z1) / 2;
    knightCross(g, 0, c.top + 0.1, mz, 1.4, 'y');
    for (const sx of [-1, 1]) {
      // Hombreras de acero escalonadas
      box(g, 0.34, 0.2, 0.9, sx * (c.hw + 0.05), c.top + 0.12, c.z1 - 0.5, steel);
      box(g, 0.4, 0.14, 0.7, sx * (c.hw + 0.08), c.top + 0.26, c.z1 - 0.5, steel2);
      box(g, 0.12, 0.12, 0.12, sx * (c.hw + 0.08), c.top + 0.36, c.z1 - 0.5, gold);
    }
    // Escudo en el costado izquierdo
    const sh = new THREE.Group(); sh.position.set(-c.hw - 0.2, c.top - c.drop * 0.5, mz + 0.1); g.add(sh);
    box(sh, 0.12, 1.0, 0.9, 0, 0, 0, dmat(KN.red, '#4a0710'));
    box(sh, 0.16, 0.9, 0.12, 0, 0, 0, gold);
    box(sh, 0.16, 0.12, 0.74, 0, 0.1, 0, gold);
    box(sh, 0.14, 0.1, 1.0, 0, 0.52, 0, steel);
    box(sh, 0.14, 0.1, 0.5, 0, -0.55, 0, steel);
  } else {
    // Cruz en el panel trasero y hombreras
    const cy = (c.neck + c.bottom) / 2 + 0.2;
    knightCross(g, 0, cy, c.back + (c.hips - c.back) * 0.35 - 0.24, 1.2, 'z');
    for (const sx of [-1, 1]) {
      box(g, 0.4, 0.22, c.tw * 2 + 0.1, sx * (c.tw + 0.2), c.neck + 0.1, c.cz, steel);
      box(g, 0.46, 0.14, c.tw * 2 - 0.2, sx * (c.tw + 0.22), c.neck + 0.24, c.cz, steel2);
    }
  }
  g.add(buildKnightSword(...c.scepter));
  g.userData.skin = 'caballero';
  return g;
}

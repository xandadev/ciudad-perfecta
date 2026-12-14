import { THREE as T } from './three-lib.js';
import { buildDesert } from './desert.js';
export function buildCity(scene, cfg) {
  const K = 1.6, { block: B, road: R, layout } = cfg, S = B + R, n = layout.length, half = (n * S + R) / 2;
  const pools = {}, colliders = [], rects = [], fountains = [];
  const z0 = -half + R / 2 + 4 * S;
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pick = a => a[rnd() * a.length | 0];
  const add = (k, x, y, z, w, h, d, c, r = 0) => (pools[k] ||= []).push([x, y, z, w, h, d, c, r]);
  const box = (...a) => add('box', ...a);
  const solid = (x, z, w, d) => colliders.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]);
  const tree = (x, z) => { const s = .8 + rnd() * .6; box(x, 1.3 * s, z, .7, 2.6 * s, .7, '#7a4b32');
    add('ball', x, 4 * s, z, 4.2 * s, 3.8 * s, 4.2 * s, pick(['#3fae6a', '#6cc551', '#2f8f6b', '#ff9bb3'])); solid(x, z, 1, 1); };
  const lamp = (x, z) => { box(x, 3, z, .3, 6, .3, '#2b2f4a'); add('glow', x, 6.2, z, 1, .6, 1, '#ffd98a'); solid(x, z, .5, .5); };
  box(0, -1.2, 0, half * 2 + 60, 2, half * 2 + 60, '#77bd5c'); box(0, -.12, 0, half * 2, .2, half * 2, '#454a66');
  layout.forEach((row, j) => [...row].forEach((type, i) => {
    const x = -half + R + B / 2 + i * S, z = -half + R + B / 2 + j * S;
    box(x, .05, z, B + 4, .2, B + 4, '#e8d9c4'); const green = type === 'H' || type === 'P';
    box(x, .12, z, B - 2, .12, B - 2, green ? '#86cc63' : '#cdbba8');
    rects.push([x - B / 2, z - B / 2, B, B, green ? '#86cc63' : '#c9b7a5']);
    for (let k = -18; k <= 18; k += 4) { box(x + k, .02, z + S / 2, 2, .05, .35, '#ffe08a'); box(x + S / 2, .02, z + k, .35, .05, 2, '#ffe08a'); }
    for (let k = -4; k <= 4; k += 2) for (const e of [-21, 21]) {
      box(x + e, .04, z + S / 2 + k, 3.4, .05, 1, '#f7f3ea'); box(x + S / 2 + k, .04, z + e, 1, .05, 3.4, '#f7f3ea');
    }
    lamp(x - 20, z - 20); lamp(x + 20, z + 20);
    if (type === 'T') for (const a of [-1, 1]) for (const b of [-1, 1]) {
      const h = 12 + rnd() * (34 - Math.hypot(i - 3, j - 3) * 6), w = 13 + rnd() * 3, px = x + a * 9.5, pz = z + b * 9.5;
      const c = pick(['#ff8f70', '#f6c177', '#7fb7d9', '#b79ce0', '#f2e3d0', '#5fc2b0', '#e86f8a']);
      box(px, h / 2, pz, w, h, w, c); box(px, h + .4, pz, w + .8, .8, w + .8, '#fff3e0'); box(px + 2, h + 2, pz - 2, 3, 2.4, 3, '#8a8fb0');
      for (let y = 6; y < h - 1; y += 3.4) for (let k = -w / 2 + 2; k <= w / 2 - 2; k += 2.9)
        for (const s of [-1, 1]) { const g = rnd() < .3 ? 'glow' : 'box', wc = g === 'glow' ? '#ffdf8e' : '#35508a';
          add(g, px + k, y, pz + s * w / 2, 1.6, 2, .2, wc); add(g, px + s * w / 2, y, pz + k, .2, 2, 1.6, wc); }
      for (const s of [-1, 1]) { box(px, 3.8, pz + s * (w / 2 + .8), w, .4, 1.8, pick(['#ff5d73', '#2ec4b6', '#ffb000'])); add('glow', px, 1.7, pz + s * w / 2, w - 3, 2.6, .25, '#bdf1ff'); }
      solid(px, pz, w, w); rects.push([px - w / 2, pz - w / 2, w, w, '#8d7f9e']);
    }
    if (type === 'H') for (const a of [-1, 1]) for (const b of [-1, 1]) {
      const px = x + a * 10, pz = z + b * 9, c = pick(['#fff0d6', '#ffc2a8', '#bfe3c8', '#c9d8ff', '#ffe28a']);
      box(px, 3, pz, 10, 6, 8, c); add('roof', px, 8, pz, 12.6, 4, 10.6, pick(['#d9534f', '#8a4fbf', '#2f7d95', '#c96a32']));
      box(px + 3, 8.5, pz, 1.2, 3, 1.2, '#a65a4a'); box(px, 1.7, pz + b * 4, 2, 3.4, .3, '#7a4b32');
      for (const k of [-3.2, 3.2]) { add('glow', px + k, 3.2, pz + b * 4, 2, 2, .2, '#ffe6a3'); box(px + k, 2, pz + b * 4.2, 2.4, .4, .6, '#ff6f91'); }
      for (let k = -6; k <= 6; k += 1.5) box(px + k, .8, pz + b * 9, .35, 1.4, .35, '#ffffff');
      tree(px + a * 7, pz); solid(px, pz, 10, 8); solid(px, pz + b * 9, 12.4, .5); rects.push([px - 5, pz - 4, 10, 8, '#d9775f']);
    }
    if (type === 'P') { for (let k = 0; k < 14; k++) tree(x + pick([-1, 1]) * (5 + rnd() * 12), z + pick([-1, 1]) * (5 + rnd() * 12));
      box(x, .2, z, B - 2, .1, 4, '#e8d9c4'); box(x, .2, z, 4, .1, B - 2, '#e8d9c4'); }
    if (type === 'Z' || type === 'P') { fountains.push([x * K, z * K]); add('cyl', x, .7, z, 9, 1.2, 9, '#f4ece0'); add('cyl', x, 1.35, z, 8, .1, 8, '#4fd2e8'); add('cyl', x, 2.6, z, 1.2, 3, 1.2, '#f4ece0'); add('ball', x, 4.6, z, 2.4, 1.6, 2.4, '#aef0ff'); solid(x, z, 8, 8); }
    if (type === 'Z') for (const a of [-1, 1]) for (const b of [-1, 1]) tree(x + a * 14, z + b * 14);
  }));
  for (let k = -half - 8; k <= half + 8; k += 9) for (const s of [-1, 1]) { tree(k, s * (half + 8)); if (s < 0 || Math.abs(k - z0) > 14) tree(s * (half + 8), k); }
  for (let k = 0; k < 40; k++) { const a = k / 40 * 6.283, r = half * 2.9, h = 50 + rnd() * 60; if (Math.cos(a) < .7) add('roof', Math.cos(a) * r, h / 2 - 4, Math.sin(a) * r, 130, h, 130, pick(['#6d6aa8', '#8577b5', '#5c6fa6'])); }
  const { D0, D1, update } = buildDesert(scene, { box, add, solid, rects, half, K, z0 });
  const geo = { box: new T.BoxGeometry(), glow: new T.BoxGeometry(), roof: new T.ConeGeometry(.707, 1, 4).rotateY(Math.PI / 4), ball: new T.IcosahedronGeometry(.5, 0), cyl: new T.CylinderGeometry(.5, .5, 1, 12) };
  const o = new T.Object3D(), col = new T.Color();
  for (const [k, list] of Object.entries(pools)) {
    const mesh = new T.InstancedMesh(geo[k], k === 'glow' ? new T.MeshBasicMaterial() : new T.MeshLambertMaterial({ flatShading: true }), list.length);
    list.forEach(([x, y, z, w, h, d, c, r], i) => { o.position.set(x * K, y * K, z * K); o.scale.set(w * K, h * K, d * K); o.rotation.y = r; o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); mesh.setColorAt(i, col.set(c)); });
    mesh.castShadow = k !== 'glow'; mesh.receiveShadow = true; mesh.frustumCulled = false; scene.add(mesh);
  }
  const walkable = (x, z) => { const u = x / K, v = z / K - z0;
    return (Math.abs(u) < half && Math.abs(v + z0) < half) || (u > half - 3 && u < D0 + 4 && Math.abs(v) < 6) || (u >= D0 && u < D1 && Math.abs(v) < 175); };
  const districtAt = (x, z) => x / K > half ? (x / K < D0 ? 'Puente al Desierto' : 'Desierto')
    : cfg.names[layout[Math.floor((z / K + half - R / 2) / S)]?.[Math.floor((x / K + half - R / 2) / S)]] || 'Afueras';
  const desert = { update, minX: D0 * K, maxX: D1 * K, z: z0 * K, start: half * K };
  return { walkable, desert, fountains, colliders: colliders.map(c => c.map(v => v * K)), rects: rects.map(([x, z, w, d, c]) => [x * K, z * K, w * K, d * K, c]), half: half * K, scale: K, grid: { B, R, S, n, half, K }, districtAt };
}

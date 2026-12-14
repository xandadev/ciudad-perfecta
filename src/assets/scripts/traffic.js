import { THREE as T } from './three-lib.js';
import { honk } from './audio.js';
// Direcciones: +x, +z, -x, -z. La derecha de d es la dirección d + 1.
const DIR = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const COLORS = ['#6e1f3c', '#23203f', '#4324b8', '#b3263e', '#1f6f8b', '#d99a1e', '#5b2a86', '#e9e6f2'];
const geos = {}, mats = {};
const mat = (c, glow) => mats[c] ||= glow ? new T.MeshBasicMaterial({ color: c }) : new T.MeshLambertMaterial({ color: c, flatShading: true });
function part(g, w, h, d, x, y, z, c, glow) {
  const m = new T.Mesh(geos[`${w},${h},${d}`] ||= new T.BoxGeometry(w, h, d), mat(c, glow));
  m.position.set(x, y, z); m.castShadow = !glow; g.add(m);
}
const TYPES = ['sedan', 'taxi', 'sedan', 'pickup', 'sedan', 'bus', 'taxi', 'patrol'];
function carModel(type, color) { // frente hacia +z
  const g = new T.Group(), bus = type === 'bus', len = bus ? 6.6 : 4.2;
  const paint = type === 'taxi' ? '#ffc61a' : type === 'patrol' ? '#1b1b28' : bus ? '#c8342b' : color;
  part(g, 4, bus ? 3.6 : 1.3, len * 2, 0, bus ? 2.6 : 1.45, 0, paint);
  if (bus) {
    part(g, 4.1, .3, len * 2, 0, 4.55, 0, '#8e1f1c');
    for (let z = -4.8; z <= 4.8; z += 2.4) part(g, 4.08, 1.3, 1.8, 0, 3.4, z, '#8d93a0');
    part(g, 4.12, 2.6, 1.5, 0, 2, 3.6, '#4a4d5c'); part(g, 3.4, 1.6, .1, 0, 3.3, len, '#3d3a86');
  } else {
    const pick = type === 'pickup', z = pick ? .5 : -.5, d = pick ? 2.8 : 4.2;
    part(g, 3.6, 1.5, d, 0, 2.8, z, '#3d3a86'); part(g, 3.8, .35, d + .1, 0, 3.7, z, paint);
    for (const k of [-d / 2 + .15, 0, d / 2 - .15]) part(g, 3.75, 1.5, .3, 0, 2.8, z + k, paint);
    if (pick) { for (const x of [-1.8, 1.8]) part(g, .35, .8, 3.2, x, 2.45, -2.6, paint); part(g, 4, .8, .35, 0, 2.45, -4.05, paint); }
  }
  if (type === 'taxi') { part(g, 1.6, .6, .8, 0, 4.15, -.5, '#fff6c2', true); part(g, 4.08, .35, 6, 0, 1.6, 0, '#1b1b28'); }
  if (type === 'patrol') { part(g, 4.08, 1.1, 3.2, 0, 1.5, -.4, '#f4f4fa'); g.userData.lights = [['#ff2d45', -.8], ['#2d7bff', .8]].map(([c, x]) => { part(g, 1.3, .5, .7, x, 4.1, -.5, c, true); return g.children.at(-1); }); }
  part(g, 4.15, .35, len * 2 + .2, 0, .85, 0, '#15121f');
  for (const x of [-1.3, 1.3]) { part(g, .9, .45, .15, x, 1.6, len + .02, '#ffe58a', true); part(g, .9, .45, .15, x, 1.6, -len - .02, '#ff4d5e', true); }
  const tire = geos.tire ||= new T.CylinderGeometry(1, 1, .8, 8).rotateZ(Math.PI / 2);
  const hub = geos.hub ||= new T.CylinderGeometry(.4, .4, .86, 8).rotateZ(Math.PI / 2);
  for (const x of [-1.9, 1.9]) for (const z of [1.5 - len, len - 1.5]) for (const [geo, c] of [[tire, '#100e18'], [hub, '#8b87a8']]) {
    const m = new T.Mesh(geo, mat(c)); m.position.set(x, 1, z); g.add(m);
  }
  g.userData.len = len;
  return g;
}
export function createTraffic(scene, world) {
  const { R, S, n, half, K } = world.grid, L = 2.5 * K, locks = new Map();
  const line = k => (-half + R / 2 + k * S) * K;
  const valid = (x, z, d) => x + DIR[d][0] >= 0 && x + DIR[d][0] <= n && z + DIR[d][1] >= 0 && z + DIR[d][1] <= n;
  const choose = (x, z, d) => { const o = [d, d, d, (d + 1) % 4, (d + 3) % 4].filter(v => valid(x, z, v)); return o[Math.random() * o.length | 0]; };
  const aim = c => { const r = DIR[(c.d + 1) % 4], q = DIR[(c.next + 1) % 4], t = c.next !== c.d ? 1 : 0;
    c.tx = line(c.x) + (r[0] + q[0] * t) * L; c.tz = line(c.z) + (r[1] + q[1] * t) * L; };
  const cars = [];
  // Coloca un coche a media calle, lejos de los demás
  const spawn = (c, focus, min) => {
    if (c.held) locks.delete(c.held);
    for (let k = 0; k < 200; k++) {
      const d = Math.random() * 4 | 0, x = Math.random() * (n + 1) | 0, z = Math.random() * (n + 1) | 0;
      if (!valid(x, z, d)) continue;
      const r = DIR[(d + 1) % 4], px = line(x) + DIR[d][0] * S * K * .5 + r[0] * L, pz = line(z) + DIR[d][1] * S * K * .5 + r[1] * L;
      if ((focus && Math.hypot(px - focus.x, pz - focus.z) < min) || cars.some(o => o !== c && Math.hypot(o.mesh.position.x - px, o.mesh.position.z - pz) < 19)) continue;
      Object.assign(c, { d, x: x + DIR[d][0], z: z + DIR[d][1], speed: 0, idle: 0, held: null });
      c.next = choose(c.x, c.z, d); aim(c);
      c.mesh.position.set(px, 0, pz); c.mesh.rotation.y = Math.atan2(DIR[d][0], DIR[d][1]);
      return;
    }
  };
  for (let i = 0; i < 44; i++) {
    const c = { mesh: carModel(TYPES[i % TYPES.length], COLORS[i % COLORS.length]), max: 17 + Math.random() * 9, box: [0, 0, 0, 0], honkAt: .3 + Math.random() * 4 };
    c.len = c.mesh.userData.len; spawn(c); scene.add(c.mesh); world.colliders.push(c.box); cars.push(c);
  }
  // ¿El coche o está dentro del carril que c tiene delante?
  const blockedBy = (c, o) => {
    const [fx, fz] = DIR[c.d], dx = o.mesh.position.x - c.mesh.position.x, dz = o.mesh.position.z - c.mesh.position.z;
    const a = dx * fx + dz * fz, side = Math.abs(dx * fz - dz * fx), same = c.d % 2 === o.d % 2;
    return a > 0 && a < c.len + (same ? o.len : 2.1) + 3.1 && side < (same ? 4.4 : 6.5);
  };
  return { cars,
    update(dt, focus, peds, player) {
      for (const c of cars) {
        const p = c.mesh.position, [fx, fz] = DIR[c.d];
        const ahead = (q, reach, side) => { const a = (q.x - p.x) * fx + (q.z - p.z) * fz; return a > 0 && a < reach && Math.abs((q.x - p.x) * fz - (q.z - p.z) * fx) < side; };
        const person = (player && ahead(player, c.len + 8, 3.4)) || peds.some(o => ahead(o.root.position, c.len + 7, 2.8));
        let stop = person || cars.some(o => o !== c && blockedBy(c, o));
        const dist = Math.hypot(c.tx - p.x, c.tz - p.z), key = c.x + ',' + c.z;
        // Un coche a la vez en cada cruce
        if (c.held && c.held !== key && Math.hypot(p.x - c.hx, p.z - c.hz) > c.len + 9) { locks.delete(c.held); c.held = null; }
        if (dist < 14 && c.held !== key) {
          if (!locks.has(key) && !c.held) { locks.set(key, c); c.held = key; c.hx = line(c.x); c.hz = line(c.z); } else stop = true;
        }
        c.speed = stop ? 0 : Math.min(c.max, c.speed + 14 * dt);
        c.idle = stop ? c.idle + dt : 0;
        if (!stop) c.honkAt = .3 + Math.random() * 4; // cada vez, otra paciencia
        else if (player && c.idle > c.honkAt) {
          const far = Math.hypot(p.x - player.x, p.z - player.z);
          if (far < 60) honk(1 - far / 60, c.len > 5 ? .6 : .85 + (cars.indexOf(c) % 5) * .08);
          for (const o of peds) if (ahead(o.root.position, c.len + 7, 2.8)) o.honked = true;
          c.honkAt = c.idle + 1.5 + Math.random() * 5;
        }
        // Un atasco cerrado se deshace solo donde nadie lo ve
        if (!person && c.idle > 8 && Math.hypot(p.x - focus.x, p.z - focus.z) > 45) spawn(c, focus, 110);
        let step = c.speed * dt;
        if (dist <= step) {
          p.x = c.tx; p.z = c.tz; step = 0;
          c.d = c.next; c.x += DIR[c.d][0]; c.z += DIR[c.d][1]; c.next = choose(c.x, c.z, c.d); aim(c);
        } else if (step) { p.x += (c.tx - p.x) / dist * step; p.z += (c.tz - p.z) / dist * step; }
        const turn = Math.atan2(DIR[c.d][0], DIR[c.d][1]) - c.mesh.rotation.y;
        c.mesh.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * 9);
        c.mesh.visible = Math.hypot(p.x - focus.x, p.z - focus.z) < 260;
        const w = DIR[c.d][0] ? c.len + .1 : 2.1, h = DIR[c.d][0] ? 2.1 : c.len + .1;
        c.mesh.userData.lights?.forEach((l, i) => l.visible = (performance.now() / 250 | 0) % 2 === i);
        const inside = player && Math.abs(player.x - p.x) < w + 1 && Math.abs(player.z - p.z) < h + 1;
        c.box[0] = inside ? 1e9 : p.x - w; c.box[1] = p.z - h; c.box[2] = inside ? 1e9 : p.x + w; c.box[3] = p.z + h;
      }
    } };
}

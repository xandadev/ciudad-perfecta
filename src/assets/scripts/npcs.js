import { THREE as T } from './three-lib.js';
import { createPlayer } from './player.js';
import { CHARS, dress } from './characters.js';
const TALK = await (await fetch(new URL('../json/dialogues.json', import.meta.url))).json();
const DESERT = await (await fetch(new URL('../json/dialogues_desert.json', import.meta.url))).json();
const OPEN = { walkable: () => true, colliders: [] };
const rand = (a, b) => a + Math.random() * (b - a);
const SIZE = 3.2, LINE = 3.4; // separación entre cuerpos y segundos por frase
// Bolsa aleatoria: no repite una frase hasta haber usado todas
const bags = {};
function draw(talk, id, kind) {
  const key = (talk === TALK ? '' : 'd') + id + kind;
  if (!bags[key]?.length) bags[key] = talk[id][kind].map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
  return bags[key].pop();
}

function bubble() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace;
  const s = new T.Sprite(new T.SpriteMaterial({ map: tex, depthWrite: false })); s.scale.set(9, 4.5, 1); s.position.y = 6; s.visible = false;
  let last = '';
  s.userData.write = text => {
    if (text === last) return; last = text;
    const g = c.getContext('2d'); g.clearRect(0, 0, 512, 256); g.font = "800 34px 'Baloo 2', system-ui"; g.textAlign = 'center';
    const rows = [''];
    for (const w of text.split(' ')) { const i = rows.length - 1, next = (rows[i] + ' ' + w).trim(); if (g.measureText(next).width > 460 && rows[i]) rows.push(w); else rows[i] = next; }
    const h = rows.length * 40 + 30, y = 226 - h;
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(6, y, 500, h, 30); g.moveTo(232, 224); g.lineTo(256, 254); g.lineTo(280, 224); g.fill();
    g.fillStyle = '#1f1440'; rows.forEach((r, i) => g.fillText(r, 256, y + 46 + i * 40)); tex.needsUpdate = true;
  };
  return s;
}

export function createNpcs(scene, world, desert) {
  const { B, R, S, n, half, K } = world.grid, ids = Object.keys(CHARS);
  const at = g => (-half + R + B / 2 + (g >> 1) * S + (g & 1 ? 21 : -21)) * K;
  const zone = desert && world.desert, talkSet = desert ? DESERT : TALK, count = desert ? 30 : 34;
  const xs = zone ? Array.from({ length: 10 }, (_, i) => zone.minX + (12 + i * 40) * K) : Array.from({ length: n * 2 }, (_, g) => at(g));
  const zs = zone ? [-90, -16, 16, 90].map(v => zone.z + v * K) : xs, mx = xs.length - 1, mz = zs.length - 1;
  const neighbors = (x, z) => [[x + 1, z], [x - 1, z], [x, z + 1], [x, z - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a <= mx && b <= mz);
  const list = Array.from({ length: count }, (_, i) => {
    const id = ids[i % ids.length], o = createPlayer(scene, id), say = bubble(); o.root.add(say);
    if (desert) dress(o.root.children[0], id, 'vaquero');
    return Object.assign(o, { say, run: i >= count - (desert ? 2 : 5), talker: i < (desert ? 8 : 10), state: 'walk', timer: 0, rest: 0, stuck: 0, best: 1e9, yell: 0, off: rand(-.7, .7), head: o.root.children[0].userData.parts?.head, chat: null });
  });
  const reset = o => { o.stuck = 0; o.best = 1e9; };
  const cross = o => { o.crossing = !zone && ((o.gx >> 1) !== (o.px >> 1) || (o.gz >> 1) !== (o.pz >> 1)); reset(o); };
  const go = o => {
    const opts = neighbors(o.gx, o.gz).filter(([a, b]) => a !== o.px || b !== o.pz), [a, b] = opts[Math.random() * opts.length | 0];
    o.px = o.gx; o.pz = o.gz; o.gx = a; o.gz = b; cross(o); o.careless = Math.random() < .35;
  };
  const back = o => { [o.gx, o.px] = [o.px, o.gx]; [o.gz, o.pz] = [o.pz, o.gz]; cross(o); };
  const end = o => { o.state = 'walk'; o.chat = null; o.rest = 25; reset(o); if (o.head) o.head.rotation.x = 0; };
  const place = (o, focus, min) => {
    let x, z, tries = 0;
    do { x = Math.random() * xs.length | 0; z = Math.random() * zs.length | 0; const d = Math.hypot(xs[x] - focus.x, zs[z] - focus.z); if (d > min && d < 120) break; } while (++tries < 200);
    end(o); o.rest = rand(0, 10); o.gx = x; o.gz = z; o.px = o.pz = -1; o.root.position.set(xs[x] + o.off, 0, zs[z] + o.off); go(o);
  };
  const face = (o, p) => o.root.rotation.y = Math.atan2(p.x - o.root.position.x, p.z - o.root.position.z);
  const talk = (a, b) => {
    const chat = { a, b, time: 0, lines: draw(talkSet, a.id, 'charlas') };
    for (const [o, other] of [[a, b], [b, a]]) { o.state = 'talk'; o.chat = chat; face(o, other.root.position); }
  };
  const pair = (a, b, focus, min) => {
    place(a, focus, min); end(b);
    Object.assign(b, { gx: a.gx, gz: a.gz, px: a.px, pz: a.pz, crossing: a.crossing });
    const p = a.root.position; b.root.position.set(p.x + (a.gx & 1 ? -4.5 : 4.5), 0, p.z); talk(a, b);
  };
  const push = (o, x, z) => { o.root.position.x += x; o.root.position.z += z; };
  // Ningún cuerpo ocupa el lugar de otro
  const collide = player => {
    list.forEach((a, i) => {
      const p = a.root.position;
      for (let j = i + 1; j < list.length; j++) {
        const b = list[j], q = b.root.position, dx = p.x - q.x, dz = p.z - q.z, d = Math.hypot(dx, dz);
        if (d >= SIZE) continue;
        const wa = a.state === 'walk' ? 1 : 0, wb = b.state === 'walk' ? 1 : 0, sa = wa === wb ? .5 : wa, k = (SIZE - d) / (d || 1), ux = d ? dx : 1;
        push(a, ux * k * sa, dz * k * sa); push(b, -ux * k * (1 - sa), -dz * k * (1 - sa));
      }
      if (player) { const dx = p.x - player.x, dz = p.z - player.z, d = Math.hypot(dx, dz); if (d < SIZE) { const k = (SIZE - d) / (d || 1); push(a, (d ? dx : 1) * k, dz * k); } }
      for (const [x1, z1, x2, z2] of world.colliders) { // edificios, cercas, árboles, faroles y coches
        const l = p.x - x1 + 1.3, r = x2 + 1.3 - p.x, u = p.z - z1 + 1.3, v = z2 + 1.3 - p.z;
        if (l <= 0 || r <= 0 || u <= 0 || v <= 0) continue;
        const m = Math.min(l, r, u, v);
        push(a, m === l ? -m : m === r ? m : 0, m === u ? -m : m === v ? m : 0);
      }
    });
  };
  let ready = null;
  return { list,
    update(dt, t, focus, cars, hasPlayer) {
      const away = zone && focus.x < zone.start;
      for (const o of list) if (away) o.root.visible = false;
      if (away) return;
      if (ready !== hasPlayer) { ready = hasPlayer; list.forEach((o, i) => { if (!o.talker) place(o, focus, 8); else if (i % 2 === 0) pair(o, list[i + 1], focus, 12); }); }
      let bubbles = 0, greeting = list.some(o => o.state === 'greet');
      const say = (o, text, far) => { if (hasPlayer && far < 40 && bubbles < 3) { bubbles++; o.say.userData.write(text); o.say.visible = true; } };
      list.forEach((o, i) => {
        const p = o.root.position, far = Math.hypot(p.x - focus.x, p.z - focus.z);
        if (far > 150) { if (o.talker && i % 2 === 0) pair(o, list[i + 1], focus, 70); else if (!o.talker) place(o, focus, 70); }
        o.root.visible = far < 140; o.rest -= dt; o.say.visible = false;
        let dx = 0, dz = 0;
        if (o.state === 'talk') {
          const c = o.chat;
          if (c.a === o) c.time += dt;
          const turn = c.time / LINE | 0;
          if (turn >= c.lines.length) { end(c.a); end(c.b); }
          else {
            const mine = (turn % 2 ? c.b : c.a) === o;
            if (mine) say(o, c.lines[turn], far);
            if (o.head) o.head.rotation.x = mine ? Math.sin(t * 9) * .12 : 0;
          }
        } else if (o.state === 'greet') {
          o.timer -= dt; face(o, focus); say(o, o.line, far);
          if (o.timer <= 0 || far > 8) end(o);
        } else if (hasPlayer && !greeting && !o.run && !o.crossing && o.rest <= 0 && far < 5) {
          // Te dice algo y sigue su camino
          greeting = true; o.state = 'greet'; o.timer = 3.5; o.line = draw(talkSet, o.id, 'jugador');
        } else {
          let vx = xs[o.gx] + o.off - p.x, vz = zs[o.gz] + o.off - p.z; const d = Math.hypot(vx, vz);
          if (d < 1.8) go(o);
          else {
            const starting = o.crossing && Math.hypot(xs[o.px] + o.off - p.x, zs[o.pz] + o.off - p.z) < 1.5;
            if (!(starting && !o.run && !o.careless && cars.some(c => c.speed > 1 && Math.hypot(c.mesh.position.x - (p.x + vx / 2), c.mesh.position.z - (p.z + vz / 2)) < 18))) {
              vx /= d; vz /= d;
              // Rodea por la derecha a quien tenga enfrente
              const near = q => { const x = q.x - p.x, z = q.z - p.z; return Math.hypot(x, z) < 5 && x * vx + z * vz > 0; };
              if ((hasPlayer && near(focus)) || list.some(b => b !== o && near(b.root.position))) { const x = vx - vz * .9; vz += vx * .9; vx = x; }
              const s = (o.run ? .7 : .4) / Math.hypot(vx, vz); dx = vx * s; dz = vz * s;
              if (d < o.best - .5) { o.best = d; o.stuck = 0; } else if ((o.stuck += dt) > 3) back(o);
            }
          }
          if (!o.run && !o.crossing && o.rest <= 0) {
            const b = list.find(b => { const g = p.distanceTo(b.root.position); return b !== o && !b.run && !b.crossing && b.state === 'walk' && b.rest <= 0 && g > 3 && g < 6; });
            if (b) talk(o, b);
          }
        }
        // Reclamo al claxon
        o.yell -= dt;
        if (o.honked) { o.honked = false; if (o.yell < -4 && Math.random() < .75) { o.yell = 3; o.complaint = draw(talkSet, o.id, 'quejas'); } }
        if (o.yell > 0 && hasPlayer && far < 60) { o.say.userData.write(o.complaint); o.say.visible = true; }
        o.update(dt, dx, dz, o.run, false, OPEN);
      });
      collide(hasPlayer ? focus : null);
    } };
}

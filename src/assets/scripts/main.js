import { THREE as T } from './three-lib.js';
import { buildCity } from './world.js';
import { createPlayer } from './player.js';
import { createInput } from './input.js';
import { createMap } from './map.js';
import { createTraffic } from './traffic.js';
import { createNpcs } from './npcs.js';
import { createFx } from './fx.js';
import { createSky } from './sky.js';
import { createMenu } from './menu.js';
import { saveSlot, settings } from './save.js';
const $ = id => document.getElementById(id), canvas = $('game');
const cfg = await (await fetch(new URL('../json/city.json', import.meta.url))).json();
const renderer = new T.WebGLRenderer({ canvas, antialias: true });
const scene = new T.Scene(), camera = new T.PerspectiveCamera(58, 1, .5, 2000);
const sky = document.createElement('canvas'); sky.width = 4; sky.height = 256;
const g = sky.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
[[0, '#3b4a9c'], [.3, '#c57bb5'], [.5, '#ffc58a'], [1, '#ffc58a']].forEach(a => gr.addColorStop(...a)); g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
scene.background = new T.CanvasTexture(sky); scene.background.colorSpace = T.SRGBColorSpace; scene.fog = new T.Fog('#f0b09a', 220, 1200);
scene.add(new T.HemisphereLight('#cfe0ff', '#8a6a78', 1.7));
const sun = new T.DirectionalLight('#ffd3a0', 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0008;
Object.assign(sun.shadow.camera, { left: -100, right: 100, top: 100, bottom: -100, far: 340 }); scene.add(sun, sun.target);
const world = buildCity(scene, cfg), map = createMap(world, cfg.futureZones);
const traffic = createTraffic(scene, world), npcs = createNpcs(scene, world), cowboys = createNpcs(scene, world, true), fx = createFx(scene, world);
const cityFog = scene.fog.color.clone(), sandFog = new T.Color('#f2a866');
const center = new T.Vector3(), sky3d = createSky(scene);
let player = null, slot = 0, playing = false, mapOpen = false, last = 0, timer = 0;
const resize = () => { renderer.setPixelRatio(Math.min(devicePixelRatio, settings.quality)); renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
const save = () => !!player && saveSlot(slot, { char: player.id, pos: [player.root.position.x, player.root.position.z], mark: map.mark, v: 2 });
const menu = createMenu({ save,
  apply() { renderer.shadowMap.enabled = settings.shadows; sun.castShadow = settings.shadows; input.sens = settings.sens; resize(); },
  start(i, data) { slot = i; if (player) scene.remove(player.root); player = createPlayer(scene, data.char);
    const [x, z] = data.v === 2 && data.pos || cfg.spawn.map(v => v * world.scale); player.root.position.set(x, 0, z); map.mark = data.v === 2 && data.mark || null; playing = true; menu.hide(); $('hud').hidden = false; save(); },
  resume() { playing = true; menu.hide(); }, map: () => toggleMap(), quit() { save(); playing = false; $('hud').hidden = true; scene.remove(player.root); player = null; } });
const pause = () => { if (!player) return; if (mapOpen) return toggleMap(); if (playing) { playing = false; save(); menu.pause(); } else { playing = true; menu.hide(); } };
function toggleMap() { if (!player) return; mapOpen = !mapOpen; $('map').hidden = !mapOpen; if (mapOpen) map.open(player); }
const input = createInput(canvas, { pause, map: toggleMap });
$('pause').onclick = pause; $('mini').onclick = $('closemap').onclick = toggleMap;
input.sens = settings.sens; renderer.shadowMap.enabled = settings.shadows; sun.castShadow = settings.shadows;
addEventListener('resize', resize); addEventListener('pagehide', save); document.addEventListener('visibilitychange', () => document.hidden && playing && pause());
resize(); menu.main();
const at = new T.Vector3();
renderer.setAnimationLoop(now => {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!player || (playing && !mapOpen)) {
    const focus = player ? player.root.position : center;
    npcs.update(dt, now / 1000, focus, traffic.cars, !!player);
    cowboys.update(dt, now / 1000, focus, [], !!player);
    fx.update(dt, now / 1000, focus);
    traffic.update(dt, focus, npcs.list, player?.root.position);
  }
  if (player && playing && !mapOpen) {
    const i = input.read(), m = Math.max(1, Math.hypot(i.r, i.f)), s = Math.sin(input.yaw), c = Math.cos(input.yaw);
    player.update(dt, (c * i.r - s * i.f) / m, (-s * i.r - c * i.f) / m, i.run, i.jump, world);
    map.mini(player); $('place').textContent = world.districtAt(player.root.position.x, player.root.position.z);
    if ((timer += dt) > 15) { timer = 0; save(); }
  }
  if (player) { const p = player.root.position, h = Math.cos(input.pitch) * input.dist;
    camera.position.set(p.x + Math.sin(input.yaw) * h, p.y + 3 + Math.sin(input.pitch) * input.dist, p.z + Math.cos(input.yaw) * h); at.set(p.x, p.y + 3, p.z);
  } else { const a = now * .00005; camera.position.set(Math.sin(a) * 240, 120, Math.cos(a) * 240); at.set(0, 10, 0); }
  sky3d.update(dt || 0);
  scene.fog.color.lerpColors(cityFog, sandFog, Math.min(1, Math.max(0, (at.x - world.desert.start) / 180)));
  camera.lookAt(at); sun.target.position.copy(at); sun.position.set(at.x - 70, at.y + 80, at.z + 50);
  renderer.render(scene, camera);
});

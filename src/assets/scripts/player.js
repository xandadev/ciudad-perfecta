import { THREE as T } from './three-lib.js';
import { CHARS } from './characters.js';
export function createPlayer(scene, id) {
  const root = new T.Group(), model = CHARS[id](); root.add(model);
  const size = new T.Box3().setFromObject(model).getSize(new T.Vector3()); model.scale.setScalar(3 / size.y);
  model.traverse(m => m.castShadow = true); scene.add(root);
  const legs = model.children.filter(c => c.isMesh && c.position.y < 1);
  legs.forEach(l => l.userData.z = l.position.z);
  let vy = 0, t = 0;
  return { root, id,
    update(dt, dx, dz, run, jump, world) {
      const moving = Math.hypot(dx, dz) > .05, v = (run ? 22 : 11) * dt, p = root.position, r = 1.5;
      const free = (x, z) => world.walkable(x, z) && !world.colliders.some(c => !(p.x > c[0] - r && p.x < c[2] + r && p.z > c[1] - r && p.z < c[3] + r) && x > c[0] - r && x < c[2] + r && z > c[1] - r && z < c[3] + r);
      if (free(p.x + dx * v, p.z)) p.x += dx * v;
      if (free(p.x, p.z + dz * v)) p.z += dz * v;
      if (moving) { const a = Math.atan2(dx, dz) - root.rotation.y; root.rotation.y += Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(1, dt * 12); t += dt * (run ? 18 : 11); }
      if (jump && p.y === 0) vy = 13;
      vy -= 34 * dt; p.y = Math.max(0, p.y + vy * dt); if (!p.y) vy = 0;
      legs.forEach(l => l.position.z = l.userData.z + (moving ? Math.sin(t + (l.position.x * l.userData.z > 0 ? 0 : Math.PI)) * .3 : 0));
      model.position.y = moving ? Math.abs(Math.sin(t)) * .15 : 0;
    } };
}

import { THREE as T } from './three-lib.js';
// Agua de las fuentes y rodadoras del desierto
export function createFx(scene, world) {
  const o = new T.Object3D(), water = new T.MeshBasicMaterial({ color: '#c8f4ff', transparent: true, opacity: .85 });
  const fountains = world.fountains.map(([x, z]) => {
    const drops = new T.InstancedMesh(new T.IcosahedronGeometry(.28, 0), water, 140); drops.frustumCulled = false;
    const rings = [0, 1, 2].map(() => { const r = new T.Mesh(new T.RingGeometry(.88, 1, 24).rotateX(-Math.PI / 2), water); r.position.set(x, 2.35, z); scene.add(r); return r; });
    scene.add(drops); return { x, z, drops, rings };
  });
  const weed = new T.MeshBasicMaterial({ color: '#8a5a2a', wireframe: true });
  const weeds = Array.from({ length: 6 }, (_, i) => { const m = new T.Mesh(new T.IcosahedronGeometry(1.5, 1), weed); m.position.set(world.desert.minX + i * 50, 1.6, world.desert.z + (i % 3 - 1) * 14); scene.add(m); return m; });
  return { update(dt, t, focus) {
    world.desert.update(dt, world.colliders);
    for (const f of fountains) {
      if (Math.hypot(f.x - focus.x, f.z - focus.z) > 220) continue;
      for (let i = 0; i < 140; i++) {
        const p = (t * .8 + i * .137) % 1, a = i % 14 / 14 * 6.283, r = .5 + p * (3.5 + i % 2);
        o.position.set(f.x + Math.cos(a) * r, 7.6 + 6 * p - 11.4 * p * p, f.z + Math.sin(a) * r); o.scale.set(1, 1.7, 1); o.updateMatrix(); f.drops.setMatrixAt(i, o.matrix);
      }
      f.drops.instanceMatrix.needsUpdate = true;
      f.rings.forEach((r, i) => r.scale.setScalar(2 + (t * .7 + i / 3) % 1 * 4));
    }
    weeds.forEach((m, i) => { m.position.x += (7 + i) * dt; if (m.position.x > world.desert.maxX) m.position.x = world.desert.minX; m.rotation.z -= 5 * dt; m.position.y = 1.6 + Math.abs(Math.sin(t * 3 + i)) * 1.2; });
  } };
}

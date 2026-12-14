import { THREE as T } from './three-lib.js';
// Nubes de bloques que cruzan el cielo y reaparecen por el otro lado
export function createSky(scene) {
  const geo = new T.BoxGeometry(), EDGE = 800;
  const mats = ['#eee9fb', '#e4def5', '#ffffff', '#c9c3e6', '#fff4ee', '#f3e6f2'].map(color => new T.MeshBasicMaterial({ color, fog: false }));
  const rand = (a, b) => a + Math.random() * (b - a);
  const clouds = Array.from({ length: 60 }, () => {
    const g = new T.Group(), w = rand(30, 55);
    for (const [sx, sy, x, y, z] of [[1, 7, 0, 0, 0], [.55, 9, -.12, 6, 2], [.4, 6, .3, 4, -5], [.45, 5, -.45, -1, 6], [.35, 5, .5, -1, 3]]) {
      const m = new T.Mesh(geo, mats); m.scale.set(w * sx, sy, rand(12, 20)); m.position.set(w * x, y, z); g.add(m);
    }
    g.position.set(rand(-EDGE, EDGE), rand(65, 130), rand(-EDGE, EDGE)); g.userData.speed = rand(3, 9); scene.add(g); return g;
  });
  return { update(dt) { for (const c of clouds) if ((c.position.x += c.userData.speed * dt) > EDGE) c.position.x = -EDGE; } };
}

import { THREE } from './three-lib.js';
import { buildSkin, headBounds } from './skin-models.js';
export function dress(model, id, skin) { const head = model.userData.parts?.head, g = head && buildSkin(skin, id, headBounds(head)); if (g) head.add(g); }
const mat = (color) => new THREE.MeshLambertMaterial({ color });

function addBox(parent, w, h, d, x, y, z, color) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

/** Oveja vóxel procedural (respaldo cuando char_oveja.glb no está disponible). */
function buildVoxelSheep() {
  const root = new THREE.Group();
  const WOOL = ['#f7f5f0', '#ffffff', '#ece8e1', '#f2efe9'];
  const DARK = '#34343f';

  // Patas
  for (const [x, z] of [[-0.75, -0.85], [0.75, -0.85], [-0.75, 0.85], [0.75, 0.85]]) {
    addBox(root, 0.55, 1.05, 0.55, x, 0.52, z, DARK);
    addBox(root, 0.62, 0.22, 0.7, x, 0.11, z + 0.05, '#23232c');
  }
  // Cuerpo de lana
  const body = new THREE.Group();
  root.add(body);
  addBox(body, 2.5, 1.9, 2.7, 0, 1.95, 0, WOOL[0]);
  // Mechones (vóxeles de lana) para volumen
  const puffs = [
    [-1.3, 2.3, 0.4], [1.3, 2.1, -0.5], [-1.25, 1.5, -0.7], [1.25, 1.6, 0.8], [0, 3.05, -0.6], [-0.7, 3.0, 0.5],
    [0.8, 3.0, 0.2], [0, 2.9, -1.35], [-0.9, 2.2, -1.4], [0.95, 1.5, -1.4], [0, 1.2, -1.2], [-0.4, 1.1, 1.3],
  ];
  puffs.forEach(([x, y, z], i) => addBox(body, 0.85, 0.85, 0.85, x, y, z, WOOL[i % WOOL.length]));
  addBox(body, 0.9, 0.9, 0.9, 0, 2.4, -1.65, WOOL[1]); // cola

  // Cabeza
  const head = new THREE.Group();
  head.position.set(0, 2.55, 1.55);
  root.add(head);
  addBox(head, 1.3, 1.25, 1.2, 0, 0, 0.25, DARK);
  addBox(head, 1.55, 0.55, 1.45, 0, 0.78, 0.05, WOOL[1]); // flequillo de lana
  addBox(head, 1.05, 0.45, 0.5, 0, -0.4, 0.78, '#4a4a58'); // hocico
  addBox(head, 0.3, 0.2, 0.12, 0, -0.28, 1.06, '#f2a5b6'); // nariz
  const ears = [];
  for (const sx of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(sx * 0.82, 0.12, 0.15);
    addBox(ear, 0.65, 0.28, 0.4, sx * 0.3, 0, 0, '#4a4a58');
    addBox(ear, 0.35, 0.16, 0.25, sx * 0.34, 0, 0.06, '#e8a3b0');
    head.add(ear);
    ears.push(ear);
  }
  const eyes = [];
  for (const sx of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(sx * 0.38, 0.12, 0.88);
    addBox(eye, 0.36, 0.36, 0.1, 0, 0, 0, '#ffffff');
    addBox(eye, 0.16, 0.2, 0.12, sx * -0.03, -0.02, 0.03, '#0a0a10');
    head.add(eye);
    eyes.push(eye);
  }
  root.userData.parts = { head, ears, eyes, body };
  return root;
}

/** Perro vóxel procedural (respaldo cuando char_perro.glb no está disponible). Cuadrúpedo esponjoso tipo samoyedo. */
function buildVoxelDog() {
  const root = new THREE.Group();
  const FUR = '#f4f6fa', FUR2 = '#e3e8f1', SHADE = '#d3dae8', WHITE = '#ffffff', CREAM = '#e6c48a', CREAM2 = '#d2ad6c', BLACK = '#14141c', PINK = '#f29bab';
  // Patas (cuatro, como el resto de cuadrúpedos)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(root, 0.58, 0.95, 0.62, sx * 0.58, 0.52, sz * 0.98, FUR);
    addBox(root, 0.66, 0.24, 0.82, sx * 0.58, 0.12, sz * 0.98 + 0.07, SHADE);   // patitas
    addBox(root, 0.1, 0.1, 0.08, sx * 0.58 - 0.16, 0.14, sz * 0.98 + 0.5, '#bcc5d8'); // deditos
    addBox(root, 0.1, 0.1, 0.08, sx * 0.58 + 0.16, 0.14, sz * 0.98 + 0.5, '#bcc5d8');
  }
  const body = new THREE.Group();
  root.add(body);
  addBox(body, 1.8, 1.45, 2.8, 0, 1.65, 0, FUR);                 // cuerpo
  addBox(body, 1.5, 0.3, 2.4, 0, 0.98, 0, WHITE);                // panza clara
  addBox(body, 1.3, 0.95, 0.3, 0, 1.45, 1.55, WHITE);            // pecho claro
  for (const sx of [-1, 1]) {
    addBox(body, 0.12, 1.0, 1.5, sx * 0.93, 1.7, -0.5, CREAM);   // mancha crema en los costados
    addBox(body, 0.12, 0.55, 0.8, sx * 0.93, 1.35, 0.7, CREAM2);
    addBox(body, 0.5, 0.8, 0.5, sx * 0.55, 1.3, -1.25, FUR2);    // muslos
  }
  addBox(body, 1.0, 0.12, 1.7, 0, 2.4, -0.3, CREAM);             // silla crema en el lomo
  addBox(body, 0.8, 0.12, 1.0, 0, 2.43, -0.5, CREAM2);
  // Cola esponjosa enroscada hacia arriba
  const tail = new THREE.Group();
  tail.position.set(0, 2.15, -1.4);
  addBox(tail, 0.52, 0.52, 0.8, 0, 0.1, -0.3, FUR);
  addBox(tail, 0.56, 0.7, 0.54, 0, 0.62, -0.62, FUR2);
  addBox(tail, 0.5, 0.5, 0.6, 0, 1.08, -0.4, WHITE);
  body.add(tail);

  // Cuello
  addBox(root, 1.0, 1.0, 0.8, 0, 2.6, 1.4, FUR);

  const head = new THREE.Group();
  head.position.set(0, 3.0, 1.9);
  root.add(head);
  addBox(head, 1.6, 1.45, 1.5, 0, 0, 0.1, FUR);
  addBox(head, 0.85, 0.65, 0.8, 0, -0.28, 0.98, WHITE);        // hocico
  addBox(head, 0.38, 0.3, 0.22, 0, -0.02, 1.4, BLACK);         // nariz
  addBox(head, 0.5, 0.12, 0.1, 0, -0.55, 1.36, SHADE);         // boca
  addBox(head, 0.28, 0.22, 0.18, 0, -0.7, 1.22, PINK);         // lengüita
  addBox(head, 1.3, 0.3, 1.0, 0, 0.78, 0.0, FUR2);             // frente
  addBox(head, 1.7, 0.5, 0.4, 0, -0.5, 0.0, WHITE);            // pelusa de las mejillas
  const ears = [];
  for (const sx of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(sx * 0.9, 0.62, 0.05);
    ear.userData.base = sx * -0.38;
    ear.rotation.z = ear.userData.base;
    addBox(ear, 0.45, 1.15, 0.85, sx * 0.1, -0.5, 0, CREAM);
    head.add(ear);
    ears.push(ear);
  }
  const eyes = [];
  for (const sx of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(sx * 0.42, 0.22, 0.86);
    addBox(eye, 0.26, 0.34, 0.1, 0, 0, 0, BLACK);              // ojo liso, sin brillo
    head.add(eye);
    eyes.push(eye);
  }
  root.userData.parts = { head, ears, eyes, body, tail };
  return root;
}

/** Cerdo vóxel procedural: cuerpo cuadrado y rosado (misma morfología que la vaca), hocico ancho y orejas caídas. */
function buildVoxelPig() {
  const root = new THREE.Group();
  const P = '#f9b4c3', P2 = '#f09db1', P3 = '#fdd0da', SNOUT = '#f58aa3', SNOUT2 = '#e9728f', NOSTRIL = '#9c3a55', HOOF = '#8a4a5c', BLACK = '#0a0a10';
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(root, 0.72, 0.6, 0.72, sx * 0.62, 0.7, sz * 1.1, P);
    addBox(root, 0.76, 0.4, 0.76, sx * 0.62, 0.2, sz * 1.1, HOOF);
  }
  const body = new THREE.Group();
  root.add(body);
  addBox(body, 2.0, 0.2, 3.3, 0, 1.0, 0, P3);                  // panza
  addBox(body, 1.9, 2.0, 3.2, 0, 2.1, 0, P);                   // cuerpo
  addBox(body, 1.7, 0.25, 2.9, 0, 3.2, -0.1, P);               // lomo
  for (const sx of [-1, 1]) {
    addBox(body, 0.12, 1.1, 1.2, sx * 0.97, 2.4, -0.7, P2);    // manchas rosa oscuro
    addBox(body, 0.12, 0.7, 0.8, sx * 0.97, 1.7, 0.8, P2);
  }
  addBox(body, 1.9, 1.3, 0.5, 0, 1.9, 1.75, P3);               // pecho
  addBox(body, 1.6, 0.4, 0.8, 0, 3.05, 1.3, P3);               // cruz
  const tail = new THREE.Group();
  tail.position.set(0, 2.9, -1.65);
  tail.userData.sway = true;
  addBox(tail, 0.24, 0.24, 0.5, 0, 0.0, -0.2, P2);
  addBox(tail, 0.24, 0.5, 0.24, 0.0, 0.3, -0.42, P2);
  addBox(tail, 0.24, 0.24, 0.4, 0, 0.6, -0.3, P2);
  body.add(tail);
  const head = new THREE.Group();
  head.position.set(0, 2.0, 2.3);
  root.add(head);
  addBox(head, 1.6, 1.55, 1.3, 0, 0, 0, P);                    // cabeza
  addBox(head, 1.2, 0.85, 0.6, 0, -0.35, 0.92, SNOUT);         // hocico ancho
  addBox(head, 1.1, 0.12, 0.1, 0, 0.1, 1.2, SNOUT2);           // borde superior del hocico
  addBox(head, 0.22, 0.3, 0.1, -0.3, -0.35, 1.25, NOSTRIL);    // fosas
  addBox(head, 0.22, 0.3, 0.1, 0.3, -0.35, 1.25, NOSTRIL);
  addBox(head, 1.4, 0.3, 0.9, 0, 0.88, -0.1, P2);              // mechón
  addBox(head, 1.7, 0.4, 0.5, 0, -0.55, -0.1, P3);             // papada
  const ears = [];
  for (const sx of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(sx * 0.78, 0.55, -0.2);
    ear.userData.base = sx * -0.5;
    ear.rotation.z = ear.userData.base;
    addBox(ear, 0.75, 0.3, 0.65, sx * 0.32, 0, 0, P2);
    addBox(ear, 0.4, 0.18, 0.1, sx * 0.35, 0, 0.34, P3);
    head.add(ear);
    ears.push(ear);
  }
  const eyes = [];
  for (const sx of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(sx * 0.8, 0.2, 0.4);
    addBox(eye, 0.1, 0.36, 0.26, 0, 0, 0, BLACK);
    head.add(eye);
    eyes.push(eye);
  }
  root.userData.parts = { head, ears, eyes, body, tail };
  return root;
}

/** Gato vóxel procedural (respaldo cuando char_gato.glb no está disponible). */
function buildVoxelCat() {
  const root = new THREE.Group();
  const FUR = '#26262d', FUR2 = '#1b1b21', SHADE = '#131318', BLACK = '#050507', PINK = '#f48fb1';
  const body = new THREE.Group();
  root.add(body);
  addBox(body, 1.5, 1.4, 1.8, 0, 0.75, -0.7, FUR2);          // cadera
  addBox(body, 1.2, 2.0, 1.1, 0, 1.9, -0.15, FUR);           // torso erguido
  for (const sx of [-1, 1]) {
    addBox(body, 0.55, 1.2, 1.5, sx * 0.92, 0.6, -0.7, FUR);   // muslos
    addBox(body, 0.6, 0.28, 1.0, sx * 0.92, 0.14, 0.05, SHADE); // patas traseras
    addBox(body, 0.45, 1.5, 0.45, sx * 0.34, 0.75, 0.68, FUR);  // patas delanteras
    addBox(body, 0.55, 0.26, 0.8, sx * 0.34, 0.13, 0.82, SHADE); // patitas
  }
  const tail = new THREE.Group();
  tail.position.set(0.55, 0.4, -1.55);
  tail.userData.sway = true;
  addBox(tail, 0.4, 0.4, 0.8, 0, 0, -0.35, FUR);
  addBox(tail, 0.4, 1.5, 0.4, 0, 0.55, -0.75, FUR);
  addBox(tail, 0.4, 0.4, 0.7, 0, 1.4, -0.55, FUR2);
  addBox(tail, 0.4, 0.5, 0.4, 0, 1.15, -0.2, FUR2);
  body.add(tail);

  const head = new THREE.Group();
  head.position.set(0, 3.4, 0.15);
  root.add(head);
  addBox(head, 1.7, 1.3, 1.4, 0, 0, 0.05, FUR);
  addBox(head, 0.6, 0.42, 0.36, 0, -0.3, 0.9, FUR2);          // hocico
  addBox(head, 0.28, 0.18, 0.16, 0, -0.1, 1.12, PINK);        // nariz rosa
  const ears = [];
  for (const sx of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(sx * 0.58, 0.62, -0.05);
    addBox(ear, 0.5, 0.45, 0.35, 0, 0.2, 0, FUR);
    addBox(ear, 0.28, 0.3, 0.3, sx * -0.04, 0.55, 0, FUR2);
    head.add(ear);
    ears.push(ear);
  }
  const eyes = [];
  for (const sx of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(sx * 0.44, 0.14, 0.76);
    addBox(eye, 0.26, 0.32, 0.1, 0, 0, 0, BLACK);
    addBox(eye, 0.07, 0.08, 0.06, sx * 0.04, 0.07, 0.06, '#8a8a99');
    head.add(eye);
    eyes.push(eye);
  }
  root.userData.parts = { head, ears, eyes, body, tail };
  return root;
}

/** Borrego vóxel procedural (respaldo cuando char_borrego.glb no está disponible). */
export function buildVoxelRam() {
  const root = new THREE.Group();
  const W = '#ffffff', W2 = '#f3f3f7', W3 = '#e4e4ec';
  const CREAM = '#f4e8bd', CREAM2 = '#f9f1d4', CREAM3 = '#e9dbab';
  const TAN = '#e9bf92', TAN2 = '#d0a06f', HORN = '#c98f55', PINK = '#e3a07d', BLACK = '#0a0a10';
  // Patas cuadradas de dos tonos
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(root, 0.7, 0.52, 0.7, sx * 0.6, 0.74, sz * 1.3, TAN);
    addBox(root, 0.7, 0.48, 0.7, sx * 0.6, 0.24, sz * 1.3, TAN2);
  }
  const body = new THREE.Group();
  root.add(body);
  addBox(body, 1.95, 0.2, 3.8, 0, 1.1, 0, W3);                 // base clara
  addBox(body, 1.8, 2.4, 3.6, 0, 2.4, 0, W);                  // cuerpo (largo ≈ 2× ancho)
  addBox(body, 1.72, 0.3, 3.3, 0, 3.75, -0.1, W);               // losa superior
  for (const sx of [-1, 1]) {
    addBox(body, 0.16, 1.8, 2.5, sx * 0.97, 2.4, -0.35, W2);   // panel lateral escalonado
    addBox(body, 0.16, 0.8, 1.0, sx * 0.97, 3.3, 1.05, W);
    addBox(body, 0.16, 0.5, 0.9, sx * 0.97, 1.55, 1.2, W3);
  }
  addBox(body, 1.8, 1.4, 0.5, 0, 1.95, 2.0, W2);               // pecho blanco bajo la cabeza
  addBox(body, 1.9, 0.5, 1.0, 0, 3.25, 1.55, W2);               // flequillo escalonado
  addBox(body, 1.7, 0.35, 0.7, 0, 3.7, 1.35, W);
  addBox(body, 0.9, 0.9, 0.45, 0, 3.0, -1.95, W2);             // cola
  const head = new THREE.Group();
  head.position.set(0, 2.05, 2.6);
  root.add(head);
  addBox(head, 1.5, 1.45, 1.3, 0, 0, 0, CREAM);                // cabeza
  addBox(head, 1.15, 0.95, 1.0, 0, -0.3, 1.05, CREAM2);        // hocico grande
  addBox(head, 1.15, 0.25, 0.8, 0, -0.85, 0.95, CREAM3);       // mentón escalonado
  addBox(head, 1.6, 0.5, 1.2, 0, 0.95, -0.1, W);               // lana sobre la frente
  const ears = [];
  for (const sx of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(sx * 0.75, 0.3, -0.25);
    addBox(ear, 0.8, 0.36, 0.55, sx * 0.35, 0, 0, CREAM);
    addBox(ear, 0.12, 0.2, 0.3, sx * 0.72, 0, 0.1, PINK);
    addBox(ear, 0.36, 0.2, 0.1, sx * 0.4, 0, 0.3, PINK);
    head.add(ear);
    ears.push(ear);
    // cuerno en espiral sobre el costado de la lana
    const horn = new THREE.Group();
    horn.position.set(sx * 1.05, 3.1, 0.95);
    for (const [z, y] of [[0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [3, 1], [3, 0], [2, 0], [1, 0], [1, 1], [1, 2], [2, 2]]) addBox(horn, 0.26, 0.22, 0.22, 0, (y - 1.5) * 0.3, (z - 1.5) * 0.3, HORN);
    root.add(horn);
  }
  const eyes = [];
  for (const sx of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(sx * 0.76, 0.1, 0.4);
    addBox(eye, 0.1, 0.42, 0.26, 0, 0, 0, BLACK);
    head.add(eye);
    eyes.push(eye);
  }
  root.traverse((o) => { if (o.material?.emissive) o.material.emissive.copy(o.material.color).multiplyScalar(0.5); });
  root.userData.parts = { head, ears, eyes, body };
  return root;
}

/** Vaca vóxel procedural (respaldo cuando char_vaca.glb no está disponible). */
function buildVoxelCow() {
  const root = new THREE.Group();
  const W = '#fbfbfd', W2 = '#eeeef3', W3 = '#e2e2ea', K = '#26262e', K2 = '#1a1a21';
  const PINK = '#f2a3b4', PINK2 = '#e68ca0', HORN = '#f1e3b6', HOOF = '#3a3036', BLACK = '#0a0a10';
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(root, 0.7, 0.6, 0.7, sx * 0.62, 0.7, sz * 1.3, W);
    addBox(root, 0.74, 0.4, 0.74, sx * 0.62, 0.2, sz * 1.3, HOOF);
  }
  const body = new THREE.Group();
  root.add(body);
  addBox(body, 1.95, 0.2, 3.8, 0, 1.1, 0, W3);
  addBox(body, 1.8, 2.3, 3.6, 0, 2.35, 0, W);
  addBox(body, 1.7, 0.25, 3.3, 0, 3.62, -0.1, W);
  addBox(body, 0.5, 0.35, 0.7, 0, 0.95, -0.9, PINK);            // ubre
  // manchas negras (sobresalen un poco para verse como parches)
  for (const sx of [-1, 1]) {
    addBox(body, 0.12, 1.2, 1.3, sx * 0.93, 2.7, -0.7, K);
    addBox(body, 0.12, 0.8, 0.8, sx * 0.93, 1.9, 0.9, K);
    addBox(body, 0.12, 0.6, 0.7, sx * 0.93, 3.1, -1.2, K2);
  }
  addBox(body, 1.0, 0.12, 1.2, 0.3, 3.78, 0.2, K);
  addBox(body, 0.8, 0.12, 0.9, -0.4, 3.78, -1.1, K2);
  addBox(body, 1.8, 1.4, 0.5, 0, 1.95, 2.0, W2);
  addBox(body, 1.6, 0.4, 0.8, 0, 3.55, 1.5, W2);
  const tail = new THREE.Group();
  tail.position.set(0, 3.2, -1.85);
  tail.userData.sway = true;
  addBox(tail, 0.22, 1.6, 0.22, 0, -0.8, -0.1, W2);
  addBox(tail, 0.4, 0.5, 0.4, 0, -1.75, -0.1, K);
  body.add(tail);
  const head = new THREE.Group();
  head.position.set(0, 2.2, 2.6);
  root.add(head);
  addBox(head, 1.5, 1.5, 1.3, 0, 0, 0, W);                      // cabeza
  addBox(head, 1.2, 0.85, 0.55, 0, -0.45, 0.9, PINK);           // hocico rosa
  addBox(head, 0.2, 0.2, 0.1, -0.3, -0.35, 1.2, PINK2);         // fosas
  addBox(head, 0.2, 0.2, 0.1, 0.3, -0.35, 1.2, PINK2);
  addBox(head, 0.62, 0.62, 0.15, -0.38, 0.3, 0.62, K);          // mancha en la cara
  addBox(head, 1.4, 0.3, 0.9, 0, 0.88, -0.1, W2);               // mechón
  const ears = [];
  for (const sx of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(sx * 0.75, 0.45, -0.25);
    addBox(ear, 0.8, 0.34, 0.5, sx * 0.35, 0, 0, K);
    addBox(ear, 0.4, 0.18, 0.1, sx * 0.4, 0, 0.28, PINK);
    head.add(ear);
    ears.push(ear);
    addBox(head, 0.28, 0.5, 0.28, sx * 0.5, 1.0, -0.1, HORN);   // cuernos
    addBox(head, 0.28, 0.2, 0.28, sx * 0.6, 1.35, -0.1, HORN);
  }
  const eyes = [];
  for (const sx of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(sx * 0.76, 0.18, 0.35);
    addBox(eye, 0.1, 0.38, 0.26, 0, 0, 0, BLACK);
    head.add(eye);
    eyes.push(eye);
  }
  root.traverse((o) => { if (o.material?.emissive) o.material.emissive.copy(o.material.color).multiplyScalar(0.4); });
  root.userData.parts = { head, ears, eyes, body, tail };
  return root;
}

/** Zorro vóxel procedural (no tiene GLB: este es su modelo). Cuadrúpedo bajo, cabezota, cola con punta blanca. */
function buildVoxelFox() {
  const root = new THREE.Group();
  const OR = '#f28a24', OR2 = '#e2751a', OR3 = '#f6a043', WH = '#fbf4ea', WH2 = '#eadfce', BR = '#5b3017', BR2 = '#3f200f', BLACK = '#14141c';
  // Patas oscuras
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(root, 0.62, 0.9, 0.62, sx * 0.64, 0.45, sz * 0.95, BR);
    addBox(root, 0.68, 0.2, 0.78, sx * 0.64, 0.1, sz * 0.95 + 0.06, BR2);
  }
  const body = new THREE.Group();
  root.add(body);
  addBox(body, 1.9, 1.3, 2.6, 0, 1.45, 0, OR);                 // cuerpo
  addBox(body, 1.5, 0.3, 2.2, 0, 2.18, -0.1, OR3);             // lomo más claro
  addBox(body, 1.3, 0.5, 1.9, 0, 0.9, 0, WH2);                 // panza
  addBox(body, 1.3, 0.95, 0.3, 0, 1.45, 1.3, WH);              // pecho blanco
  for (const sx of [-1, 1]) addBox(body, 0.12, 0.9, 1.4, sx * 0.99, 1.5, -0.45, OR2); // flancos
  const tail = new THREE.Group();
  tail.position.set(0, 1.75, -1.3);
  tail.userData.sway = true;
  tail.rotation.x = 0.7;
  addBox(tail, 0.8, 0.8, 1.5, 0, 0, -0.7, OR);
  addBox(tail, 0.84, 0.84, 0.8, 0, 0, -1.8, WH);
  body.add(tail);

  const head = new THREE.Group();
  head.position.set(0, 2.6, 1.05);
  root.add(head);
  addBox(head, 1.9, 1.65, 1.7, 0, 0, 0.15, OR);                // cabeza
  addBox(head, 1.2, 0.3, 1.4, 0, 0.9, 0.2, OR3);              // coronilla
  addBox(head, 1.0, 0.7, 0.5, 0, -0.4, 1.15, WH);              // hocico
  addBox(head, 0.36, 0.28, 0.22, 0, -0.08, 1.45, BLACK);        // nariz
  for (const sx of [-1, 1]) addBox(head, 0.34, 0.7, 0.94, sx * 0.88, -0.4, 0.64, WH); // mejillas (sobresalen 0.08 del frente para evitar z-fighting)
  const ears = [];
  for (const sx of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(sx * 0.62, 0.85, 0.0);
    addBox(ear, 0.62, 0.6, 0.5, 0, 0.3, 0, OR);
    addBox(ear, 0.62, 0.26, 0.5, 0, 0.73, 0, BR);                // punta oscura
    addBox(ear, 0.32, 0.4, 0.1, 0, 0.3, 0.27, BR2);             // interior
    head.add(ear);
    ears.push(ear);
  }
  const eyes = [];
  for (const sx of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(sx * 0.55, 0.26, 1.01);
    addBox(eye, 0.3, 0.38, 0.1, 0, 0, 0, BLACK);
    head.add(eye);
    eyes.push(eye);
  }
  root.userData.parts = { head, ears, eyes, body, tail };
  return root;
}

/** Jirafa vóxel procedural (no tiene GLB: este es su modelo). Cuello largo con manchas, cuernitos con bolitas. */
function buildVoxelGiraffe() {
  const root = new THREE.Group();
  const YE = '#ffcf3f', YE2 = '#f4b928', YE3 = '#ffe07a', SP = '#a8601f', SP2 = '#8a4a14', CR = '#fff1c4', BLACK = '#14141c', HOOF = '#4a2a12';
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(root, 0.55, 1.0, 0.55, sx * 0.62, 0.5, sz * 0.85, YE);
    addBox(root, 0.6, 0.3, 0.62, sx * 0.62, 0.15, sz * 0.85 + 0.03, HOOF);
  }
  const body = new THREE.Group();
  root.add(body);
  addBox(body, 1.9, 1.3, 2.5, 0, 1.6, 0, YE);                  // cuerpo
  addBox(body, 1.5, 0.25, 2.1, 0, 2.3, -0.05, YE3);            // lomo claro
  addBox(body, 1.3, 0.4, 1.9, 0, 1.05, 0, CR);                   // panza
  for (const sx of [-1, 1]) {                                   // manchas
    addBox(body, 0.12, 0.55, 0.6, sx * 0.97, 1.85, -0.6, SP);
    addBox(body, 0.12, 0.45, 0.5, sx * 0.97, 1.45, 0.5, SP2);
    addBox(body, 0.12, 0.35, 0.4, sx * 0.97, 2.0, 0.7, SP);
  }
  addBox(body, 0.55, 0.12, 0.55, 0.3, 2.45, -0.6, SP);
  addBox(body, 0.45, 0.12, 0.45, -0.4, 2.45, 0.3, SP2);
  const tail = new THREE.Group();
  tail.position.set(0, 2.05, -1.25);
  tail.userData.sway = true;
  addBox(tail, 0.22, 1.0, 0.22, 0, -0.5, -0.05, YE2);
  addBox(tail, 0.4, 0.4, 0.4, 0, -1.15, -0.05, SP2);
  body.add(tail);
  // Cuello: pila de tramos con manchas
  const neck = new THREE.Group();
  root.add(neck);
  addBox(neck, 0.85, 0.9, 0.9, 0, 2.6, 0.95, YE);
  addBox(neck, 0.8, 0.9, 0.85, 0, 3.4, 1.05, YE);
  addBox(neck, 0.4, 0.45, 0.12, 0.2, 2.75, 1.45, SP);
  addBox(neck, 0.45, 0.4, 0.12, -0.15, 3.55, 1.5, SP2);
  for (const sx of [-1, 1]) {
    addBox(neck, 0.12, 0.5, 0.45, sx * 0.43, 2.85, 0.95, SP);
    addBox(neck, 0.12, 0.45, 0.4, sx * 0.4, 3.6, 1.05, SP2);
  }
  addBox(neck, 0.5, 1.9, 0.12, 0, 3.0, 0.55, SP2);              // crin
  const head = new THREE.Group();
  head.position.set(0, 4.1, 1.2);
  root.add(head);
  addBox(head, 1.25, 0.95, 1.2, 0, 0, 0.15, YE);                // cabeza
  addBox(head, 0.95, 0.65, 0.55, 0, -0.2, 0.95, YE3);           // hocico
  addBox(head, 0.2, 0.18, 0.12, -0.22, -0.12, 1.24, SP2);       // fosas
  addBox(head, 0.2, 0.18, 0.12, 0.22, -0.12, 1.24, SP2);
  addBox(head, 0.6, 0.1, 0.1, 0, -0.45, 1.2, SP);               // boca
  const ears = [];
  for (const sx of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(sx * 0.72, 0.25, -0.05);
    addBox(ear, 0.55, 0.25, 0.4, sx * 0.22, 0, 0, YE2);
    addBox(ear, 0.25, 0.16, 0.25, sx * 0.34, 0, 0.05, SP);
    head.add(ear);
    ears.push(ear);
    addBox(head, 0.2, 0.4, 0.2, sx * 0.32, 0.65, 0.05, YE2);     // cuernitos
    addBox(head, 0.34, 0.28, 0.34, sx * 0.32, 0.98, 0.05, SP2);
  }
  const eyes = [];
  for (const sx of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(sx * 0.5, 0.16, 0.76);
    addBox(eye, 0.24, 0.3, 0.1, 0, 0, 0, BLACK);
    /*addBox(eye, 0.08, 0.09, 0.06, sx * 0.03, 0.07, 0.06, '#ffffff');*/
    head.add(eye);
    eyes.push(eye);
  }
  root.userData.parts = { head, ears, eyes, body, tail };
  return root;
}

export const CHARS={oveja:buildVoxelSheep,perro:buildVoxelDog,gato:buildVoxelCat,cerdo:buildVoxelPig,borrego:buildVoxelRam,vaca:buildVoxelCow,zorro:buildVoxelFox,jirafa:buildVoxelGiraffe};

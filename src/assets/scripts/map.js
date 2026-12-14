export function createMap(world, zones) {
  const mini = document.getElementById('mini'), big = document.getElementById('big'); let mark = null;
  big.width = big.height = 800;
  function draw(cv, p, scale, cx, cz) {
    const g = cv.getContext('2d'), W = cv.width; g.resetTransform(); g.fillStyle = '#5d9a4b'; g.fillRect(0, 0, W, W);
    g.translate(W / 2, W / 2); g.scale(scale, scale); g.translate(-cx, -cz);
    const h = world.half; g.fillStyle = '#454a66'; g.fillRect(-h, -h, h * 2, h * 2);
    for (const [x, z, w, d, c] of world.rects) { g.fillStyle = c; g.fillRect(x, z, w, d); }
    if (mark) { g.strokeStyle = '#ff3dbb'; g.lineWidth = 4 / scale; g.beginPath(); g.moveTo(p.root.position.x, p.root.position.z); g.lineTo(...mark); g.stroke(); g.fillStyle = '#ff3dbb'; g.beginPath(); g.arc(...mark, 7 / scale, 0, 7); g.fill(); }
    g.translate(p.root.position.x, p.root.position.z); g.rotate(-p.root.rotation.y); g.scale(1 / scale, 1 / scale);
    g.fillStyle = '#fff'; g.strokeStyle = '#111'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 12); g.lineTo(8, -9); g.lineTo(0, -4); g.lineTo(-8, -9); g.closePath(); g.fill(); g.stroke();
  }
  const cx = (world.desert.maxX - world.half) / 2, scale = () => 760 / (world.desert.maxX + world.half);
  const drawBig = p => { draw(big, p, scale(), cx, 0); const g = big.getContext('2d'); g.resetTransform(); g.fillStyle = '#fff'; g.font = '600 15px system-ui'; g.textAlign = 'center';
    zones.forEach((z, i) => { const a = i / zones.length * 6.283; g.fillText(z + ' (pronto)', 400 + Math.cos(a) * 310, 400 + Math.sin(a) * 380); }); };
  let player;
  big.onpointerdown = e => { const r = big.getBoundingClientRect(), k = 800 / r.width; mark = [((e.clientX - r.x) * k - 400) / scale() + cx, ((e.clientY - r.y) * k - 400) / scale()]; drawBig(player); };
  return { mini: p => { if (mark && Math.hypot(p.root.position.x - mark[0], p.root.position.z - mark[1]) < 6) mark = null; draw(mini, p, .85, p.root.position.x, p.root.position.z); },
    open: p => { player = p; drawBig(p); }, get mark() { return mark; }, set mark(v) { mark = v; } };
}

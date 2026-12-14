export function createInput(canvas, on) {
  const keys = {}, s = { x: 0, y: 0, run: false, jump: false, yaw: 0, pitch: .3, dist: 17, sens: 1 };
  const $ = id => document.getElementById(id), stick = $('stick'), knob = stick.firstChild;
  let sid = null, look = null;
  const move = e => { const r = stick.getBoundingClientRect(); let x = (e.clientX - r.x - 60) / 45, y = (e.clientY - r.y - 60) / 45; const m = Math.max(1, Math.hypot(x, y)); s.x = x / m; s.y = y / m; knob.style.translate = `${s.x * 40}px ${s.y * 40}px`; };
  stick.onpointerdown = e => { sid = e.pointerId; stick.setPointerCapture(sid); move(e); };
  stick.onpointermove = e => e.pointerId === sid && move(e);
  stick.onpointerup = stick.onpointercancel = () => { sid = null; s.x = s.y = 0; knob.style.translate = ''; };
  canvas.onpointerdown = e => { look = [e.pointerId, e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); };
  canvas.onpointermove = e => { if (look?.[0] !== e.pointerId) return; s.yaw -= (e.clientX - look[1]) * .006 * s.sens; s.pitch = Math.min(1.2, Math.max(-.1, s.pitch + (e.clientY - look[2]) * .004 * s.sens)); look = [e.pointerId, e.clientX, e.clientY]; };
  canvas.onpointerup = canvas.onpointercancel = () => look = null;
  canvas.onwheel = e => s.dist = Math.min(34, Math.max(9, s.dist + e.deltaY * .02));
  for (const k of ['run', 'jump']) { $(k).onpointerdown = () => s[k] = true; $(k).onpointerup = $(k).onpointercancel = $(k).onpointerleave = () => s[k] = false; }
  addEventListener('keydown', e => { keys[e.code] = true; document.body.classList.add('kb'); if (!e.repeat && (e.code === 'Escape' || e.code === 'KeyP')) on.pause(); if (!e.repeat && e.code === 'KeyM') on.map(); });
  addEventListener('keyup', e => keys[e.code] = false);
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  addEventListener('pointerdown', e => e.pointerType === 'touch' && document.body.classList.remove('kb'));
  const axis = (a, b, c, d) => (keys[a] || keys[b] ? 1 : 0) - (keys[c] || keys[d] ? 1 : 0);
  s.read = () => ({ r: s.x + axis('KeyD', 'ArrowRight', 'KeyA', 'ArrowLeft'), f: -s.y + axis('KeyW', 'ArrowUp', 'KeyS', 'ArrowDown'), run: s.run || keys.ShiftLeft || keys.ShiftRight, jump: s.jump || keys.Space });
  return s;
}

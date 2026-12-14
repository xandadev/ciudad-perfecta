let ctx;
const unlock = () => { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); };
globalThis.addEventListener?.('pointerdown', unlock);
globalThis.addEventListener?.('keydown', unlock);
export function honk(volume = 1, pitch = 1) {
  if (!ctx || volume <= 0) return;
  const out = ctx.createGain(), t = ctx.currentTime;
  out.connect(ctx.destination); out.gain.setValueAtTime(0, t);
  for (const [a, b] of [[0, .16], [.23, .55]]) { out.gain.setValueAtTime(.09 * volume, t + a); out.gain.setValueAtTime(0, t + b); }
  for (const f of [370, 466]) { const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = f * pitch; o.connect(out); o.start(t); o.stop(t + .6); }
}

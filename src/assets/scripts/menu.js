import { slots, saveSlot, settings, saveSettings } from './save.js';
import { CHARS } from './characters.js';
const el = document.getElementById('menu');
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I = { play: 'M7 4l13 8-13 8z', plus: 'M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z', load: 'M3 5h7l2 3h9v11H3z', cfg: 'M3 6h11v-2h3v2h4v2h-4v2h-3V8H3zm0 10h4v-2h3v2h11v2H10v2H7v-2H3z', keys: 'M2 6h20v12H2zm3 3v2h2V9zm4 0v2h2V9zm4 0v2h2V9zm4 0v2h2V9zM7 14v2h10v-2z', back: 'M11 5v4h9v6h-9v4l-8-7z' };

export function createMenu(api) {
  // items: [texto, acción, icono, clase] o un elemento del DOM
  const show = (title, items, card = true) => {
    el.hidden = false; el.scrollTop = 0;
    const box = document.createElement('div'); box.className = card ? 'box card' : 'box';
    box.innerHTML = card ? `<h2>${title}</h2>` : `<h1>${title}</h1>`;
    for (const it of items) {
      if (it instanceof Node) { box.append(it); continue; }
      const [text, fn, icon, cls = ''] = it, b = document.createElement('button');
      b.className = cls; b.innerHTML = (icon ? svg(I[icon]) : '') + `<span>${text}</span>`; b.onclick = fn; box.append(b);
    }
    el.replaceChildren(box);
  };
  const cap = c => c[0].toUpperCase() + c.slice(1);
  const info = i => { const s = slots()[i]; return s ? `Partida ${i + 1}: ${cap(s.char)}, ${new Date(s.date).toLocaleDateString('es-MX')}` : `Partida ${i + 1}: vacía`; };
  const resumeLast = () => { const s = slots(), i = s.map((v, i) => [v?.date || 0, i]).sort((a, b) => b[0] - a[0])[0][1]; s[i] ? api.start(i, s[i]) : slotList(true); };
  const main = () => show('Ciudad<br>Perfecta', [
    [slots().some(Boolean) ? 'Continuar' : 'Jugar', resumeLast, 'play', 'main'],
    ['Nueva', () => slotList(true), 'plus', 'half'], ['Cargar', () => slotList(false), 'load', 'half'],
    ['Ajustes', () => config(main), 'cfg', 'half'], ['Controles', () => help(main), 'keys', 'half']], false);
  const chars = i => show('Elige tu personaje', [...Object.keys(CHARS).map(c => [cap(c), () => { saveSlot(i, { char: c }); api.start(i, { char: c }); }, null, 'half']), ['Volver', main, 'back']]);
  const slotList = isNew => show(isNew ? 'Nueva partida' : 'Cargar partida', [...[0, 1, 2].map(i => [info(i), () => {
    const s = slots()[i];
    if (!isNew) return s && api.start(i, s);
    s ? show('¿Sobrescribir partida?', [['Sí, empezar de nuevo', () => chars(i), 'play', 'main'], ['Cancelar', main, 'back']]) : chars(i);
  }]), ['Volver', main, 'back']]);
  const field = (text, key, opts) => {
    const l = document.createElement('label'), s = document.createElement('select'); l.textContent = text;
    for (const [n, v] of opts) s.add(new Option(n, v));
    s.value = settings[key]; s.onchange = () => { settings[key] = JSON.parse(s.value); saveSettings(); api.apply(); }; l.append(s); return l;
  };
  const config = back => show('Ajustes', [
    field('Sombras', 'shadows', [['Sí', true], ['No', false]]), field('Calidad', 'quality', [['Baja', 1], ['Media', 1.5], ['Alta', 2]]), field('Cámara', 'sens', [['Lenta', .6], ['Normal', 1], ['Rápida', 1.6]]),
    ['Pantalla completa', () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()], ['Volver', back, 'back']]);
  const help = back => { const p = document.createElement('p'); p.innerHTML = 'Móvil: palanca para moverte, arrastra para girar la cámara.<br>Teclado: WASD o flechas, Shift corre, Espacio salta.<br>M abre el mapa, Esc pausa. Ratón: arrastra y usa la rueda.'; show('Controles', [p, ['Volver', back, 'back']]); };
  const pause = () => show('Pausa', [
    ['Reanudar', api.resume, 'play', 'main'], ['Mapa', api.map, null, 'half'], ['Guardar', () => alert(api.save() ? 'Partida guardada' : 'No se pudo guardar'), null, 'half'],
    ['Ajustes', () => config(pause), 'cfg', 'half'], ['Controles', () => help(pause), 'keys', 'half'], ['Salir al menú', () => { api.quit(); main(); }, 'back']]);
  return { main, pause, hide: () => el.hidden = true };
}

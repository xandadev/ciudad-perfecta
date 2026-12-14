const KEY = 'ciudad-voxel';
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
export const slots = () => read(KEY, [null, null, null]);
export const saveSlot = (i, data) => { const s = slots(); s[i] = data && { ...data, date: Date.now() }; return write(KEY, s); };
export const settings = { shadows: true, quality: 1.5, sens: 1, ...read(KEY + '-cfg', {}) };
export const saveSettings = () => write(KEY + '-cfg', settings);

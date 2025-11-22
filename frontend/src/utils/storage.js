export function save(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

export function load(key, fallback = null) {
  const s = localStorage.getItem(key);
  if (!s) return fallback;
  try { return JSON.parse(s); } catch(e) { return fallback; }
}

export function remove(key) {
  localStorage.removeItem(key);
}


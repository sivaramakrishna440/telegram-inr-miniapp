const BASE = process.env.REACT_APP_API_BASE || "";

export async function fetchJSON(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, opts);
  if (!res.ok) throw new Error("API error");
  return res.json();
}

// Example endpoints (backend should implement)
export function getUserProfile() { return fetchJSON("/api/user/profile"); }
export function getCards() { return fetchJSON("/api/cards"); }
export function postPlayGame(gameId, payload) { return fetchJSON(`/api/games/${gameId}/play`, { method: "POST", body: JSON.stringify(payload) }); }


// Simple client-side status marker (server must verify real joins)
export function markSocialJoined(platform, userId) {
  // Post to backend for server-side verification
  return fetch(`/api/social/joined`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ platform, userId })
  }).then(r => r.json());
}


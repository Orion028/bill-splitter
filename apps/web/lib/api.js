const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

// Every call to Express goes through here, so the address and cookie setting live in one place.
export async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, { credentials: "include", ...options });
  // fetch only throws when there is no response, so check for error statuses too.
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return res.json();
}

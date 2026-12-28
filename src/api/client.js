const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

export async function request(path, { body, ...options } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include", // send the login cookie
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const error = new Error(data.message ?? `Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return res.status === 204 ? null : res.json();
}

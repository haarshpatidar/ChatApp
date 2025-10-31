const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3000/api";

type AuthResponse = { user?: any; token?: string; error?: string };

async function handleResp(res: Response) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || res.statusText);
  return data;
}

export async function auth(action: "login" | "register", payload: { email: string; password: string; name?: string }) {
  const url = `${API_BASE}/auth?action=${action}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResp(res) as Promise<AuthResponse>;
}

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export function setToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem("token", token);
  else localStorage.removeItem("token");
}

export async function fetchRooms() {
  const res = await fetch(`${API_BASE}/rooms`);
  return handleResp(res);
}

export async function createRoom(name: string) {
  const token = getToken();
  const res = await fetch(`${API_BASE}/rooms`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ name }),
  });
  return handleResp(res);
}

export async function getRoom(roomId: string) {
  const res = await fetch(`${API_BASE}/rooms/${roomId}`);
  return handleResp(res);
}

export async function sendMessageREST(roomId: string, content: string) {
  const token = getToken();
  const res = await fetch(`${API_BASE}/rooms/${roomId}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ content }),
  });
  return handleResp(res);
}

export async function getMessagesREST(roomId: string) {
  const res = await fetch(`${API_BASE}/rooms/${roomId}/messages`);
  return handleResp(res);
}

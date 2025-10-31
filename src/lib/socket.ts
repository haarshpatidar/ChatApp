import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export function connectSocket(token?: string) {
  if (socket && socket.connected) return socket;
  const URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3001";
  socket = io(URL, {
    auth: { token },
    transports: ["websocket"],
    autoConnect: true,
  });
  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export function getSocket() {
  return socket;
}

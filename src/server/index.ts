import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import { verifyToken } from "../lib/jwt";
import { connectDB } from "../lib/db";
import Message from "../modules/message/message.model";
import Room from "../modules/room/room.model";

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

io.use((socket, next) => {
  const token =
    socket.handshake.auth?.token ||
    socket.handshake.headers?.authorization?.toString()?.replace("Bearer ", "");

  if (!token) return next(new Error("Unauthorized"));

  try {
    const payload: any = verifyToken(token);
    if (!payload?.id) return next(new Error("Invalid token"));

    (socket as any).userId = payload.id;
    next();
  } catch (err: any) {
    next(new Error("Invalid token: " + err.message));
  }
});

io.on("connection", (socket) => {
  const userId = (socket as any).userId;
  console.log("Socket connected:", socket.id, "User:", userId);

  socket.on("joinRoom", async (roomId: string) => {
    socket.join(roomId);
    io.to(roomId).emit("userJoined", { userId, roomId });
  });

  socket.on("leaveRoom", async (roomId: string) => {
    socket.leave(roomId);
    io.to(roomId).emit("userLeft", { userId, roomId });
  });

  socket.on("sendMessage", async (payload: { roomId: string; content: string }) => {
    try {
      await connectDB();
      const msg = await Message.create({
        roomId: payload.roomId,
        senderId: userId,
        content: payload.content,
      });
      const populated = await msg.populate("senderId", "name email");
      io.to(payload.roomId).emit("message", populated);
    } catch (err: any) {
      socket.emit("error", { message: err.message });
    }
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Socket server running on port ${PORT}`);
});

"use client";
import React, { useEffect, useState } from "react";
import { Room, Message } from "../types";
import { connectSocket, getSocket, disconnectSocket } from "../lib/socket";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import { sendMessageREST, getMessagesREST } from "../lib/api";

export default function ChatRoom({ room }: { room: Room }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : undefined;
    const sock = connectSocket(token || undefined);
    sock.on("connect", () => setConnected(true));
    sock.on("disconnect", () => setConnected(false));
    sock.emit("joinRoom", room._id);

    sock.on("message", (msg: Message) => {
      setMessages((m) => [...m, msg]);
    });

    sock.on("userJoined", (p) => {
      // optional: show system message
    });

    // load last messages from REST (if your API exposes GET /rooms/:roomId/messages)
    getMessagesREST(room._id).then((d: any) => {
      if (Array.isArray(d)) setMessages(d.reverse ? d.reverse() : d);
      if (d.messages) setMessages(d.messages);
    }).catch(() => { /* ignore */ });

    return () => {
      const s = getSocket();
      s?.emit("leaveRoom", room._id);
      disconnectSocket();
    };
  }, [room._id]);

  async function send(content: string) {
    // send via socket if available, otherwise fallback to REST
    const s = getSocket();
    if (s && s.connected) {
      s.emit("sendMessage", { roomId: room._id, content });
    } else {
      // fallback
      await sendMessageREST(room._id, content);
    }
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>{room.name}</h3>
        <div style={{ fontSize: 13, color: connected ? "green" : "red" }}>{connected ? "Connected" : "Disconnected"}</div>
      </div>

      <MessageList messages={messages} />
      <MessageInput onSend={send} />
    </div>
  );
}

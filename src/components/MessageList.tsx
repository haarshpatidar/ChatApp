"use client";
import React from "react";
import { Message } from "../types";

export default function MessageList({ messages = [] }: { messages: Message[] }) {
  return (
    <div style={{ maxHeight: "60vh", overflow: "auto", padding: 8, marginTop: 12 }}>
      {messages.map((m) => {
        const senderName = typeof m.senderId === "string" ? "?" : (m.senderId as any).name;
        return (
          <div key={(m as any)._id || Math.random()} className="message" style={{ background: "#f1f5f9" }}>
            <div className="meta">{senderName} • {new Date(m.createdAt || Date.now()).toLocaleString()}</div>
            <div>{m.content}</div>
          </div>
        );
      })}
    </div>
  );
}

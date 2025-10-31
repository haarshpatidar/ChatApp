"use client";
import React, { useState } from "react";

export default function MessageInput({ onSend }: { onSend: (val: string) => Promise<void> }) {
  const [val, setVal] = useState("");
  const [sending, setSending] = useState(false);

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    if (!val.trim()) return;
    setSending(true);
    try {
      await onSend(val.trim());
      setVal("");
    } catch (err: any) {
      alert(err.message || "Send failed");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={send} style={{ display: "flex", gap: 8, marginTop: 12 }}>
      <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Write a message..." style={{ flex: 1 }} />
      <button type="submit" disabled={sending || !val.trim()}>{sending ? "Sending..." : "Send"}</button>
    </form>
  );
}

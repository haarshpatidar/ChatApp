"use client";
import React from "react";
import Link from "next/link";
import { Room } from "../types";

export default function RoomList({ rooms = [] }: { rooms: Room[] }) {
  if (!rooms.length) return <div>No rooms yet.</div>;
  return (
    <ul style={{ marginTop: 12 }}>
      {rooms.map((r) => (
        <li key={r._id} style={{ padding: 8, borderBottom: "1px solid #eee" }}>
          <Link href={`/rooms/${r._id}`}>
            <a style={{ fontWeight: 600 }}>{r.name}</a>
          </Link>
          <div style={{ fontSize: 12, color: "#666" }}>Members: {r.members?.length || 0}</div>
        </li>
      ))}
    </ul>
  );
}

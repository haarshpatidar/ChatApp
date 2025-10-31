"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import ChatRoom from "../../../components/ChatRoom";
import { getRoom, getToken } from "../../../lib/api";

export default function RoomPage() {
  const params = useParams();
  const router = useRouter();
  const roomId = params?.roomId as string;

  const [room, setRoom] = useState<any>(null);

  useEffect(() => {
    if (!roomId) return;
    getRoom(roomId).then((d) => {
      if (!d.room) {
        alert("Room not found");
        router.replace("/rooms");
      } else setRoom(d.room);
    });
  }, [roomId, router]);

  if (!room) return <div>Loading room...</div>;
  return <ChatRoom room={room} />;
}

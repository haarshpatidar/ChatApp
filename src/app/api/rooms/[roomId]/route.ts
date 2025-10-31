// src/app/api/rooms/[roomId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getRoomById, removeMember } from "@/modules/room/room.service";

export async function GET(req: NextRequest, { params }: { params: { roomId: string } }) {
  const room = await getRoomById(params.roomId);
  return NextResponse.json({ room });
}

export async function DELETE(req: NextRequest, { params }: { params: { roomId: string } }) {
  // implement room deletion with auth check (omitted for brevity)
  return NextResponse.json({ ok: true });
}

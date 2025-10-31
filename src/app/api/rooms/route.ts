import { verifyToken } from "../../../lib/jwt";
import { NextRequest, NextResponse } from "next/server";
import { createRoom, getRooms } from "../../../modules/room/room.service";

export async function GET() {
  const rooms = await getRooms();
  return NextResponse.json({ rooms });
}

export async function POST(req: NextRequest) {
  try {
    const auth = req.headers.get("authorization") || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
    if (!token)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const payload: any = verifyToken(token);
    const body = await req.json();

    // Use the right key here
    const userId = payload._id || payload.id;
    if (!userId)
      return NextResponse.json(
        { error: "Invalid token payload" },
        { status: 400 }
      );

    const room = await createRoom(body.name, userId);
    return NextResponse.json({ room }, { status: 201 });
  } catch (err: any) {
    console.error("Error creating room:", err);
    return NextResponse.json(
      { error: "Failed to create room" },
      { status: 500 }
    );
  }
}

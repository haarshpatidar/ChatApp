import { NextRequest, NextResponse } from "next/server";
import { sendMessage } from "@/modules/message/message.service";
import { verifyToken } from "@/lib/jwt";

export async function POST(req: NextRequest, { params }: { params: { roomId: string } }) {
    try {
        const token = req.headers.get("authorization")?.split(" ")[1];
        if (!token) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const payload: any = verifyToken(token);
        const { content } = await req.json();

        const message = await sendMessage(params.roomId, payload.id, content);
        return NextResponse.json({ message });
    } catch (error: any) {
        console.error("Error sending message:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

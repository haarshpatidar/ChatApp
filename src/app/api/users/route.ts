// src/app/api/users/route.ts
import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";
import { connectDB } from "@/lib/db";
import User from "@/modules/user/user.model";

export async function GET(req: NextRequest) {
    // list users (or current user if token)
    await connectDB();
    const auth = req.headers.get("authorization") || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
    if (token) {
        const payload: any = verifyToken(token);
        const user = await User.findById(payload.id).select("-password");
        return NextResponse.json({ user });
    }
    const users = await User.find().select("-password");
    return NextResponse.json({ users });
}

export async function PATCH(req: NextRequest) {
    const auth = req.headers.get("authorization") || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const payload: any = verifyToken(token);
    if (!payload?.id) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

    const updates = await req.json();
    await connectDB();
    const updated = await User.findByIdAndUpdate(payload.id, updates, { new: true }).select("-password");
    return NextResponse.json({ user: updated });
}

// src/middleware/authMiddleware.ts
import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "../lib/jwt";
import { connectDB } from "../lib/db";
import User from "../modules/user/user.model";

export async function requireAuth(req: NextRequest) {
  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = verifyToken(token) as any;
  if (!payload?.id) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

  await connectDB();
  const user = await User.findById(payload.id).select("-password");
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 401 });
  // attach to req? route handlers will re-verify if needed
  return { user };
}

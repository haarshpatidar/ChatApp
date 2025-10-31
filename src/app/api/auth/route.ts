// src/app/api/auth/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createUser, findUserByEmail } from "@/modules/user/user.service";
import { signToken } from "@/lib/jwt";
import { connectDB } from "@/lib/db";
import User from "@/modules/user/user.model";

export async function POST(req: NextRequest) {
  const url = new URL(req.url);
  const action = url.searchParams.get("action") || "login"; // allow /api/auth?action=register
  const body = await req.json();

  await connectDB();

  try {
    if (action === "register") {
      const user = await createUser(body);
      const token = signToken({ id: user._id });
      return NextResponse.json({ user: { id: user._id, name: user.name, email: user.email }, token });
    }

    // login
    const { email, password } = body;
    const user = await findUserByEmail(email);
    if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    const match = await user.comparePassword(password);
    if (!match) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    const token = signToken({ id: user._id });
    return NextResponse.json({ user: { id: user._id, name: user.name, email: user.email }, token });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Error" }, { status: 400 });
  }
}

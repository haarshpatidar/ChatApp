import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/chat-app";

if (!MONGODB_URI) throw new Error("MONGODB_URI not set");

let cached: { conn: typeof mongoose | null } = (global as any)._mongo || { conn: null };

export async function connectDB() {
    if (cached.conn) return cached.conn;
    const opts = { bufferCommands: false };
    const conn = await mongoose.connect(MONGODB_URI, opts);
    cached.conn = conn;
    (global as any)._mongo = cached;
    return conn;
}

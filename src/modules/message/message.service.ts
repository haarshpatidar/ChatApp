import Message from "./message.model";
import { connectDB } from "../../lib/db";

export async function sendMessage(roomId: string, senderId: string, content: string) {
  await connectDB();
  const message = await Message.create({ roomId, senderId, content });
  return message;
}

export async function getMessages(roomId: string, limit = 50) {
  await connectDB();
  return Message.find({ roomId }).sort({ createdAt: -1 }).limit(limit).populate("senderId", "-password");
}

export async function deleteMessage(messageId: string, userId?: string) {
  await connectDB();
  // Basic: allow deleting only by sender (extend with admin logic later)
  const msg = await Message.findById(messageId);
  if (!msg) throw new Error("Message not found");
  if (userId && msg.senderId.toString() !== userId) throw new Error("Not allowed");
  await msg.remove();
  return true;
}

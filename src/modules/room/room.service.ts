// src/modules/room/room.service.ts
import Room from "./room.model";
import { connectDB } from "../../lib/db";
import mongoose from "mongoose";

export async function createRoom(name: string, userId: string) {
  await connectDB();
  const room = await Room.create({
    name,
    createdBy: userId,
    members: [new mongoose.Types.ObjectId(userId)],
    admins: [new mongoose.Types.ObjectId(userId)],
  });
  return room;
}

export async function getRooms() {
  await connectDB();
  return Room.find().populate("createdBy members admins", "-password");
}

export async function getRoomById(roomId: string) {
  await connectDB();
  return Room.findById(roomId).populate("members admins createdBy", "-password");
}

export async function addMember(roomId: string, userId: string) {
  await connectDB();
  return Room.findByIdAndUpdate(roomId, { $addToSet: { members: userId } }, { new: true });
}

export async function removeMember(roomId: string, userId: string) {
  await connectDB();
  return Room.findByIdAndUpdate(roomId, { $pull: { members: userId, admins: userId } }, { new: true });
}

export async function makeAdmin(roomId: string, userId: string) {
  await connectDB();
  return Room.findByIdAndUpdate(roomId, { $addToSet: { admins: userId } }, { new: true });
}

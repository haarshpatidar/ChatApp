// import Room, { IRoom } from "@/modules/room/room.model";
// import { connectDB } from "@/lib/db";

// export async function getAllRooms(): Promise<IRoom[]> {
//   await connectDB();
//   return Room.find().populate("createdBy", "name email").exec();
// }

// export async function getRoomById(roomId: string): Promise<IRoom | null> {
//   await connectDB();
//   return Room.findById(roomId).populate("createdBy", "name email").exec();
// }

// export async function createRoom(name: string, createdBy: string): Promise<IRoom> {
//   await connectDB();
//   const room = new Room({ name, createdBy });
//   return room.save();
// }

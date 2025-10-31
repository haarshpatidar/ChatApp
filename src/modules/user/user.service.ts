import User, { IUser } from "./user.model";
import { connectDB } from "../../lib/db";

export async function createUser(data: { name: string; email: string; password: string }) {
  await connectDB();
  const exists = await User.findOne({ email: data.email });
  if (exists) throw new Error("Email already registered");
  const user = await User.create(data);
  return user;
}

export async function findUserByEmail(email: string) {
  await connectDB();
  return User.findOne({ email });
}

export async function findUserById(id: string) {
  await connectDB();
  return User.findById(id).select("-password");
}

export async function updateUser(id: string, updates: Partial<IUser>) {
  await connectDB();
  return User.findByIdAndUpdate(id, updates, { new: true }).select("-password");
}

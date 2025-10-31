"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Room {
  _id: string;
  name: string;
  createdBy: { name: string };
}

interface User {
  _id: string;
  name: string;
  email: string;
}

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [newRoom, setNewRoom] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Get user data from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/rooms", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch rooms");
      setRooms(data.rooms);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!user) {
      setError("User not found. Please log in again.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/rooms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: newRoom, createdBy: user._id }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create room");

      setRooms([...rooms, data.room]);
      setNewRoom("");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Chat Rooms</h1>

        <form onSubmit={handleCreateRoom} className="flex mb-6 space-x-2">
          <input
            type="text"
            placeholder="Enter room name"
            value={newRoom}
            onChange={(e) => setNewRoom(e.target.value)}
            className="flex-1 p-2 border border-gray-300 rounded"
            required
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Create
          </button>
        </form>

        {error && <p className="text-center text-red-500 mb-4">{error}</p>}

        <ul className="space-y-2">
          {rooms.map((room) => (
            <li
              key={room._id}
              className="flex justify-between items-center p-3 border border-gray-200 rounded hover:bg-gray-50"
            >
              <Link
                href={`/rooms/${room._id}`}
                className="text-blue-600 hover:underline"
              >
                {room.name}
              </Link>
              <span className="text-sm text-gray-500">
                Created by {room.createdBy?.name || "Unknown"}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

"use client";
import { useState, useEffect } from "react";
import { User } from "../types";
import { getToken, setToken } from "../lib/api";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = getToken();
    if (!token) { setReady(true); return; }

    // Option: call /api/users to get user info
    fetch(`${process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3000/api"}/users`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.user) setUser(data.user);
      })
      .catch(() => setUser(null))
      .finally(() => setReady(true));
  }, []);

  function login(token: string, userData?: User) {
    setToken(token);
    if (userData) setUser(userData);
  }
  function logout() {
    setToken(null);
    setUser(null);
  }

  return { user, ready, login, logout };
}

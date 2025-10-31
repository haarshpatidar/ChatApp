"use client";
import React, { useState } from "react";
import { auth } from "../lib/api";
import { useRouter } from "next/navigation";

export default function AuthForm({ mode = "login", onSuccess }: { mode?: "login" | "register"; onSuccess?: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await auth(mode, { email, password, name: mode === "register" ? name : undefined });
      if (res?.token) {
        localStorage.setItem("token", res.token);
        onSuccess?.();
      } else {
        alert("Auth failed");
      }
    } catch (err: any) {
      alert(err.message || "Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 420 }}>
      {mode === "register" && (
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
      )}
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
      <input placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
      <button disabled={loading}>{loading ? "Working..." : mode === "login" ? "Login" : "Register"}</button>
    </form>
  );
}

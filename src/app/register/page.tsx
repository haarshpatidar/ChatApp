"use client";
import React from "react";
import AuthForm from "../../components/AuthForm";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  return (
    <div className="container">
      <h2>Register</h2>
      <AuthForm mode="register" onSuccess={() => router.push("/rooms")} />
      <p style={{ marginTop: 12 }}>
        Already? <a href="/login">Login</a>
      </p>
    </div>
  );
}

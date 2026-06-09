"use client";
import { useState } from "react";
import { login } from "../../../lib/auth";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await login(username, password);
      console.log("Login response:", res);
      if (res.token) {
        localStorage.setItem("jwt", res.token); 
        alert("Login successful!");
      } else {
        alert("Login failed!");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-xl font-bold mb-4">Login</h1>
      <input
        className="border p-2 w-full mb-2"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <input
        className="border p-2 w-full mb-2"
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button
        className="bg-blue-600 text-white p-2 w-full"
        onClick={handleLogin}
      >
        Login
      </button>
    </div>
  );
}

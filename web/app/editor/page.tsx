"use client";

import { useState } from "react";
import EditorLayout from "@/components/editor/EditorLayout";

export default function EditorPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        setAuthenticated(true);
      } else {
        setError("Wrong password. Try again.");
      }
    } catch {
      setError("Connection error.");
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
          <h1 className="text-xl font-bold text-pink-600 mb-4 text-center">
            Editor Access
          </h1>
          <p className="text-sm text-gray-600 mb-4 text-center">
            Enter the editor password to continue.
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            placeholder="Password"
            className="w-full px-3 py-2 border border-gray-300 rounded mb-3 text-sm"
            autoFocus
          />
          {error && (
            <p className="text-red-500 text-xs mb-3">{error}</p>
          )}
          <button
            onClick={handleLogin}
            className="w-full py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors text-sm"
          >
            Enter
          </button>
        </div>
      </div>
    );
  }

  return <EditorLayout />;
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signup } from "@/lib/auth";

export default function SignupForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    const result = signup(email, password);

    if (!result.success) {
      setError(result.error);
      return;
    }

    router.replace("/dashboard");
  }

  return (
    <form
      onSubmit={handleSubmit}
      data-testid="auth-signup-form"
      className="flex flex-col gap-4"
    >
      <div>
        <label>Email</label>
        <input
          data-testid="auth-signup-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full"
        />
      </div>

      <div>
        <label>Password</label>
        <input
          data-testid="auth-signup-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 w-full"
        />
      </div>

      {error && <p className="text-red-500">{error}</p>}

      <button
        data-testid="auth-signup-submit"
        type="submit"
        className="bg-green-600 font-mono font-bold text-white rounded-lg p-2 cursor-pointer transition-transform duration-300 hover:-translate-y-1"
      >
        Sign Up
      </button>
    </form>
  );
}

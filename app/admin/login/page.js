"use client";
import React, { useId, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import AdminCard from "@/components/admin/AdminCard";
import Button from "@/components/ui/Button";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const usernameId = useId();
  const passwordId = useId();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!agree) {
      setError("You must agree to the terms and conditions.");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const response = await res.json();
      if (response.status === 200) {
        router.push("/admin/dashboard");
      } else {
        setError(response.message || "Sign in failed. Check your details and try again.");
      }
    } catch {
      setError("Something went wrong. Check your connection and try again.");
    }
    setIsSubmitting(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream p-4">
      <AdminCard as="div" className="w-full max-w-md md:p-10">
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <Image src="/Logo.png" width={112} height={46} alt="Kristi" priority />
          <h1 className="heading-5">Admin sign in</h1>
          <p className="caption-4 inline-flex items-center gap-2 text-muted">
            <Lock size={12} aria-hidden="true" />
            Secure access only
          </p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label htmlFor={usernameId} className="field-label">
              Username
            </label>
            <input
              id={usernameId}
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="field"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor={passwordId} className="field-label">
              Password
            </label>
            <div className="relative">
              <input
                id={passwordId}
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="field pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-sm p-2 text-muted transition-colors duration-300 ease-luxe hover:text-ink"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="size-4 shrink-0 cursor-pointer accent-ink"
            />
            <span className="body-6 text-muted">
              I agree to the{" "}
              <a
                href="/terms-of-service"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline transition-colors duration-300 ease-luxe hover:text-gold"
              >
                terms and conditions
              </a>
            </span>
          </label>

          {error && (
            <p role="alert" className="body-6 text-danger">
              {error}
            </p>
          )}

          <Button type="submit" full disabled={isSubmitting}>
            {isSubmitting ? "Signing in" : "Sign in to dashboard"}
          </Button>
        </form>

        <p className="caption-5 mt-8 text-center text-muted">Unauthorized access is strictly prohibited.</p>
      </AdminCard>
    </main>
  );
};

export default LoginPage;

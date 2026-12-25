"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function LoginForm() {
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Only allow redirects back to a page on this site.
  const nextParam = searchParams.get("next");
  const next = nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/allBookings";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        window.location.href = next;
        return;
      }
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Login failed");
      setPassword("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-sm rounded-2xl border border-gold/20 bg-card p-8 shadow-2xl shadow-black/50"
    >
      <div className="mb-6 flex flex-col items-center text-center">
        <Image src="/cleanwheels-logo.svg" alt="" width={56} height={56} priority className="h-14 w-14" />
        <h1 className="mt-4 text-2xl font-bold tracking-tight">Admin Login</h1>
        <p className="mt-1 text-sm text-muted-foreground">Enter the password to view all bookings.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="admin-password">Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gold/70" />
          <Input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            autoFocus
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-9"
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>

      <Button type="submit" className="mt-6 w-full shadow-lg shadow-gold/20" disabled={submitting || !password}>
        {submitting ? "Checking…" : "Login"}
      </Button>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background bg-[radial-gradient(60%_50%_at_50%_0%,rgba(205,174,114,0.12),transparent_70%)] px-4">
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}

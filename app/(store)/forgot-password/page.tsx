"use client";

import * as React from "react";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const [sent, setSent] = React.useState(false);
  return (
    <AuthShell
      title="Reset your password"
      subtitle="We'll send a reset link to your email."
      footer={
        <Link href="/login" className="text-gold hover:underline">
          Back to sign in
        </Link>
      }
    >
      {sent ? (
        <div className="rounded-md border border-border bg-muted p-6 text-sm text-muted-foreground">
          If an account exists for that email, a reset link is on its way.
        </div>
      ) : (
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-luxe text-muted-foreground">Email</label>
            <Input type="email" required placeholder="you@email.com" />
          </div>
          <Button type="submit" variant="gold" size="lg" className="w-full">
            Send Reset Link
          </Button>
        </form>
      )}
    </AuthShell>
  );
}

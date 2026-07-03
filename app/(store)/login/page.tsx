"use client";

import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your Mellow Attire account."
      footer={
        <>
          New here?{" "}
          <Link href="/register" className="text-gold hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = "/account";
        }}
      >
        <Field label="Email">
          <Input type="email" required placeholder="you@email.com" />
        </Field>
        <Field label="Password">
          <Input type="password" required placeholder="••••••••" />
        </Field>
        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-xs text-muted-foreground hover:text-gold">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" variant="gold" size="lg" className="w-full">
          Sign In
        </Button>
        <Button type="button" variant="outline" size="lg" className="w-full" disabled>
          Continue with Google (coming soon)
        </Button>
      </form>
    </AuthShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs uppercase tracking-luxe text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}

"use client";

import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Join Mellow Attire for a considered wardrobe."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="text-gold hover:underline">
            Sign in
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
        <Field label="Full Name">
          <Input required placeholder="John Doe" />
        </Field>
        <Field label="Email">
          <Input type="email" required placeholder="you@email.com" />
        </Field>
        <Field label="Mobile Number">
          <Input required placeholder="9876543210" inputMode="numeric" />
        </Field>
        <Field label="Password">
          <Input type="password" required placeholder="••••••••" />
        </Field>
        <Button type="submit" variant="gold" size="lg" className="w-full">
          Create Account
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          By registering you agree to our{" "}
          <Link href="/terms" className="hover:text-gold">Terms</Link> and{" "}
          <Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link>.
        </p>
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

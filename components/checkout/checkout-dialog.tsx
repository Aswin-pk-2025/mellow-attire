"use client";

import * as React from "react";
import { X } from "lucide-react";
import type { CartLine, CustomerInfo } from "@/lib/types";
import { buildWhatsAppOrderLink } from "@/lib/whatsapp";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * Collects customer details and hands off to WhatsApp. This is the single
 * checkout seam — a real payment gateway can replace `buildWhatsAppOrderLink`
 * (and the redirect) later without changing any caller.
 */
export function CheckoutDialog({
  open,
  onClose,
  lines,
  onComplete,
}: {
  open: boolean;
  onClose: () => void;
  lines: CartLine[];
  onComplete?: () => void;
}) {
  const [info, setInfo] = React.useState<CustomerInfo>({
    name: "",
    phone: "",
    email: "",
    address: "",
  });
  const [errors, setErrors] = React.useState<Partial<CustomerInfo>>({});

  if (!open) return null;

  const total = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const set = (k: keyof CustomerInfo) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setInfo((prev) => ({ ...prev, [k]: e.target.value }));

  const validate = () => {
    const err: Partial<CustomerInfo> = {};
    if (info.name.trim().length < 2) err.name = "Please enter your name";
    if (!/^\d{10}$/.test(info.phone.replace(/\D/g, "").slice(-10)))
      err.phone = "Enter a valid 10-digit mobile number";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(info.email)) err.email = "Enter a valid email";
    if (info.address.trim().length < 6) err.address = "Please enter a shipping address";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const url = buildWhatsAppOrderLink(lines, info);
    window.open(url, "_blank", "noopener,noreferrer");
    onComplete?.();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-lg bg-background p-6 shadow-lift md:rounded-lg md:p-8">
        <div className="mb-5 flex items-start justify-between">
          <div>
            <p className="eyebrow">Complete your order</p>
            <h2 className="mt-1 font-serif text-2xl">Order via WhatsApp</h2>
          </div>
          <button aria-label="Close" onClick={onClose} className="hover:text-gold">
            <X size={22} />
          </button>
        </div>

        {/* Order summary */}
        <div className="mb-6 space-y-2 rounded-md border border-border bg-muted p-4 text-sm">
          {lines.map((l, i) => (
            <div key={i} className="flex justify-between gap-4">
              <span className="text-muted-foreground">
                {l.name}
                {l.size ? ` · ${l.size}` : ""}
                {l.color ? ` · ${l.color}` : ""} × {l.quantity}
              </span>
              <span>{formatPrice(l.price * l.quantity)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-border pt-2 font-medium">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <Field label="Full Name" error={errors.name}>
            <Input value={info.name} onChange={set("name")} placeholder="John Doe" />
          </Field>
          <Field label="Mobile Number" error={errors.phone}>
            <Input value={info.phone} onChange={set("phone")} placeholder="9876543210" inputMode="numeric" />
          </Field>
          <Field label="Email" error={errors.email}>
            <Input type="email" value={info.email} onChange={set("email")} placeholder="you@email.com" />
          </Field>
          <Field label="Shipping Address" error={errors.address}>
            <Input value={info.address} onChange={set("address")} placeholder="Kochi, Kerala" />
          </Field>

          <Button type="submit" variant="goldGradient" size="lg" className="w-full">
            Send Order on WhatsApp
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            You'll be redirected to WhatsApp with your order details pre-filled.
            No payment is taken online.
          </p>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs uppercase tracking-luxe text-muted-foreground">{label}</label>
      {children}
      {error && <p className="text-xs text-[#8C3B32]">{error}</p>}
    </div>
  );
}

"use client";

import * as React from "react";
import { Mail, MapPin, MessageCircle, Phone, Instagram, Facebook, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ContactPage() {
  const [sent, setSent] = React.useState(false);
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919876543210";

  return (
    <div className="container-luxe py-14 md:py-20">
      <div className="mb-12 max-w-2xl">
        <p className="eyebrow">We'd love to hear from you</p>
        <h1 className="mt-3 font-serif text-4xl font-light md:text-5xl">Contact Us</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Questions about sizing, an order, or a piece you have your eye on? Our
          concierge is here — reach us however suits you best.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        {/* Form */}
        <div>
          {sent ? (
            <div className="rounded-md border border-border bg-muted p-8 text-center">
              <p className="font-serif text-2xl text-gold">Thank you.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Your message has reached the atelier. We'll respond within one business day.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name">
                  <Input required placeholder="Your name" />
                </Field>
                <Field label="Email">
                  <Input required type="email" placeholder="you@email.com" />
                </Field>
                <Field label="Phone">
                  <Input placeholder="9876543210" inputMode="numeric" />
                </Field>
                <Field label="Subject">
                  <Input placeholder="How can we help?" />
                </Field>
              </div>
              <Field label="Message">
                <textarea
                  required
                  rows={5}
                  placeholder="Write your message…"
                  className="flex w-full rounded-md border border-input bg-transparent px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </Field>
              <Button type="submit" variant="gold" size="lg" className="w-full sm:w-auto">
                Send Message
              </Button>
            </form>
          )}
        </div>

        {/* Details + map */}
        <div className="space-y-8">
          <div className="space-y-5">
            <Detail icon={MapPin} label="Visit the atelier">
              Mellow Attire, MG Road, Kochi, Kerala 682016, India
            </Detail>
            <Detail icon={Phone} label="Call us">+91 98765 43210</Detail>
            <Detail icon={Mail} label="Email">care@mellowattire.com</Detail>
          </div>

          <a
            href={`https://wa.me/${number}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-forest px-6 py-3 text-sm text-white transition-transform hover:scale-[1.02]"
          >
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>

          <div className="flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-gold hover:text-gold"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          <div className="overflow-hidden rounded-md border border-border">
            <iframe
              title="Mellow Attire location"
              src="https://www.google.com/maps?q=Kochi,Kerala&output=embed"
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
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

function Detail({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
        <Icon size={18} strokeWidth={1.5} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-luxe text-muted-foreground">{label}</p>
        <p className="mt-1 text-sm">{children}</p>
      </div>
    </div>
  );
}

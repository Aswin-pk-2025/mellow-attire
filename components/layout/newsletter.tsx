"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);

  return (
    <section className="border-y border-border bg-muted">
      <div className="container-luxe grid gap-8 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div className="space-y-3">
          <p className="eyebrow">The Mellow Letter</p>
          <h2 className="text-3xl font-light md:text-4xl">
            Considered style, quietly delivered.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Early access to new arrivals, atelier notes, and thoughtfully edited
            collections. No noise — just the pieces worth knowing about.
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email) setDone(true);
          }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          {done ? (
            <p className="font-serif text-lg text-gold">
              Welcome to Mellow Attire. Check your inbox.
            </p>
          ) : (
            <>
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="sm:flex-1"
              />
              <Button type="submit" variant="gold" size="lg">
                Subscribe
              </Button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

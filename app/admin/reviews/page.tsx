"use client";

import * as React from "react";
import { Check, X, Trash2 } from "lucide-react";
import { REVIEWS, PRODUCTS } from "@/lib/data";
import { Rating } from "@/components/ui/rating";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Card } from "@/components/admin/ui";
import { StatusPill } from "@/components/admin/ui";

type Row = (typeof REVIEWS)[number] & { state: "approved" | "pending" | "rejected" };

export default function AdminReviewsPage() {
  const [rows, setRows] = React.useState<Row[]>(
    REVIEWS.map((r) => ({ ...r, state: r.approved ? "approved" : "pending" })),
  );

  const productName = (id: string) => PRODUCTS.find((p) => p.id === id)?.name ?? id;
  const setState = (id: string, state: Row["state"]) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, state } : r)));
  const remove = (id: string) => setRows((prev) => prev.filter((r) => r.id !== id));

  return (
    <div>
      <AdminPageHeader title="Reviews" subtitle="Approve, reject, or remove customer reviews" />
      <div className="space-y-4">
        {rows.map((r) => (
          <Card key={r.id}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Rating value={r.rating} />
                  <StatusPill status={r.state === "approved" ? "Approved" : r.state === "pending" ? "Pending_review" : "Cancelled"} />
                </div>
                <h3 className="font-serif text-lg">{r.title}</h3>
                <p className="max-w-xl text-sm text-muted-foreground">{r.body}</p>
                <p className="text-xs uppercase tracking-luxe text-muted-foreground">
                  {r.author} · {productName(r.productId)} · {r.createdAt}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setState(r.id, "approved")}
                  className="inline-flex items-center gap-1 rounded-md bg-forest px-3 py-2 text-xs text-white hover:opacity-90"
                >
                  <Check size={14} /> Approve
                </button>
                <button
                  onClick={() => setState(r.id, "rejected")}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-2 text-xs hover:border-gold"
                >
                  <X size={14} /> Reject
                </button>
                <button
                  onClick={() => remove(r.id)}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-2 text-xs text-[#8C3B32] hover:border-[#8C3B32]"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          </Card>
        ))}
        {rows.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">No reviews to moderate.</p>
        )}
      </div>
    </div>
  );
}

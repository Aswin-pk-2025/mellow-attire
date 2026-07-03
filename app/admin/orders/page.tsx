"use client";

import * as React from "react";
import { ADMIN_ORDERS } from "@/lib/data";
import type { AdminOrder, OrderStatus } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Table } from "@/components/admin/ui";

const STATUSES: OrderStatus[] = [
  "Pending", "Contacted", "Confirmed", "Packed", "Shipped", "Delivered", "Cancelled",
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = React.useState<AdminOrder[]>(ADMIN_ORDERS);
  const [filter, setFilter] = React.useState<OrderStatus | "All">("All");

  const shown = filter === "All" ? orders : orders.filter((o) => o.status === filter);

  const setStatus = (id: string, status: OrderStatus) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));

  return (
    <div>
      <AdminPageHeader title="Orders" subtitle="Orders placed via WhatsApp checkout" />

      <div className="mb-4 flex flex-wrap gap-2">
        {(["All", ...STATUSES] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-full border px-4 py-1.5 text-xs transition-colors ${
              filter === s ? "border-gold bg-gold text-white" : "border-border hover:border-gold"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <Table head={["Order", "Customer", "Phone", "Items", "Total", "Date", "Status"]}>
        {shown.map((o) => (
          <tr key={o.id} className="hover:bg-muted/50">
            <td className="px-5 py-3 font-medium">{o.id}</td>
            <td className="px-5 py-3">{o.customer}</td>
            <td className="px-5 py-3 text-muted-foreground">{o.phone}</td>
            <td className="px-5 py-3">{o.items}</td>
            <td className="px-5 py-3">{formatPrice(o.total)}</td>
            <td className="px-5 py-3 text-muted-foreground">{o.createdAt}</td>
            <td className="px-5 py-3">
              <select
                value={o.status}
                onChange={(e) => setStatus(o.id, e.target.value as OrderStatus)}
                className="rounded-md border border-input bg-transparent px-2 py-1.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}

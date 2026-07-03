import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  sub,
  icon: Icon,
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-luxe text-muted-foreground">{label}</p>
          <p className="mt-2 font-serif text-3xl">{value}</p>
          {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gold/10 text-gold">
          <Icon size={18} />
        </div>
      </div>
    </div>
  );
}

export function Card({
  title,
  action,
  children,
  className,
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-lg border border-border bg-card", className)}>
      {(title || action) && (
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          {title && <h2 className="font-serif text-lg">{title}</h2>}
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

/** Minimal dependency-free bar chart. */
export function BarChart({ data, unit = "" }: { data: { label: string; value: number }[]; unit?: string }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="flex h-48 items-end gap-3">
      {data.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t-sm bg-gradient-to-t from-gold-deep to-gold transition-all"
              style={{ height: `${(d.value / max) * 100}%` }}
              title={`${d.value}${unit}`}
            />
          </div>
          <span className="text-[10px] text-muted-foreground">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

const STATUS_STYLES: Record<string, string> = {
  Pending: "bg-gold/15 text-gold",
  Contacted: "bg-forest/15 text-forest",
  Confirmed: "bg-forest/15 text-forest",
  Packed: "bg-muted text-muted-foreground",
  Shipped: "bg-forest/15 text-forest",
  Delivered: "bg-forest text-white",
  Cancelled: "bg-[#8C3B32]/15 text-[#8C3B32]",
  active: "bg-forest/15 text-forest",
  draft: "bg-muted text-muted-foreground",
  Approved: "bg-forest text-white",
  Pending_review: "bg-gold/15 text-gold",
};

export function StatusPill({ status }: { status: string }) {
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide", STATUS_STYLES[status] ?? "bg-muted text-muted-foreground")}>
      {status.replace("_", " ")}
    </span>
  );
}

export function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-border">
            {head.map((h) => (
              <th key={h} className="px-5 py-3 text-xs font-medium uppercase tracking-luxe text-muted-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">{children}</tbody>
      </table>
    </div>
  );
}

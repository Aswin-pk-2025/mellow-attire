import Link from "next/link";
import {
  Package, ShoppingCart, Users, FolderTree, Tag, Clock, IndianRupee,
} from "lucide-react";
import { ADMIN_ORDERS, PRODUCTS, CATEGORIES, BRANDS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { StatCard, Card, BarChart, StatusPill, Table } from "@/components/admin/ui";

export default function AdminDashboard() {
  const pending = ADMIN_ORDERS.filter((o) => o.status === "Pending").length;
  const today = ADMIN_ORDERS.filter((o) => o.createdAt === "2026-07-03").length;
  const revenue = ADMIN_ORDERS.filter((o) => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0);

  const salesData = [
    { label: "Feb", value: 42 }, { label: "Mar", value: 58 }, { label: "Apr", value: 51 },
    { label: "May", value: 73 }, { label: "Jun", value: 66 }, { label: "Jul", value: 88 },
  ];
  const ordersData = [
    { label: "Mon", value: 5 }, { label: "Tue", value: 8 }, { label: "Wed", value: 6 },
    { label: "Thu", value: 11 }, { label: "Fri", value: 9 }, { label: "Sat", value: 14 }, { label: "Sun", value: 7 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl">Dashboard</h1>
        <p className="text-sm text-muted-foreground">An overview of Mellow Attire.</p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Orders" value={String(ADMIN_ORDERS.length)} sub="all time" icon={ShoppingCart} />
        <StatCard label="Revenue" value={formatPrice(revenue)} sub="future — payments" icon={IndianRupee} />
        <StatCard label="Products" value={String(PRODUCTS.length)} sub={`${CATEGORIES.length} categories`} icon={Package} />
        <StatCard label="Customers" value="1,284" sub="+12 this week" icon={Users} />
        <StatCard label="Categories" value={String(CATEGORIES.length)} icon={FolderTree} />
        <StatCard label="Brands" value={String(BRANDS.length)} icon={Tag} />
        <StatCard label="Today's Orders" value={String(today)} sub="3 Jul 2026" icon={Clock} />
        <StatCard label="Pending Orders" value={String(pending)} sub="need attention" icon={ShoppingCart} />
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Sales (₹ '000)">
          <BarChart data={salesData} unit="k" />
        </Card>
        <Card title="Orders this week">
          <BarChart data={ordersData} />
        </Card>
      </div>

      {/* Recent orders */}
      <Card
        title="Recent Orders"
        action={
          <Link href="/admin/orders" className="text-xs uppercase tracking-luxe text-gold hover:underline">
            View all
          </Link>
        }
      >
        <Table head={["Order", "Customer", "Items", "Total", "Status", "Date"]}>
          {ADMIN_ORDERS.slice(0, 5).map((o) => (
            <tr key={o.id} className="hover:bg-muted/50">
              <td className="px-5 py-3 font-medium">{o.id}</td>
              <td className="px-5 py-3">{o.customer}</td>
              <td className="px-5 py-3">{o.items}</td>
              <td className="px-5 py-3">{formatPrice(o.total)}</td>
              <td className="px-5 py-3"><StatusPill status={o.status} /></td>
              <td className="px-5 py-3 text-muted-foreground">{o.createdAt}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}

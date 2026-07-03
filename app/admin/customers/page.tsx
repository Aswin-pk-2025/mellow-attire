import { Eye } from "lucide-react";
import { ADMIN_ORDERS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Table } from "@/components/admin/ui";

const CUSTOMERS = [
  { name: "John Doe", email: "john@email.com", phone: "9876543210", orders: 4, spent: 21990, joined: "2026-02-11" },
  { name: "Ananya R.", email: "ananya@email.com", phone: "9812345670", orders: 2, spent: 16498, joined: "2026-03-02" },
  { name: "Kabir S.", email: "kabir@email.com", phone: "9900112233", orders: 3, spent: 12797, joined: "2026-04-18" },
  { name: "Meera T.", email: "meera@email.com", phone: "9700456123", orders: 1, spent: 5999, joined: "2026-05-09" },
  { name: "Rohan D.", email: "rohan@email.com", phone: "9820098200", orders: 5, spent: 34500, joined: "2026-01-22" },
];

export default function AdminCustomersPage() {
  return (
    <div>
      <AdminPageHeader title="Customers" subtitle={`${CUSTOMERS.length} customers · ${ADMIN_ORDERS.length} orders`} />
      <Table head={["Customer", "Email", "Phone", "Orders", "Total Spent", "Joined", ""]}>
        {CUSTOMERS.map((c) => (
          <tr key={c.email} className="hover:bg-muted/50">
            <td className="px-5 py-3 font-medium">{c.name}</td>
            <td className="px-5 py-3 text-muted-foreground">{c.email}</td>
            <td className="px-5 py-3 text-muted-foreground">{c.phone}</td>
            <td className="px-5 py-3">{c.orders}</td>
            <td className="px-5 py-3">{formatPrice(c.spent)}</td>
            <td className="px-5 py-3 text-muted-foreground">{c.joined}</td>
            <td className="px-5 py-3">
              <div className="flex justify-end text-muted-foreground">
                <button className="hover:text-gold" aria-label="View"><Eye size={16} /></button>
              </div>
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}

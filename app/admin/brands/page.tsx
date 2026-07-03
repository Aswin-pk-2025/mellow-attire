import { Pencil, Trash2 } from "lucide-react";
import { BRANDS, PRODUCTS } from "@/lib/data";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Table } from "@/components/admin/ui";

export default function AdminBrandsPage() {
  return (
    <div>
      <AdminPageHeader title="Brands" subtitle={`${BRANDS.length} brands`} actionLabel="Add Brand" />
      <Table head={["Brand", "Slug", "Products", ""]}>
        {BRANDS.map((b) => (
          <tr key={b.id} className="hover:bg-muted/50">
            <td className="px-5 py-3 font-medium">{b.name}</td>
            <td className="px-5 py-3 text-muted-foreground">{b.slug}</td>
            <td className="px-5 py-3">{PRODUCTS.filter((p) => p.brandSlug === b.slug).length}</td>
            <td className="px-5 py-3">
              <div className="flex justify-end gap-2 text-muted-foreground">
                <button className="hover:text-gold" aria-label="Edit"><Pencil size={15} /></button>
                <button className="hover:text-[#8C3B32]" aria-label="Delete"><Trash2 size={15} /></button>
              </div>
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}

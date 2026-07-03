import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Table } from "@/components/admin/ui";

export default function AdminCategoriesPage() {
  return (
    <div>
      <AdminPageHeader
        title="Categories"
        subtitle="Parent and sub categories"
        actionLabel="Add Category"
      />
      <Table head={["Category", "Slug", "Products", "Parent", ""]}>
        {CATEGORIES.map((c) => (
          <tr key={c.id} className="hover:bg-muted/50">
            <td className="px-5 py-3">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 overflow-hidden rounded-sm bg-muted">
                  {c.image && <Image src={c.image} alt="" fill sizes="40px" className="object-cover" />}
                </div>
                <span className="font-medium">{c.name}</span>
              </div>
            </td>
            <td className="px-5 py-3 text-muted-foreground">{c.slug}</td>
            <td className="px-5 py-3">{PRODUCTS.filter((p) => p.categorySlug === c.slug).length}</td>
            <td className="px-5 py-3 text-muted-foreground">{c.parentId ?? "—"}</td>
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

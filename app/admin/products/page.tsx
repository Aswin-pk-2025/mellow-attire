import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { formatPrice, discountPercent } from "@/lib/utils";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Table, StatusPill } from "@/components/admin/ui";
import { Badge } from "@/components/ui/badge";

export default function AdminProductsPage() {
  return (
    <div>
      <AdminPageHeader
        title="Products"
        subtitle={`${PRODUCTS.length} products`}
        actionLabel="Add Product"
      />
      <Table head={["Product", "SKU", "Category", "Price", "Stock", "Status", "Flags", ""]}>
        {PRODUCTS.map((p) => (
          <tr key={p.id} className="hover:bg-muted/50">
            <td className="px-5 py-3">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-9 overflow-hidden rounded-sm bg-muted">
                  <Image src={p.images[0]} alt="" fill sizes="36px" className="object-cover" />
                </div>
                <span className="font-medium">{p.name}</span>
              </div>
            </td>
            <td className="px-5 py-3 text-muted-foreground">{p.sku}</td>
            <td className="px-5 py-3 capitalize">{p.categorySlug}</td>
            <td className="px-5 py-3">
              <div className="flex items-center gap-2">
                {formatPrice(p.discountPrice ?? p.price)}
                {discountPercent(p.price, p.discountPrice) > 0 && (
                  <Badge variant="gold">-{discountPercent(p.price, p.discountPrice)}%</Badge>
                )}
              </div>
            </td>
            <td className="px-5 py-3">{p.stock}</td>
            <td className="px-5 py-3"><StatusPill status={p.status} /></td>
            <td className="px-5 py-3">
              <div className="flex gap-1">
                {p.featured && <Badge variant="muted">Featured</Badge>}
                {p.trending && <Badge variant="muted">Trending</Badge>}
              </div>
            </td>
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

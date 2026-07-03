import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";
import { BANNERS } from "@/lib/data";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Card } from "@/components/admin/ui";

export default function AdminBannersPage() {
  return (
    <div>
      <AdminPageHeader title="Banners" subtitle="Homepage hero & promotional banners" actionLabel="Add Banner" />
      <div className="grid gap-4 md:grid-cols-2">
        {BANNERS.map((b) => (
          <Card key={b.id} className="overflow-hidden">
            <div className="relative -m-5 mb-3 aspect-[16/7]">
              <Image src={b.image} alt={b.title} fill className="object-cover" />
            </div>
            <div className="pt-3">
              <h3 className="font-serif text-lg">{b.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{b.subtitle}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">CTA → {b.href}</span>
                <div className="flex gap-2 text-muted-foreground">
                  <button className="hover:text-gold" aria-label="Edit"><Pencil size={15} /></button>
                  <button className="hover:text-[#8C3B32]" aria-label="Delete"><Trash2 size={15} /></button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

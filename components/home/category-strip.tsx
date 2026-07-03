import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/types";
import { Reveal } from "@/components/ui/reveal";

export function CategoryStrip({ categories }: { categories: Category[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      {categories.map((c, i) => (
        <Reveal key={c.id} delay={(i % 6) * 0.04}>
          <Link
            href={`/products?category=${c.slug}`}
            className="group relative block aspect-[3/4] overflow-hidden rounded-md bg-muted"
          >
            <Image
              src={c.image ?? ""}
              alt={c.name}
              fill
              sizes="(max-width:768px) 50vw, 16vw"
              className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <span className="absolute inset-x-0 bottom-4 text-center font-serif text-lg text-ivory">
              {c.name}
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

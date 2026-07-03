import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

export function FeaturedCollection() {
  return (
    <section className="container-luxe py-20 md:py-28">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
            <Image
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80"
              alt="Featured collection"
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="space-y-5 md:pl-8">
            <p className="eyebrow">Featured Collection</p>
            <h2 className="font-serif text-4xl font-light leading-tight md:text-5xl">
              The Linen Edit
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Breathable, garment-dyed, and cut for an easy drape — our linen
              pieces are the quiet heroes of a warm-weather wardrobe. Considered
              tailoring in fabrics that only get better with time.
            </p>
            <Button asChild variant="outline" size="lg">
              <Link href="/products?category=shirts">Discover the Edit</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

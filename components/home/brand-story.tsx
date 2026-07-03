import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

export function BrandStory() {
  return (
    <section className="bg-ink text-ivory">
      <div className="container-luxe grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
        <Reveal>
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-luxe text-gold">Our Story</p>
            <h2 className="font-serif text-4xl font-light leading-tight md:text-5xl">
              Made to be worn beyond trends
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-ivory/70">
              Mellow Attire began with a simple conviction: that true luxury is
              quiet. It is felt in the weight of a fabric, the fall of a hem, and
              the years a garment stays in your life. We design slowly, make
              responsibly, and let the pieces speak softly.
            </p>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-ivory/40 text-ivory hover:border-gold hover:text-gold"
            >
              <Link href="/about">Read Our Story</Link>
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-md">
            <Image
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80"
              alt="The Mellow Attire atelier"
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Instagram } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const SHOTS = [
  "1441984904996-e0b6ba687e04",
  "1485462537746-965f33f7f6a7",
  "1487222477894-8943e31ef7b2",
  "1434389677669-e08b4cac3105",
  "1445205170230-053b83016050",
  "1509631179647-0177331693ae",
];

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=500&q=80`;

export function InstagramGallery() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-luxe mb-10 text-center">
        <p className="eyebrow">@mellowattire</p>
        <h2 className="mt-2 font-serif text-4xl font-light md:text-5xl">
          Styled by our community
        </h2>
      </div>
      <div className="grid grid-cols-3 gap-2 md:grid-cols-6">
        {SHOTS.map((id, i) => (
          <Reveal key={id} delay={(i % 6) * 0.04}>
            <a
              href="#"
              className="group relative block aspect-square overflow-hidden bg-muted"
              aria-label="View on Instagram"
            >
              <Image
                src={img(id)}
                alt=""
                fill
                sizes="(max-width:768px) 33vw, 16vw"
                className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/40 group-hover:opacity-100">
                <Instagram className="text-ivory" size={22} />
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

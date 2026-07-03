"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Banner } from "@/lib/types";
import { Button } from "@/components/ui/button";

export function Hero({ banner }: { banner: Banner }) {
  return (
    <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden">
      <Image
        src={banner.image}
        alt={banner.title}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
      <div className="container-luxe relative flex h-full flex-col items-start justify-end pb-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 text-xs uppercase tracking-luxe text-ivory/80"
        >
          The Autumn Atelier
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl font-serif text-5xl font-light leading-[1.05] text-ivory md:text-7xl"
        >
          {banner.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-lg text-sm leading-relaxed text-ivory/80 md:text-base"
        >
          {banner.subtitle}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Button asChild variant="goldGradient" size="lg">
            <Link href={banner.href}>{banner.cta}</Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="border-ivory/40 bg-transparent text-ivory hover:border-gold hover:text-gold"
            variant="outline"
          >
            <Link href="/about">Our Story</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = React.useState(0);
  const [zoom, setZoom] = React.useState(false);
  const [origin, setOrigin] = React.useState("50% 50%");

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {/* Thumbnails */}
      <div className="flex gap-3 md:flex-col">
        {images.map((src, i) => (
          <button
            key={i}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            className={cn(
              "relative h-20 w-16 overflow-hidden rounded-sm border bg-muted transition-colors",
              active === i ? "border-gold" : "border-transparent hover:border-border",
            )}
          >
            <Image src={src} alt={`${name} view ${i + 1}`} fill sizes="64px" className="object-cover" />
          </button>
        ))}
      </div>

      {/* Main image with hover zoom */}
      <div
        className="relative aspect-[3/4] flex-1 cursor-zoom-in overflow-hidden rounded-md bg-muted"
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={onMove}
      >
        <Image
          src={images[active]}
          alt={name}
          fill
          priority
          sizes="(max-width:768px) 100vw, 45vw"
          className={cn(
            "object-cover transition-transform duration-300 ease-out",
            zoom && "scale-[1.8]",
          )}
          style={{ transformOrigin: origin }}
        />
      </div>
    </div>
  );
}

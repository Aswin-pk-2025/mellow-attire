import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Official Mellow Attire mark — the gold "MA" monogram over the serif wordmark
 * and "Wear Beyond Trends" tagline. Served from /public/logo.
 */
const LOGO_SRC = "/logo/mellow_og_logo_transaprent.png";
const LOGO_WIDTH = 1341;
const LOGO_HEIGHT = 965;

export function Logo({
  className,
  showTagline = false,
  compact = false,
}: {
  className?: string;
  /** Kept for API compatibility — the official mark already includes the tagline. */
  showTagline?: boolean;
  compact?: boolean;
}) {
  const height = compact ? 40 : showTagline ? 88 : 64;
  const width = Math.round((height * LOGO_WIDTH) / LOGO_HEIGHT);

  return (
    <Link
      href="/"
      aria-label="Mellow Attire — home"
      className={cn("group inline-flex items-center leading-none", className)}
    >
      <Image
        src={LOGO_SRC}
        alt="Mellow Attire — Wear Beyond Trends"
        width={width}
        height={height}
        priority
        className="h-auto w-auto object-contain"
        style={{ height, width }}
      />
    </Link>
  );
}

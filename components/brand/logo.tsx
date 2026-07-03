import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Text-based recreation of the Mellow Attire mark — a gold "MA" monogram over
 * a serif wordmark. Swap the monogram for the official transparent PNG/SVG
 * (mellow_og_logo_transaprent.png) when assets are added to /public.
 */
export function Logo({
  className,
  showTagline = false,
  compact = false,
}: {
  className?: string;
  showTagline?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Mellow Attire — home"
      className={cn("group inline-flex flex-col items-center leading-none", className)}
    >
      <span
        className="font-serif text-gold"
        style={{
          fontSize: compact ? "1.6rem" : "2rem",
          letterSpacing: "-0.15em",
        }}
        aria-hidden
      >
        M<span className="-ml-1">A</span>
      </span>
      <span
        className={cn(
          "font-serif uppercase text-foreground",
          compact ? "text-[0.6rem] tracking-[0.3em]" : "text-xs tracking-[0.35em]",
        )}
      >
        Mellow&nbsp;Attire
      </span>
      {showTagline && (
        <span className="mt-1 text-[0.55rem] uppercase tracking-[0.35em] text-muted-foreground">
          Wear Beyond Trends
        </span>
      )}
    </Link>
  );
}

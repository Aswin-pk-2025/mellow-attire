import * as React from "react";
import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  default: "bg-primary text-primary-foreground",
  gold: "bg-gold text-white",
  outline: "border border-foreground/20 text-foreground",
  muted: "bg-muted text-muted-foreground",
  forest: "bg-forest text-white",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: keyof typeof styles }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-2.5 py-1 text-[10px] font-medium uppercase tracking-luxe",
        styles[variant],
        className,
      )}
      {...props}
    />
  );
}

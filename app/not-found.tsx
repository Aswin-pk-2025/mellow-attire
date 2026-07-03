import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-luxe flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="font-serif text-8xl font-light text-gold">404</p>
      <h1 className="mt-4 font-serif text-3xl font-light">This page wandered off</h1>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        The piece you're looking for may have moved or sold out. Let's get you
        back to the collection.
      </p>
      <div className="mt-8 flex gap-3">
        <Button asChild variant="gold" size="lg">
          <Link href="/">Back Home</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/products">Shop the Collection</Link>
        </Button>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: "Admin — Mellow Attire",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-muted/40">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
          <p className="text-sm text-muted-foreground">
            {/* Protected route — wire to JWT auth when the backend is connected */}
            Welcome back, <span className="text-foreground">Admin</span>
          </p>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="h-9 w-9 rounded-full bg-gold/20 text-center font-serif leading-9 text-gold">
              A
            </div>
          </div>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  LayoutDashboard,
  ShoppingBag,
  Tags,
  ClipboardList,
  Users,
  Package,
  Store,
  LogOut,
  Menu,
  ChevronLeft,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { label: "Tableau de bord", href: "/admin", icon: LayoutDashboard },
  { label: "Point de vente", href: "/admin/pos", icon: Store },
  { label: "Produits", href: "/admin/products", icon: ShoppingBag },
  { label: "Catégories", href: "/admin/categories", icon: Tags },
  { label: "Commandes", href: "/admin/orders", icon: ClipboardList },
  { label: "Clients", href: "/admin/customers", icon: Users },
  { label: "Inventaire", href: "/admin/inventory", icon: Package },
];

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <div className="flex h-full flex-col bg-white/70 backdrop-blur-xl dark:bg-zinc-950/75">
      <div className="flex h-16 items-center gap-2 border-b border-amber-400/15 px-4">
        <Link href="/" className="shrink-0 flex items-center gap-2">
          <Image
            src="/logo.jpeg"
            alt="NEW OPTION TECH"
            width={44}
            height={44}
            className="h-10 w-10 rounded-full border border-amber-400/30"
            priority
          />
          <span className="font-display text-sm font-semibold text-amber-gradient">
            NEW OPTION TECH
          </span>
        </Link>
        <span className="rounded-full bg-amber-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-amber-500 dark:text-amber-400">
          Admin
        </span>
      </div>
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="flex flex-col gap-1">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/admin" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all",
                  isActive
                    ? "bg-amber-600 text-white shadow-sm shadow-amber-600/20"
                    : "text-zinc-600 hover:bg-amber-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-amber-950/20 dark:hover:text-amber-500",
                )}
              >
                <link.icon
                  className={cn(
                    "h-4 w-4",
                    isActive
                      ? "text-white"
                      : "text-amber-500 dark:text-amber-400",
                  )}
                />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>
      <Separator />
      <div className="p-4">
        <div className="mb-3 text-sm">
          <p className="font-medium">{session?.user?.name}</p>
          <p className="text-xs text-zinc-500">
            {session?.user?.email || session?.user?.phone}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1" asChild>
            <Link href="/">
              <ChevronLeft className="mr-1 h-3 w-3" />
              Boutique
            </Link>
          </Button>
          <ThemeToggle />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#faf9f6] dark:bg-zinc-950">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-white/80 bg-white/65 backdrop-blur-2xl dark:border-zinc-800 dark:bg-zinc-950/70 lg:block">
        <SidebarNav />
      </aside>

      {/* Mobile sidebar */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 rounded-r-3xl border-r border-amber-100 bg-white/95 p-0 backdrop-blur-2xl dark:border-zinc-800 dark:bg-zinc-950/95">
          <SheetTitle className="sr-only">Menu admin</SheetTitle>
          <SidebarNav onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/80 bg-white/85 px-4 shadow-sm backdrop-blur-2xl dark:border-zinc-800 dark:bg-zinc-950/85 lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
          </Sheet>
          <span className="text-lg font-bold font-display text-amber-gradient">
            NEW OPTION TECH
          </span>
        </header>
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

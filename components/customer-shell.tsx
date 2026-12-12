"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ShoppingBag, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { PublicHeader } from "@/components/public-header";

const links = [
  { label: "Tableau de bord", href: "/customer", icon: LayoutDashboard },
  { label: "Mes commandes", href: "/customer/orders", icon: ShoppingBag },
  { label: "Mon profil", href: "/customer/profile", icon: User },
];

export function CustomerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#faf8fa] dark:bg-zinc-950">
      <PublicHeader />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 rounded-3xl border border-white/80 bg-white/75 px-5 py-4 shadow-sm backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/65">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">Mon espace NEW OPTION TECH</p>
          <h1 className="mt-1 text-xl font-bold tracking-tight">{links.find((link) => link.href === pathname)?.label ?? "Mon compte"}</h1>
        </div>
        <div className="flex flex-col gap-5 lg:flex-row">
          <nav className="flex gap-1 overflow-x-auto rounded-2xl border border-white/80 bg-white/75 p-1.5 shadow-sm backdrop-blur-xl lg:w-52 lg:shrink-0 lg:flex-col lg:self-start dark:border-zinc-800 dark:bg-zinc-900/75">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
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
          <div className="flex-1">{children}</div>
        </div>
      </div>
    </div>
  );
}

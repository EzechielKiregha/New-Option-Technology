"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import {
  ShoppingBag,
  User,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCartStore } from "@/stores/cart-store";
import { ThemeToggle } from "@/components/theme-toggle";

const navLinks = [{ label: "Boutique", href: "/shop" }];

export function PublicHeader() {
  const { data: session } = useSession();
  const items = useCartStore((s) => s.items);
  const [open, setOpen] = useState(false);
  const cartCount = items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-5">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-2xl border border-white/80 bg-white/90 px-4 shadow-sm shadow-zinc-900/[0.04] backdrop-blur-2xl sm:px-6 dark:border-zinc-800/80 dark:bg-zinc-900/90">
        {/* Logo */}
        <Link href="/" className="shrink-0 flex items-center gap-2">
          <Image
            src="/logo.jpeg"
            alt="NEW OPTION TECH"
            width={48}
            height={48}
            className="h-11 w-11 rounded-full border border-amber-400/30"
            priority
          />
          <span className="hidden sm:block font-display text-lg font-semibold text-amber-gradient">
            NEW OPTION TECH
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 rounded-full bg-zinc-100/80 p-1 md:flex dark:bg-zinc-800/80">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition hover:bg-white hover:text-amber-600 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-amber-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="icon" asChild className="relative">
            <Link href="/cart">
              <ShoppingBag className="h-5 w-5 text-amber-500 dark:text-amber-400" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-white shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>
          </Button>

          {session ? (
            <div className="hidden items-center gap-2 md:flex">
              {session.user.role === "ADMIN" && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="dark:hover:text-amber-500"
                  asChild
                >
                  <Link href="/admin">
                    <LayoutDashboard className="mr-1 h-4 w-4 text-amber-500" />
                    Admin
                  </Link>
                </Button>
              )}
              {session.user.role === "CUSTOMER" && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="dark:hover:text-amber-500"
                  asChild
                >
                  <Link href="/customer" className="dark:hover:text-amber-500">
                    <User className="mr-1 h-4 w-4 text-amber-500 dark:hover:text-amber-500" />
                    {session.user.name?.split(" ")[0]}
                  </Link>
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="flex text-amber-500 dark:hover:text-amber-500"
              >
                <LogOut className="h-4 w-4 dark:hover:text-amber-500" />
              </Button>
            </div>
          ) : (
            <Button size="sm" asChild className="hidden md:inline-flex">
              <Link href="/login">Se connecter</Link>
            </Button>
          )}

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                {open ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(88vw,22rem)] rounded-l-3xl border-l border-amber-100 bg-white/95 p-6 backdrop-blur-2xl dark:border-zinc-800 dark:bg-zinc-950/95">
              <SheetTitle className="text-lg font-bold text-amber-gradient">
                NEW OPTION TECH
              </SheetTitle>
              <nav className="mt-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
                {session ? (
                  <>
                    {session.user.role === "ADMIN" && (
                      <Link
                        href="/admin"
                        onClick={() => setOpen(false)}
                        className="text-sm font-medium"
                      >
                        Admin
                      </Link>
                    )}
                    <Link
                      href="/customer"
                      onClick={() => setOpen(false)}
                      className="text-sm font-medium"
                    >
                      Mon compte
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        signOut({ callbackUrl: "/" });
                        setOpen(false);
                      }}
                      className="flex text-amber-500 dark:hover:text-amber-500"
                    >
                      <LogOut className="mr-2 h-4 w-4 dark:hover:text-amber-500" />
                      Se déconnecter
                    </Button>
                  </>
                ) : (
                  <Button size="sm" asChild>
                    <Link href="/login" onClick={() => setOpen(false)}>
                      Se connecter
                    </Link>
                  </Button>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

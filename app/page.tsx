"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";

export default function Home() {
  const { data, isLoading } = useProducts({ pageSize: 8 });
  const { data: categories = [] } = useCategories();
  const products = data?.data ?? [];
  const featured = products[0];

  return (
    <main className="min-h-screen bg-[#faf9f6] text-zinc-950 dark:bg-zinc-950 dark:text-white">
      <div className="bg-zinc-950 px-3 py-2 text-center text-[11px] font-semibold uppercase tracking-widest text-amber-300 sm:text-xs">
        TCB Building · Nyarugenge, Kigali <span className="mx-2 text-amber-700">|</span>
        Call or WhatsApp +250 788 790 756
      </div>
      <PublicHeader />

      <section className="px-3 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-zinc-950 text-white shadow-2xl shadow-amber-950/10 lg:min-h-[440px] lg:grid-cols-[1.05fr_.95fr]">
          <div className="flex flex-col justify-center p-7 sm:p-12">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-amber-300">
              <Smartphone className="size-4" /> Your one-stop phone shop
            </p>
            <h1 className="mt-5 max-w-xl text-4xl font-black leading-[1.05] sm:text-6xl">
              A better phone is a <span className="text-amber-400">good option.</span>
            </h1>
            <p className="mt-4 max-w-lg text-zinc-300">
              Shop smartphones and accessories at great prices. Nationwide delivery or collect from our store in central Kigali.
            </p>
            <form action="/shop" className="mt-7 flex max-w-xl overflow-hidden rounded-full border border-white/15 bg-white p-1.5">
              <input
                name="search"
                aria-label="Search phones and accessories"
                placeholder="Search phones and accessories…"
                className="min-w-0 flex-1 bg-transparent px-4 text-sm text-zinc-900 outline-none placeholder:text-zinc-500"
              />
              <Button type="submit" className="rounded-full px-5">Search</Button>
            </form>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10">
                <a href="https://wa.me/250788790756" target="_blank" rel="noreferrer">
                  <MessageCircle className="size-4" /> Ask on WhatsApp
                </a>
              </Button>
              <span className="flex items-center gap-2 text-sm text-zinc-300">
                <MapPin className="size-4 text-amber-400" /> TCB Building, Nyarugenge
              </span>
            </div>
          </div>

          <div className="relative flex min-h-72 items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-400/20 via-zinc-900 to-zinc-950 p-8 sm:min-h-96">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#d4af37 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
            {featured?.images?.[0] ? (
              <div className="relative z-10 h-64 w-64 overflow-hidden rounded-[2rem] border border-amber-300/30 bg-white p-3 shadow-2xl shadow-amber-500/10 sm:h-80 sm:w-80">
                <img src={featured.images[0]} alt={featured.name} className="size-full rounded-[1.4rem] object-contain" />
                <div className="absolute inset-x-3 bottom-3 rounded-b-[1.4rem] bg-zinc-950/90 px-4 py-3">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-amber-300">Featured pick</p>
                  <p className="mt-1 truncate font-semibold">{featured.name}</p>
                </div>
              </div>
            ) : (
              <div className="relative z-10 grid size-56 place-items-center rounded-[2.5rem] border border-amber-300/30 bg-gradient-to-br from-zinc-800 to-black shadow-2xl shadow-amber-500/10 sm:size-72">
                <Smartphone className="size-28 text-amber-300" strokeWidth={1} />
                <span className="absolute bottom-8 text-xs font-bold uppercase tracking-[.2em] text-amber-200">New Option Tech</span>
              </div>
            )}
            <span className="absolute right-5 top-5 rounded-full border border-amber-300/30 bg-black/60 px-4 py-2 text-xs font-semibold text-amber-200">
              3-month warranty
            </span>
          </div>
        </div>
      </section>

      <section className="border-y border-amber-500/15 bg-zinc-950 py-6 text-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-3 sm:px-6">
          {[
            { icon: PackageCheck, title: "Delivery across Rwanda", detail: "Nationwide delivery" },
            { icon: ShieldCheck, title: "3-month warranty", detail: "On devices" },
            { icon: MapPin, title: "Store pickup", detail: "TCB Building, Nyarugenge" },
          ].map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full border border-amber-500/30 bg-amber-400/10">
                <Icon className="size-5 text-amber-300" />
              </span>
              <div><p className="font-semibold">{title}</p><p className="mt-0.5 text-xs text-zinc-400">{detail}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">Hand-picked for you</p><h2 className="mt-1 text-2xl font-bold">Featured products</h2></div>
          <Button asChild variant="outline" size="sm"><Link href="/shop">View all <ArrowRight className="size-4" /></Link></Button>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="aspect-[3/4] rounded-3xl" />)}
          </div>
        ) : products.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed p-12 text-center text-zinc-500">New products coming soon. Contact us to check availability.</p>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">Browse our range</p><h2 className="mt-1 text-2xl font-bold">Shop by category</h2></div>
          <Link href="/shop" className="text-sm font-semibold text-amber-700 dark:text-amber-400">All categories <ArrowRight className="inline size-4" /></Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {categories.map((category, index) => (
            <Link key={category.id} href={'/shop?category=' + category.slug} className="group relative flex min-h-36 items-end overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-white shadow-lg transition hover:border-amber-500/70">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent" />
              {category.image && <Image src={category.image} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover opacity-35 transition group-hover:opacity-50" />}
              <span className="relative z-10 text-lg font-semibold">{category.name}</span>
              <span className="relative z-10 ml-auto grid size-9 place-items-center rounded-full border border-amber-500/50 text-amber-300 transition group-hover:bg-amber-500 group-hover:text-black"><ArrowUpRight className="size-4" /></span>
              <span className="absolute right-3 top-2 text-5xl font-black text-white/[0.04]">0{index + 1}</span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="mt-4 bg-zinc-950 px-4 py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div><p className="font-black">NEW OPTION TECH</p><p className="mt-1 text-sm text-zinc-400">TO WORK WITH US IS A GOOD OPTION</p></div>
          <a href="https://wa.me/250788790756" className="text-amber-300">WhatsApp +250 788 790 756</a>
        </div>
      </footer>
    </main>
  );
}

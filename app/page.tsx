"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, PackageCheck, ShieldCheck, Smartphone } from "lucide-react";
import Image from "next/image";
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
  return <main className="min-h-screen bg-[#faf9f6] dark:bg-zinc-950">
    <div className="bg-zinc-950 px-3 py-2 text-center text-xs font-semibold uppercase tracking-widest text-amber-300">TO WORK WITH US IS A GOOD OPTION</div>
    <PublicHeader />
    <section className="px-3 py-8 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-zinc-950 text-white shadow-2xl lg:grid-cols-2">
      <div className="flex flex-col justify-center p-7 sm:p-12"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-300"><Smartphone className="size-4"/> New Option Technology</p>
        <h1 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">Find your next <span className="text-amber-400">device.</span></h1>
        <p className="mt-5 max-w-lg text-zinc-300">Phones and accessories at great prices, with nationwide delivery and in-store pickup in downtown Kigali.</p>
        <div className="mt-7 flex flex-wrap gap-3"><Button asChild size="lg"><Link href="/shop">Shop products</Link></Button><Button asChild size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10"><a href="https://wa.me/250788790756" target="_blank" rel="noreferrer"><MessageCircle className="size-4"/> WhatsApp</a></Button></div>
        <p className="mt-6 flex items-center gap-2 text-sm text-zinc-300"><MapPin className="size-4 text-amber-400"/> TCB Building, Nyarugenge, Kigali</p>
      </div><div className="relative min-h-72 bg-zinc-900"><img src="/real-hero.jpg" alt="New Option Technology phones and electronics" className="absolute inset-0 size-full object-cover opacity-80"/><div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent"/></div>
    </div></section>
    <section className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8"><div className="mb-5 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">Browse our range</p><h2 className="mt-1 text-2xl font-bold">Shop by category</h2></div><Link href="/shop" className="text-sm font-semibold text-amber-700 dark:text-amber-400">View all</Link></div><div className="grid grid-cols-1 gap-3 sm:grid-cols-3">{categories.map((c,i)=><Link key={c.id} href={'/shop?category='+c.slug} className="group relative flex min-h-36 items-end overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-white shadow-lg transition hover:border-amber-500/70"><div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent"/>{c.image&&<Image src={c.image} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover opacity-35 transition group-hover:opacity-50"/>}<span className="relative z-10 text-lg font-semibold">{c.name}</span><span className="relative z-10 ml-auto grid size-9 place-items-center rounded-full border border-amber-500/50 text-amber-300 transition group-hover:bg-amber-500 group-hover:text-black"><ArrowUpRight className="size-4"/></span><span className="absolute right-3 top-2 text-5xl font-black text-white/[0.04]">0{i+1}</span></Link>)}</div></section>
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"><div className="mb-5 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">Latest stock</p><h2 className="mt-1 text-2xl font-bold">Featured products</h2></div><Button asChild variant="outline"><Link href="/shop">Shop all</Link></Button></div>{isLoading?<div className="grid grid-cols-2 gap-4 md:grid-cols-4">{Array.from({length:8},(_,i)=><Skeleton key={i} className="aspect-[3/4] rounded-3xl"/>)}</div>:products.length?<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<p className="rounded-2xl border border-dashed p-12 text-center text-zinc-500">New products coming soon. Contact us to check availability.</p>}</section>
    <section className="border-y bg-white/70 py-8 dark:bg-zinc-900/50"><div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-3 sm:px-6">{[{i:PackageCheck,t:"Delivery across Rwanda"},{i:ShieldCheck,t:"3-month device warranty"},{i:MapPin,t:"Pickup in central Kigali"}].map(x=><p key={x.t} className="flex items-center gap-3"><x.i className="size-5 text-amber-600"/>{x.t}</p>)}</div></section>
    <footer className="bg-zinc-950 px-4 py-8 text-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4"><div><p className="font-black">NEW OPTION TECH</p><p className="mt-1 text-sm text-zinc-400">TO WORK WITH US IS A GOOD OPTION</p></div><a href="https://wa.me/250788790756" className="text-amber-300">WhatsApp +250 788 790 756</a></div></footer>
  </main>;
}

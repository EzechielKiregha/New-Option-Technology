import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { PublicHeader } from "@/components/public-header";
import { money } from "@/lib/numbers";
import { Badge } from "@/components/ui/badge";
import { AddToCartButton } from "./add-to-cart-button";
import { ProductImageCarousel } from "@/components/product-image-carousel";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug }, select: { name: true, description: true, images: true, slug: true } });
  if (!product) return { title: "Product not found | NEW OPTION TECH" };
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? (host ? protocol + "://" + host : "http://localhost:3000");
  const productUrl = new URL("/shop/" + product.slug, origin).toString();
  const image = product.images[0] ? new URL(product.images[0], origin).toString() : undefined;
  const description = product.description.slice(0, 300);
  return {
    title: product.name + " | NEW OPTION TECH",
    description,
    alternates: { canonical: productUrl },
    openGraph: { type: "website", siteName: "NEW OPTION TECH", title: product.name, description, url: productUrl, images: image ? [{ url: image, alt: product.name }] : [] },
    twitter: { card: image ? "summary_large_image" : "summary", title: product.name, description, images: image ? [image] : [] },
    other: image ? { "product:product_image": image } : undefined,
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!product) notFound();

  const price = Number(product.price);
  const outOfStock = product.stock <= 0;
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? (host ? protocol + "://" + host : "http://localhost:3000");
  const productUrl = new URL("/shop/" + product.slug, origin).toString();
  const cleanDescription =
    product.description?.replace(/\s+/g, " ").trim() || "";
  const shortDescription =
    cleanDescription.length > 110
      ? `${cleanDescription.slice(0, 110).trim()}...`
      : cleanDescription;

  const shareMessage = [
    `*${product.name}* — ${money(price)}`,
    shortDescription,
    productUrl,
  ]
    .filter(Boolean)
    .join("\n");

  const shareHref =
    "https://wa.me/?text=" +
    encodeURIComponent(shareMessage);
  
  return (
    <main>
      <PublicHeader />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <ProductImageCarousel images={product.images} alt={product.name} className="aspect-square rounded-3xl border border-amber-400/15 shadow-amber" sizes="(max-width: 1024px) 100vw, 50vw" />

        {/* Details */}
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-500 dark:text-amber-400">
            {product.category.name}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-5 text-3xl font-bold text-amber-600 dark:text-amber-400">{money(price)}</p>
          <p className="mt-5 max-w-xl leading-7 text-zinc-600 dark:text-zinc-400">
            {product.description}
          </p>

          {/* Stock */}
          <div className="mt-6 rounded-2xl border bg-white p-5 shadow-sm dark:bg-zinc-900">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Available stock</p>
                <p className="mt-1 text-sm text-zinc-500">{product.stock} {product.stock !== 1 ? "units" : "unit"} in stock</p>
              </div>
              {outOfStock ? (
                <Badge variant="destructive">Out of stock</Badge>
              ) : product.stock <= 5 ? (
                <Badge variant="warning">Low stock</Badge>
              ) : (
                <Badge variant="success">In stock</Badge>
              )}
            </div>
          </div>

          {/* Actions */}
          <AddToCartButton
            product={{
              id: product.id,
              name: product.name,
              slug: product.slug,
              price,
              image: product.images[0],
              stock: product.stock,
            }}
          />
          <Button asChild variant="outline" size="lg" className="mt-3 w-fit">
            <a href={shareHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 size-4" />Share on WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
}

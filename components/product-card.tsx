"use client";

import Link from "next/link";
import { Share2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { money } from "@/lib/numbers";
import { useCartStore } from "@/stores/cart-store";
import { toast } from "@/hooks/use-toast";
import type { Product } from "@/lib/types";
import { ProductImageCarousel } from "@/components/product-image-carousel";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const outOfStock = product.stock <= 0;

  const handleShare = (event: React.MouseEvent) => {
    event.preventDefault();
    const url = window.location.origin + "/shop/" + product.slug;
    const message = product.name + " — " + money(product.price) + "\n" + product.description + "\n" + url;
    window.open("https://wa.me/?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  };

  const handleAddToCart = () => {
    if (outOfStock) return;
    addItem({
      productId: product.id,
      name: product.name,
      price: Number(product.price),
      image: product.images[0],
    });
    toast({ title: "Ajouté au panier", description: product.name, variant: "default" });
  };

  return (
    <Card className="group overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-300/70 hover:shadow-lg hover:shadow-amber-950/[0.06]">
      <div className="relative">
        <ProductImageCarousel images={product.images} alt={product.name} href={"/shop/" + product.slug} className="aspect-square" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" />
        {outOfStock && <Badge variant="secondary" className="absolute left-2 top-2 z-30 sm:left-3 sm:top-3">Rupture de stock</Badge>}
      </div>      <CardContent className="p-3 sm:p-4">
        {product.category?.name && <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 sm:text-xs">{product.category.name}</p>}
        <Link href={"/shop/" + product.slug} className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold leading-5 hover:text-amber-600 sm:text-base">{product.name}</Link>
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="text-sm font-bold text-amber-700 dark:text-amber-300 sm:text-lg">{money(product.price)}</p>
          <div className="flex shrink-0 gap-1.5">
            <Button size="icon" variant="outline" aria-label={"Partager " + product.name + " sur WhatsApp"} title="Partager sur WhatsApp" onClick={handleShare} className="size-8 text-amber-600"><Share2 className="size-4" /></Button>
            <Button size="icon" variant="outline" aria-label={"Ajouter " + product.name + " au panier"} title="Ajouter au panier" onClick={handleAddToCart} disabled={outOfStock} className="size-8"><ShoppingBag className="size-4" /></Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

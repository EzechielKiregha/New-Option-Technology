"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Package } from "lucide-react";

interface ProductImageCarouselProps {
  images?: string[];
  alt: string;
  href?: string;
  className?: string;
  sizes?: string;
}

export function ProductImageCarousel({
  images = [],
  alt,
  href,
  className = "",
  sizes = "(max-width: 640px) 50vw, 25vw",
}: ProductImageCarouselProps) {
  const imageList = images.filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const suppressClick = useRef(false);

  const goTo = (index: number) => {
    setActiveIndex((index + imageList.length) % imageList.length);
  };
  const move = (direction: number) => {
    if (imageList.length > 1) goTo(activeIndex + direction);
  };

  useEffect(() => {
    if (imageList.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % imageList.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [imageList.length]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 45 || imageList.length < 2) return;
    suppressClick.current = true;
    move(delta < 0 ? 1 : -1);
    window.setTimeout(() => {
      suppressClick.current = false;
    }, 500);
  };
  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!suppressClick.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick.current = false;
  };

  return (
    <div
      className={"group/carousel relative isolate touch-pan-y overflow-hidden bg-zinc-100 dark:bg-zinc-800 " + className}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClickCapture={handleClickCapture}
      aria-roledescription="carousel"
      aria-label={"Images de " + alt}
    >
      {imageList.length ? (
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{
            width: imageList.length * 100 + "%",
            transform: "translateX(-" + activeIndex * (100 / imageList.length) + "%)",
          }}
        >
          {imageList.map((image, index) => (
            <div key={image + index} className="relative h-full shrink-0" style={{ width: 100 / imageList.length + "%" }}>
              <Image
                src={image}
                alt={index === activeIndex ? alt : ""}
                fill
                sizes={sizes}
                className="pointer-events-none select-none object-cover"
                draggable={false}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid h-full place-items-center text-amber-400/50">
          <Package className="size-12" />
        </div>
      )}

      {href && <Link href={href} aria-label={"Voir " + alt} className="absolute inset-0 z-10" />}

      {imageList.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Image précédente"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              move(-1);
            }}
            className="absolute left-2 top-1/2 z-20 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-zinc-900 shadow-md transition hover:bg-white opacity-90"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Image suivante"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              move(1);
            }}
            className="absolute right-2 top-1/2 z-20 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-zinc-900 shadow-md transition hover:bg-white sm:opacity-0 sm:group-hover/carousel:opacity-100"
          >
            <ChevronRight className="size-4" />
          </button>
          <div className="absolute inset-x-0 bottom-2 z-20 flex justify-center gap-1.5">
            {imageList.map((image, index) => (
              <button
                key={"dot-" + image + index}
                type="button"
                aria-label={"Afficher l’image " + (index + 1)}
                aria-current={index === activeIndex}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  goTo(index);
                }}
                className={"h-1.5 rounded-full shadow-sm transition-all " + (index === activeIndex ? "w-4 bg-white" : "w-1.5 bg-white/60 hover:bg-white")}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

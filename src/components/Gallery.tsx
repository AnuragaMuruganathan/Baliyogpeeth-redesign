"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Props = {
  images: string[];
  alt: string;
  /** Tailwind grid classes; by default the column count is chosen so rows are always full. */
  className?: string;
};

export default function Gallery({ images, alt, className }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % images.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, images.length]);

  return (
    <>
      <div className={className ?? `grid grid-cols-2 gap-2 ${images.length % 4 !== 0 && images.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
        {images.map((src, n) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(n)}
            className="group relative aspect-[4/3] overflow-hidden rounded-md bg-stone-200"
            aria-label={`Open image ${n + 1} of ${images.length}`}
          >
            <Image
              src={src}
              alt={`${alt} ${n + 1}`}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-4"
          onClick={() => setOpen(null)}
        >
          <div className="relative h-[80vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={images[open]} alt={`${alt} ${open + 1}`} fill sizes="100vw" className="object-contain" />
          </div>
          <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/15 text-white">
            <X />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + images.length) % images.length); }}
            className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % images.length); }}
            className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}

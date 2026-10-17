"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Testimonial } from "@/data/home";
import { GoogleIcon } from "./icons";

export default function Testimonials({ items, reviewHref }: { items: Testimonial[]; reviewHref: string }) {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };

  return (
    <div>
      {/* Rating summary + carousel controls on one row */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white px-5 py-4 shadow-sm ring-1 ring-stone-200">
        <div className="flex items-center gap-3">
          <GoogleIcon width={32} height={32} />
          <p className="font-secondary text-3xl font-semibold text-stone-700">5.0</p>
          <div>
            <Stars />
            <p className="text-sm font-semibold">Based on 30+ Google reviews</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a href={reviewHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Review us on Google
          </a>
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous reviews" className="hidden size-11 place-items-center rounded-full bg-white ring-1 ring-stone-300 hover:text-primary-500 sm:grid">
            <ChevronLeft />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next reviews" className="hidden size-11 place-items-center rounded-full bg-white ring-1 ring-stone-300 hover:text-primary-500 sm:grid">
            <ChevronRight />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        tabIndex={0}
        aria-label="Student reviews"
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1"
      >
        {items.map((t) => (
          <li key={t.name} className="flex w-[85%] shrink-0 snap-start flex-col rounded-xl bg-white p-5 shadow-sm ring-1 ring-stone-200 sm:w-[calc(50%-0.5rem)] xl:w-[calc(33.333%-0.7rem)]">
            <div className="mb-3 flex items-center gap-3">
              {t.avatar ? (
                <Image src={t.avatar} alt="" width={44} height={44} className="size-11 rounded-full" />
              ) : (
                <span className="grid size-11 place-items-center rounded-full bg-primary-100 font-bold text-primary-600">{t.name[0]}</span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold capitalize text-stone-800">{t.name}</p>
                <p className="text-xs">{t.when}</p>
              </div>
              <GoogleIcon width={20} height={20} />
            </div>
            <Stars />
            <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed">{t.text}</p>
            <a href={reviewHref} target="_blank" rel="noopener noreferrer" className="mt-3 text-sm font-bold text-primary-500 hover:underline">
              Read on Google
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Stars() {
  return (
    <span role="img" className="flex gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-current" aria-hidden />
      ))}
    </span>
  );
}

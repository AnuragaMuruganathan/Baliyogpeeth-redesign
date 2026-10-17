"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

type Props = { slides: string[]; alt: string; children?: ReactNode };

/** Full-bleed photo carousel with the page headline and CTAs layered on top. */
export default function HeroSlider({ slides, alt, children }: Props) {
  const [i, setI] = useState(0);
  // Hover/focus pauses temporarily; the button pauses until pressed again.
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [reduced, setReduced] = useState(false);
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const playing = !held && !stopped && !reduced;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go(i + 1), 6000);
    return () => clearTimeout(t);
  }, [i, playing, go]);

  return (
    <section
      className="group relative isolate flex min-h-[26rem] items-end overflow-hidden bg-stone-900 sm:min-h-[30rem] lg:h-[min(72vh,44rem)]"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      aria-roledescription="carousel"
      aria-label="Bali Yogpeeth"
    >
      {slides.map((src, n) => {
        // Only mount the current, next and previous slides to keep the page light.
        const near = n === i || n === (i + 1) % slides.length || n === (i - 1 + slides.length) % slides.length;
        if (!near) return null;
        return (
          <Image
            key={src}
            src={src}
            alt={n === i ? alt : ""}
            fill
            priority={n === 0}
            sizes="100vw"
            className={`-z-20 object-cover transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`}
          />
        );
      })}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/40 to-black/10 lg:bg-gradient-to-r lg:from-black/75 lg:via-black/35 lg:to-transparent" />

      <div className="container-x w-full pb-16 pt-24 lg:pb-20">{children}</div>

      <div className="absolute bottom-4 right-4 flex items-center gap-2 lg:right-6">
        <button
          type="button"
          onClick={() => go(i - 1)}
          aria-label="Previous slide"
          className="grid size-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition hover:bg-black/60"
        >
          <ChevronLeft className="size-5" />
        </button>
        <span className="min-w-12 text-center text-sm font-bold tabular-nums text-white" aria-live="polite">
          {i + 1} / {slides.length}
        </span>
        <button
          type="button"
          onClick={() => go(i + 1)}
          aria-label="Next slide"
          className="grid size-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition hover:bg-black/60"
        >
          <ChevronRight className="size-5" />
        </button>
        {!reduced && (
          <button
            type="button"
            onClick={() => setStopped((s) => !s)}
            aria-label={stopped ? "Play slideshow" : "Pause slideshow"}
            className="grid size-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition hover:bg-black/60"
          >
            {stopped ? <Play className="size-4 fill-current" /> : <Pause className="size-4 fill-current" />}
          </button>
        )}
      </div>
    </section>
  );
}

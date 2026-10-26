"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type ReactNode } from "react";

type Props = { slides: string[]; alt: string; children?: ReactNode };

/** Full-bleed photo carousel with the page headline and CTAs layered on top. */
export default function HeroSlider({ slides, alt, children }: Props) {
  const [i, setI] = useState(0);
  // Hover/focus pauses the slideshow.
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(false);
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const playing = !held && !reduced;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go(i + 1), 6000);
    return () => clearTimeout(t);
  }, [i, playing, go]);

  return (
    <section
      // Fill the viewport below the sticky header (4rem; 7rem on lg with the contact bar),
      // minus the mobile bottom bar (3.75rem + safe area) that the layout reserves below lg.
      className="group relative isolate flex h-[calc(100svh-7.75rem-env(safe-area-inset-bottom))] min-h-[26rem] items-end overflow-hidden bg-stone-900 lg:h-[calc(100svh-7rem)] lg:min-h-[32rem]"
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
    </section>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

/** Shows a poster until clicked so the YouTube iframe doesn't load on page view. */
export default function VideoFacade({ id, title, poster }: { id: string; title: string; poster: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-stone-900">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0" aria-label={`Play video: ${title}`}>
          <Image src={poster} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <span className="absolute inset-0 bg-black/20 transition group-hover:bg-black/10" />
          <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary-500 text-white shadow-xl ring-8 ring-white/30 transition group-hover:scale-110">
            <Play className="ml-1 size-9 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}

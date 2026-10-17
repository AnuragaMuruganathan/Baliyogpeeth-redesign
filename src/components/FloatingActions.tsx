"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { WhatsappIcon } from "./icons";

/**
 * Mobile: a slim bottom bar (the layout reserves its height, so it never covers content).
 * Desktop: one small WhatsApp button in the corner.
 */
export default function FloatingActions() {
  const pathname = usePathname();
  // Course pages pre-select their course on the booking form.
  const bookHref = pathname.includes("-hour-") ? `/book?course=${pathname.slice(1)}` : "/book";
  const onBook = pathname === "/book";

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-stone-200 bg-white/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <a
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn flex-1 bg-whatsapp-dark px-3 text-white"
        >
          <WhatsappIcon width={20} height={20} /> WhatsApp
        </a>
        {!onBook && (
          <Link href={bookHref} className="btn btn-primary flex-1 px-3">
            Book now
          </Link>
        )}
      </div>

      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 hidden size-12 place-items-center rounded-full bg-whatsapp-dark text-white shadow-lg transition hover:scale-105 lg:grid"
      >
        <WhatsappIcon width={26} height={26} />
      </a>
    </>
  );
}

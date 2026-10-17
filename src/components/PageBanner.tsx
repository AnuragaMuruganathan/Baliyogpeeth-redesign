import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Props = { title: string; image?: string; position?: string; parent?: { label: string; href: string } };

/** Each page passes its own photo; a gradient (not a flat dim) keeps the image readable as Bali. */
export default function PageBanner({ title, image = "/images/bg/bg-bali.jpg", position = "center", parent }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-stone-900">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: position }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/45 to-black/25" />
      <div className="container-x py-12 text-center lg:py-16">
        <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">{title}</h1>
        <nav aria-label="Breadcrumb" className="mt-3 flex flex-wrap items-center justify-center gap-1 text-sm font-bold uppercase tracking-wide text-white/85">
          <Link href="/" className="hover:text-white hover:underline">Home</Link>
          <ChevronRight className="size-4" aria-hidden />
          {parent && (
            <>
              <Link href={parent.href} className="hover:text-white hover:underline">{parent.label}</Link>
              <ChevronRight className="size-4" aria-hidden />
            </>
          )}
          <span aria-current="page" className="text-white">{title}</span>
        </nav>
      </div>
    </section>
  );
}

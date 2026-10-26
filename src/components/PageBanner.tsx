import Image from "next/image";

type Props = { title: string; image?: string; position?: string };

/** Each page passes its own photo; a gradient (not a flat dim) keeps the image readable as Bali. */
export default function PageBanner({ title, image = "/images/bg/bg-bali.jpg", position = "center" }: Props) {
  return (
    // Fills the screen below the header and the mobile bottom bar, same as the home HeroSlider.
    <section className="relative isolate flex min-h-[calc(100svh-7.75rem-env(safe-area-inset-bottom))] items-center overflow-hidden bg-stone-900 lg:min-h-[calc(100svh-7rem)]">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: position }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/45 to-black/25" />
      <div className="container-x w-full py-12 text-center lg:py-16">
        <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">{title}</h1>
      </div>
    </section>
  );
}

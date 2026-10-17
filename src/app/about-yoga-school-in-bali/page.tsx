import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eye, Phone, Target } from "lucide-react";
import { about } from "@/data/pages";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import TeamSection from "@/components/TeamSection";

export const metadata: Metadata = {
  title: { absolute: "About Our Yoga School in Bali - Bali Yogpeeth" },
  description: about.intro[0],
  alternates: { canonical: "/about-yoga-school-in-bali" },
};

export default function AboutPage() {
  const [mission, ...rest] = about.points;
  const vision = rest.find((p) => p.title === "Our Vision")!;
  const others = rest.filter((p) => p !== vision);

  return (
    <>
      <PageBanner title="Our School" image="/images/slideshow/bali-yogapeeth-in-indonesia.jpg" />

      <section className="section">
        <div className="container-x grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <SectionTitle title={about.title} align="left" className="!mb-4" />
            {about.intro.map((p) => (
              <p key={p} className="mb-3 text-[1.05rem] leading-relaxed">{p}</p>
            ))}
            <dl className="mt-5 grid grid-cols-2 gap-3">
              {about.highlights.map((h) => (
                <div key={h.label} className="flex flex-col rounded-lg bg-primary-50 p-4 ring-1 ring-primary-200">
                  <dt className="order-2 text-sm font-bold uppercase tracking-wide text-stone-600">{h.label}</dt>
                  <dd className="font-secondary text-3xl font-semibold text-primary-500">{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid h-80 grid-cols-2 gap-3 sm:h-[28rem]">
            {about.images.map((src, n) => (
              <div key={src} className="relative overflow-hidden rounded-xl">
                <Image src={src} alt={n === 0 ? "Students stretching together in the yoga hall" : "Graduates wearing marigold garlands"} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-stone-100">
        <div className="container-x">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { p: mission, Icon: Target },
              { p: vision, Icon: Eye },
            ].map(({ p, Icon }) => (
              <div key={p.title} className="flex items-start gap-5 rounded-xl bg-white p-5 shadow-sm">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-500">
                  <Icon className="size-7" aria-hidden />
                </span>
                <div>
                  <h2 className="text-xl font-semibold text-primary-500">{p.title}</h2>
                  <p className="mt-1 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((p) => (
              <li key={p.title} className="rounded-xl border-t-4 border-primary-400 bg-white p-4 shadow-sm sm:last:odd:col-span-2 lg:last:odd:col-span-1">
                <h3 className="font-secondary text-base font-semibold leading-snug text-stone-700">{p.title}</h3>
                <p className="mt-1 text-[0.95rem] leading-snug">{p.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TeamSection />

      <section className="bg-stone-800 py-8 text-white">
        <div className="container-x flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div>
            <p className="font-secondary text-xl font-semibold lg:text-2xl">{about.cta.title}</p>
            <a href={`tel:${about.cta.phone.replace(/[^+\d]/g, "")}`} className="mt-1 inline-flex items-center gap-2 font-bold text-primary-300">
              <Phone className="size-4" aria-hidden /> {about.cta.phone}
            </a>
          </div>
          <Link href={about.cta.buttonHref} className="btn btn-primary">{about.cta.buttonLabel}</Link>
        </div>
      </section>
    </>
  );
}

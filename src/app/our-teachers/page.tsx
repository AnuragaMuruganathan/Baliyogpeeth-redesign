import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { teachers } from "@/data/teachers";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = {
  title: { absolute: "Our Yoga Teachers - Bali Yogpeeth" },
  description: "Meet the E-RYT 500 teachers who lead Yoga Alliance certified teacher training at Bali Yogpeeth.",
  alternates: { canonical: "/our-teachers" },
};

export default function TeachersPage() {
  return (
    <>
      <PageBanner title="Our Teachers" image="/images/slideshow/advanced-yoga-ttc-in-bali.jpg" />
      <section className="section bg-primary-100/60">
        <div className="container-x grid gap-5 lg:grid-cols-2">
          {teachers.map((t) => (
            <article key={t.name} className="grid overflow-hidden rounded-2xl bg-white shadow-sm sm:grid-cols-[13rem_1fr]">
              <div className="relative aspect-[4/5] sm:aspect-auto">
                <Image src={t.image} alt={t.name} fill sizes="(min-width: 640px) 13rem, 100vw" className="object-cover object-top" />
              </div>
              <div className="p-5">
                <h2 className="text-2xl font-semibold text-primary-500">{t.name}</h2>
                <p className="font-delius text-lg text-stone-600">{t.role}</p>
                <p className="mt-3 leading-relaxed">{t.bio}</p>
                {t.credentials && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {t.credentials.map((c) => (
                      <li key={c} className="rounded-full bg-primary-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-primary-700 ring-1 ring-primary-200">
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="container-x mt-6 text-center">
          <Link href="/book" className="btn btn-primary">Train with us</Link>
        </div>
      </section>
    </>
  );
}

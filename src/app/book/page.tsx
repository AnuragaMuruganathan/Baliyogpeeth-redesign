import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CheckCircle2, CreditCard } from "lucide-react";
import { home } from "@/data/home";
import { book } from "@/data/pages";
import PageBanner from "@/components/PageBanner";
import BookForm from "./BookForm";

export const metadata: Metadata = {
  title: { absolute: "Book Your Spot - Bali Yogpeeth" },
  description: "Reserve your seat on a Yoga Alliance certified teacher training course at Bali Yogpeeth.",
  alternates: { canonical: "/book" },
};

const steps = [
  "Send the booking form",
  "Pay the 270 USD advance",
  "Get your confirmation letter",
  "Pay the balance on arrival",
];

export default function BookPage() {
  return (
    <>
      <PageBanner title={book.title} image="/images/slideshow/200-hour-yoga-ttc-in-bali.jpg" />
      <section className="section bg-stone-100">
        <div className="container-x grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-2xl bg-white p-5 shadow-lg ring-1 ring-stone-200 lg:p-7">
            <h2 className="mb-4 text-2xl font-semibold text-primary">{book.intro}</h2>
            <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-stone-100" />}>
              <BookForm />
            </Suspense>
          </div>

          <aside className="grid gap-4">
            <div className="rounded-2xl bg-stone-800 p-5 text-white">
              <p className="mb-3 font-secondary text-lg font-semibold text-primary-300">How booking works</p>
              <ol className="space-y-2.5">
                {steps.map((s, n) => (
                  <li key={s} className="flex items-center gap-3 font-semibold">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-500 text-sm font-extrabold">{n + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <Link href="/payment" className="btn btn-primary mt-4 w-full">
                <CreditCard className="size-4" aria-hidden /> Payment options
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-3">
              {[
                ...home.courseCards.map((c) => ({ href: c.href, image: c.image, title: c.title.replace(" Teacher Training Course", ""), from: c.sharedRoom, wide: false })),
                { href: home.specialtyCourse.href, image: home.specialtyCourse.image, title: "200 Hour Yoga & Ayurveda", from: home.specialtyCourse.priceFrom, wide: true },
              ].map((c) => (
                <li key={c.href} className={c.wide ? "col-span-2" : ""}>
                  <Link href={c.href} className={`group relative block overflow-hidden rounded-xl ${c.wide ? "aspect-[2/1]" : "aspect-[4/3]"}`}>
                    <Image src={c.image} alt="" fill sizes={c.wide ? "(min-width: 1024px) 30vw, 100vw" : "(min-width: 1024px) 15vw, 50vw"} className="object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 p-2.5 text-white">
                      <span className="block font-secondary text-sm font-semibold leading-tight">{c.title}</span>
                      <span className="text-xs font-bold text-primary-100">from ${c.from} USD</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="flex items-start gap-2 text-sm font-semibold">
              <CheckCircle2 className="size-5 shrink-0 text-primary-500" aria-hidden />
              Food, stay, course books and airport pickup are included in every course fee.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}

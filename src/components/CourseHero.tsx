import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import type { Course } from "@/data/courses";

export default function CourseHero({ course }: { course: Course }) {
  const lowest = course.priceFrom;
  return (
    // On lg the hero is one screen tall below the header (7rem); the card photo flexes to absorb the difference.
    <section className="relative overflow-hidden bg-cream lg:flex lg:min-h-[calc(100svh-7rem)] lg:items-center">
      <div aria-hidden className="bg-mandala bg-mandala-fade-r pointer-events-none absolute -left-52 top-0 h-full w-72 opacity-15" />
      <div className="container-x relative grid w-full gap-6 py-8 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-10">
        <div>
          {/* Short laptop screens (≤720px tall): drop the divider and tighten gaps so the hero still fits. */}
          <Image src="/images/brand/divider-1-s.svg" alt="" width={190} height={42} className="mb-2 h-8 w-auto lg:[@media(max-height:45rem)]:hidden" />
          <h1 className="text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-5xl">
            {course.title}
          </h1>
          <p className="mt-2 font-delius text-xl text-stone-600 lg:text-2xl">{course.tagline}</p>
          {course.intro.map((p) => (
            <p key={p} className="mt-3 max-w-2xl text-[1.05rem] leading-relaxed">
              {p}
            </p>
          ))}
          <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:[@media(max-height:45rem)]:mt-3">
            {course.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 font-semibold text-stone-700">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary-500" aria-hidden />
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3 lg:[@media(max-height:45rem)]:mt-4">
            <Link href={`/book?course=${course.slug}`} className="btn btn-primary">Book now</Link>
            {course.dates.length > 0 && <a href="#dates" className="btn btn-outline">Upcoming dates</a>}
          </div>
        </div>

        {/* Height = screen minus header (7rem) and the section's py-8 (4rem), capped so it doesn't tower on tall screens. */}
        <aside className="overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-stone-200 lg:flex lg:h-[calc(100svh-11rem)] lg:max-h-[40rem] lg:min-h-[28rem] lg:flex-col">
          <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-0 lg:flex-1">
            <Image src={course.heroImage} alt={course.title} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            <span className="absolute bottom-3 left-3 rounded bg-primary-500 px-3 py-1 text-sm font-extrabold uppercase text-white shadow">
              Yoga Alliance Certified
            </span>
          </div>
          <dl className="grid grid-cols-2 gap-px bg-stone-200">
            {course.details.map((d) => (
              <div key={d.label} className="bg-white px-4 py-2.5">
                <dt className="text-xs font-bold uppercase tracking-wider text-primary-600">{d.label}</dt>
                <dd className="font-bold leading-snug text-stone-700">{d.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-800 px-4 py-3 text-white">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary-200">Course fee from</p>
              <p className="whitespace-nowrap font-secondary text-2xl font-semibold">
                {lowest.was && <s className="mr-2 text-base font-normal text-stone-400">${lowest.was}</s>}${lowest.now} <span className="text-sm">USD</span>
              </p>
            </div>
            <Link href={`/book?course=${course.slug}`} className="btn btn-primary whitespace-nowrap max-[400px]:w-full">Book now</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}

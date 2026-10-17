import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, X as XIcon } from "lucide-react";
import { courses, getCourse } from "@/data/courses";
import {
  accommodationFeatures,
  codeOfConduct,
  excursions,
  feeTerms,
  programGallery,
  roomGalleries,
} from "@/data/shared";
import CourseHero from "@/components/CourseHero";
import SectionTitle from "@/components/SectionTitle";
import Faq from "@/components/Faq";
import Gallery from "@/components/Gallery";
import Tabs from "@/components/Tabs";
import TeamSection from "@/components/TeamSection";
import { ChevronDown } from "lucide-react";
import { Fragment } from "react";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }));
}

export async function generateMetadata(props: PageProps<"/[course]">): Promise<Metadata> {
  const { course: slug } = await props.params;
  const c = getCourse(slug);
  if (!c) return {};
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    alternates: { canonical: `/${c.slug}` },
    openGraph: { title: c.metaTitle, description: c.metaDescription, images: [c.heroImage] },
  };
}

export default async function CoursePage(props: PageProps<"/[course]">) {
  const { course: slug } = await props.params;
  const course = getCourse(slug);
  if (!course) notFound();

  return (
    <>
      <CourseHero course={course} />

      {/* Fees & dates */}
      {course.dates.length > 0 && (
      <section id="dates" className="section scroll-mt-24 bg-white">
        <div className="container-x">
          <SectionTitle title="Fees & Upcoming Dates" ornament />
          <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
            <div className="grid content-start gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {course.fees.map((f) => (
                <div key={f.label} className="flex items-center justify-between gap-3 rounded-lg border-l-4 border-primary bg-primary-50 px-4 py-3">
                  <div>
                    <p className="font-extrabold uppercase tracking-wide text-stone-700">{f.label}</p>
                    {f.note && <p className="text-sm">{f.note}</p>}
                  </div>
                  <p className="text-right font-secondary">
                    {f.was && <s className="block text-sm text-stone-600">${f.was}</s>}
                    <span className="text-2xl font-semibold text-primary-500">${f.now}</span>
                    <span className="text-xs"> USD</span>
                  </p>
                </div>
              ))}
              <Link href={`/book?course=${course.slug}`} className="btn btn-primary sm:col-span-3 lg:col-span-1">
                Reserve your seat
              </Link>
            </div>
            <div>
              <DateList slug={course.slug} dates={course.dates.slice(0, 6)} />
              {course.dates.length > 6 && (
                <details className="group mt-2">
                  <summary className="w-fit cursor-pointer text-sm font-bold text-primary-500 hover:underline">
                    <span className="group-open:hidden">Show all {course.dates.length} dates</span>
                    <span className="hidden group-open:inline">Show fewer dates</span>
                  </summary>
                  <div className="mt-2">
                    <DateList slug={course.slug} dates={course.dates.slice(6)} />
                  </div>
                </details>
              )}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Syllabus & schedule */}
      <section className="section bg-stone-100">
        <div className="container-x">
          <SectionTitle title="Syllabus & Daily Schedule" />
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
            <div className="grid items-start gap-3 md:grid-cols-2">
              {course.syllabus.map((s, n) => (
                <Fragment key={(s.phase ?? "") + s.title}>
                {s.phase && s.phase !== course.syllabus[n - 1]?.phase && (
                  <p className="font-secondary text-lg font-semibold text-primary-500 md:col-span-2">{s.phase}</p>
                )}
                <details className="group rounded-md bg-white shadow-sm ring-1 ring-stone-200 open:ring-primary-300">
                  <summary className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3 font-secondary text-[0.95rem] font-medium text-stone-700 hover:text-primary-500">
                    {s.title}
                    <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="border-t border-stone-100 px-4 py-3">
                    {s.intro && <p className="mb-2 text-[0.95rem] leading-snug">{s.intro}</p>}
                    {s.items.length > 0 && <BulletList items={s.items} />}
                    {s.groups?.map((g, gi) => (
                      <div key={`${g.title}-${gi}`} className="mt-3 first:mt-0">
                        <p className="mb-1 font-extrabold text-primary-500">{g.title}</p>
                        <BulletList items={g.items} />
                      </div>
                    ))}
                  </div>
                </details>
                </Fragment>
              ))}
              {course.additionalClasses && (
                <div className="rounded-md bg-primary-50 p-4 ring-1 ring-primary-200 md:col-span-2">
                  <p className="mb-2 font-extrabold uppercase tracking-wide text-stone-700">Bonus classes</p>
                  <ul className="flex flex-wrap gap-2">
                    {course.additionalClasses.map((a) => (
                      <li key={a} className="rounded-full bg-white px-3 py-1 text-sm font-bold text-primary-600 ring-1 ring-primary-200">{a}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="space-y-4 rounded-xl bg-stone-800 p-5 text-white lg:sticky lg:top-24">
              {(course.schedulePhases ?? [{ title: "Daily Schedule", items: course.schedule }]).map((ph) => (
                <div key={ph.title}>
                  <p className="mb-2 flex items-center gap-2 font-secondary text-lg font-semibold text-primary-300">
                    <Clock className="size-5" aria-hidden /> {ph.title}
                  </p>
                  <ol className="divide-y divide-white/10">
                    {ph.items.map((s) => (
                      <li key={s.time + s.activity} className="flex justify-between gap-3 py-1.5 text-sm">
                        <span className="shrink-0 font-bold text-primary-200">{s.time}</span>
                        <span className="text-right font-semibold">{s.activity}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
              <p className="mt-3 text-xs text-stone-300">Tentative; may shift with weather or teacher availability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Inclusions */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionTitle title="What's Included" />
          <Tabs
            tabs={[
              {
                label: "Included",
                content: <FeatureGrid items={course.included} icon="check" />,
              },
              {
                label: "Excluded",
                content: <FeatureGrid items={course.excluded} icon="x" />,
              },
              {
                label: "What to Bring",
                content: (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {course.bring.map((b) => (
                      <div key={b.title} className="rounded-lg bg-cream p-4">
                        <p className="mb-2 font-extrabold uppercase tracking-wide text-primary-500">{b.title}</p>
                        <BulletList items={b.items} />
                      </div>
                    ))}
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>

      {course.extraSections && course.extraSections.length > 0 && (
        <section className="section bg-primary-50">
          <div className="container-x grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {course.extraSections.map((x) => (
              <div key={x.title} className="rounded-lg bg-white p-5 shadow-sm">
                <h2 className="mb-3 text-lg font-semibold text-primary-500">{x.title}</h2>
                <BulletList items={x.items} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Accommodation */}
      <section className="section bg-stone-100">
        <div className="container-x">
          <SectionTitle title="Stay & Food" />
          <ul className="mb-5 grid grid-cols-2 gap-2 md:grid-cols-4">
            {accommodationFeatures.map((f) => (
              <li key={f} className="flex items-center gap-2 rounded-md bg-white px-3 py-2.5 text-sm font-bold text-stone-700 shadow-sm">
                <Check className="size-4 shrink-0 text-primary-500" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
          <Tabs
            tabs={roomGalleries.map((g) => ({
              label: g.title,
              content: <Gallery images={g.images} alt={g.title} />,
            }))}
          />
        </div>
      </section>

      <TeamSection compact />

      {/* Excursions */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionTitle title="Excursions" />
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {excursions.map((e) => (
              <li key={e.title} className="group relative aspect-[4/5] overflow-hidden rounded-xl sm:aspect-[4/3] lg:aspect-[4/5]">
                <Image src={e.image} alt={e.title} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <p className="absolute inset-x-0 bottom-0 p-3 font-secondary font-semibold text-white lg:p-4 lg:text-lg">{e.title}</p>
              </li>
            ))}
          </ul>
          {course.excursionNote && <p className="mt-3 text-center font-semibold">{course.excursionNote}</p>}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white pb-11 lg:pb-14">
        <div className="container-x">
          <SectionTitle title="Photo Gallery" />
          <Gallery images={programGallery} alt="Bali Yogpeeth student life" />
        </div>
      </section>

      {/* Rules */}
      <section className="section bg-stone-200">
        <div className="container-x">
          <SectionTitle title="Code of Conduct" />
          <div className="grid items-start gap-4 lg:grid-cols-[1.6fr_1fr]">
            <div className="rounded-lg bg-white p-5">
              {/* CSS columns balance an odd number of rules instead of leaving one alone */}
              <ul className="gap-x-6 md:columns-2">
                {codeOfConduct.map((r) => (
                  <li key={r} className="mb-2 flex break-inside-avoid gap-2 text-[0.95rem] leading-snug">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary-500" aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg bg-stone-800 p-5 text-white">
              <p className="mb-3 font-secondary font-semibold text-primary-300">Fee Terms</p>
              <ul className="space-y-2">
                {feeTerms.map((t) => (
                  <li key={t} className="flex gap-2 text-[0.95rem] leading-snug">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-300" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {course.faqs.length > 0 && (
        <section className="section bg-stone-100">
          <div className="container-x">
            <SectionTitle title="FAQs" />
            <Faq items={course.faqs} />
          </div>
        </section>
      )}

      <BookingBand title={course.title} slug={course.slug} />
    </>
  );
}

function DateList({ slug, dates }: { slug: string; dates: { range: string; seats: string }[] }) {
  return (
    <ul className="grid content-start gap-2 sm:grid-cols-2 xl:grid-cols-3">
      {dates.map((d) => {
        const low = /\d/.test(d.seats) && parseInt(d.seats) <= 4;
        const counted = /\d/.test(d.seats);
        return (
          <li key={d.range}>
            <Link
              href={`/book?course=${slug}&date=${encodeURIComponent(d.range)}`}
              className="group flex items-center justify-between gap-3 rounded-lg bg-cream px-4 py-3 ring-1 ring-stone-200 transition hover:bg-white hover:ring-primary-400"
            >
              <span className="whitespace-nowrap font-bold text-stone-700">{d.range}</span>
              {/* Only show a badge when it tells the visitor something (seats are counted) */}
              {counted && (
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[0.7rem] font-extrabold uppercase ${
                    low ? "bg-primary-500 text-white" : "bg-white text-stone-600 ring-1 ring-stone-300"
                  }`}
                >
                  {d.seats}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1">
      {items.map((i, n) => (
        <li key={i + n} className="flex gap-2 text-[0.95rem] leading-snug">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-400" aria-hidden />
          {i}
        </li>
      ))}
    </ul>
  );
}

function FeatureGrid({ items, icon }: { items: { title: string; desc: string }[]; icon: "check" | "x" }) {
  const Icon = icon === "check" ? Check : XIcon;
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((i) => (
        <li key={i.title} className="flex gap-3 rounded-lg bg-cream p-4">
          <span className={`grid size-9 shrink-0 place-items-center rounded-full ${icon === "check" ? "bg-primary-500" : "bg-stone-500"} text-white`}>
            <Icon className="size-5" aria-hidden />
          </span>
          <div>
            <p className="font-extrabold text-stone-700">{i.title}</p>
            <p className="text-sm leading-snug">{i.desc}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function BookingBand({ title, slug }: { title: string; slug: string }) {
  return (
    <section className="bg-primary-600 py-8 text-white">
      <div className="container-x flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <p className="font-secondary text-xl font-semibold lg:text-2xl">Ready to join the {title}?</p>
        <div className="flex gap-3">
          <Link href={`/book?course=${slug}`} className="btn btn-white">Book now</Link>
          <Link href="/contact" className="btn border-2 border-white text-white hover:bg-white/15">Ask a question</Link>
        </div>
      </div>
    </section>
  );
}

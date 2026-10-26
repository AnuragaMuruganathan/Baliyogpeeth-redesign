import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { home } from "@/data/home";
import { site } from "@/data/site";
import HeroSlider from "@/components/HeroSlider";
import SectionTitle from "@/components/SectionTitle";
import TeamSection from "@/components/TeamSection";
import Testimonials from "@/components/Testimonials";
import VideoFacade from "@/components/VideoFacade";
import Faq from "@/components/Faq";
import { WhatsappIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: { absolute: home.metaTitle },
  description: home.metaDescription,
  alternates: { canonical: "/" },
  openGraph: { title: home.metaTitle, description: home.metaDescription, images: [home.ogImage] },
};

// Two reviews on the live site describe a sister school in India; keep only Bali reviews.
const reviews = home.testimonials.filter((t) => !/pradeep|tapovan/i.test(t.text));
// The marquee only needs enough photos to fill a wide screen twice.
const strip = home.stripImages.slice(0, 12);

export default function HomePage() {
  const [faqTop, faqRest] = [home.faqs.slice(0, 6), home.faqs.slice(6)];
  const special = home.specialtyCourse;

  return (
    <>
      <HeroSlider slides={home.heroSlides} alt="Yoga teacher training students in Bali">
        <div className="max-w-2xl text-white">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-bold backdrop-blur">
            <Check className="size-4" aria-hidden /> {home.subtitle}
          </p>
          <h1 className="text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">{home.title}</h1>
          <p className="mt-4 max-w-xl text-lg font-semibold text-white/90 lg:text-xl">
            100, 200, 300 and 500 hour courses every month, from ${home.courseCards[0].sharedRoom} USD with food and stay included.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#courses" className="btn btn-primary">View courses</a>
            <Link href="/book" className="btn btn-white">Book your spot</Link>
          </div>
        </div>
      </HeroSlider>

      {/* Welcome */}
      <section className="section relative overflow-hidden">
        <div aria-hidden className="bg-mandala bg-mandala-fade-l pointer-events-none absolute -right-36 top-0 h-full w-72 opacity-15" />
        <div className="container-x relative grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <div>
            <p className="font-extrabold uppercase tracking-wide text-primary-500">Welcome to Bali Yogpeeth</p>
            <h2 className="mt-1 text-3xl font-semibold leading-tight text-stone-700 lg:text-4xl">Where your yoga journey comes alive</h2>
            <span className="mt-3 block h-1 w-20 bg-primary-400" aria-hidden />
            {home.intro.map((p) => (
              <p key={p} className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed">{p}</p>
            ))}
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#courses" className="btn btn-primary">Explore courses</a>
              <Link href="/about-yoga-school-in-bali" className="btn btn-outline">About the school</Link>
            </div>
          </div>
          <div className="grid h-80 grid-cols-2 grid-rows-2 gap-3 sm:h-[26rem]">
            {home.welcomeImages.map((src, n) => (
              <div key={src} className={`relative overflow-hidden rounded-xl ${n === 0 ? "row-span-2" : ""}`}>
                <Image src={src} alt="" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="section scroll-mt-20 bg-stone-100">
        <div className="container-x">
          <SectionTitle title={home.coursesHeading.title} ornament />
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {home.courseCards.map((c) => (
              <li key={c.href} className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-1 hover:shadow-lg">
                <Link href={c.href} className="relative block aspect-[16/11] overflow-hidden" tabIndex={-1} aria-hidden>
                  <Image src={c.image} alt="" fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute bottom-0 left-0 bg-primary-500 px-3 py-1 font-secondary text-sm font-semibold text-white">{c.duration}</span>
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-center text-lg font-semibold leading-snug text-stone-700">
                    <Link href={c.href} className="hover:text-primary-500">{c.title}</Link>
                  </h3>
                  <dl className="mt-3 flex-1 divide-y divide-stone-200 text-[0.95rem]">
                    {[
                      ["Private Room", `${c.privateRoom} USD`],
                      ["Shared Room", `${c.sharedRoom} USD`],
                      ["Course Date", c.dates],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-2 py-2">
                        <dt className="font-bold text-stone-700">{k}</dt>
                        <dd className="font-bold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <Link href={c.href} className="btn btn-outline px-2 text-xs">Know more</Link>
                    <Link href={`/book?course=${c.href.slice(1)}`} className="btn btn-primary px-2 text-xs">Book now</Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Specialty course: full-width so the four-card grid above stays even */}
          <article className="mt-4 grid overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-stone-200 md:grid-cols-[2fr_3fr]">
            <div className="relative aspect-[16/9] md:aspect-auto">
              <Image src={special.image} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center gap-3 p-5 lg:p-7">
              <p className="text-sm font-extrabold uppercase tracking-wide text-primary-500">{special.eyebrow} · {special.duration}</p>
              <h3 className="text-xl font-semibold leading-snug text-stone-700 lg:text-2xl">{special.title}</h3>
              <p className="max-w-xl leading-relaxed">{special.desc}</p>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-4">
                <p>
                  <span className="block text-sm font-bold">From · {special.dates}</span>
                  <span className="font-secondary text-2xl font-semibold text-stone-800">
                    <s className="mr-2 text-base font-normal text-stone-500">${special.priceWas}</s>${special.priceFrom} USD
                  </span>
                </p>
                <div className="flex gap-2">
                  <Link href={special.href} className="btn btn-outline">Know more</Link>
                  <Link href={`/book?course=${special.href.slice(1)}`} className="btn btn-primary">Book now</Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Why choose us */}
      <section className="relative bg-stone-900 text-white">
        <div aria-hidden className="bg-topo pointer-events-none absolute inset-0 opacity-[0.06] invert" />
        <div className="container-x relative py-12 lg:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="text-[1.65rem] font-semibold leading-tight sm:text-3xl lg:text-[2.25rem]">Why students choose us</h2>
              <p className="mt-3 max-w-xl text-[1.05rem] leading-relaxed text-stone-300">{home.whyChoose.lead}</p>
            </div>
            <div className="overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/10">
              <VideoFacade id={home.video.youtubeId} title="Life at Bali Yogpeeth" poster="/images/home/video-poster.jpg" />
            </div>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-6 border-t border-white/10 pt-8">
            {home.whyChoose.features.map((f) => (
              <li key={f.title} className="flex basis-full items-start gap-4 sm:basis-[calc(50%-0.75rem)] md:basis-[calc(33.333%-1rem)] lg:basis-[calc(20%-1.2rem)] lg:flex-col lg:gap-3">
                <Image src={f.icon} alt="" width={56} height={56} className="size-12 shrink-0" />
                <div>
                  <p className="font-secondary text-lg font-medium leading-snug text-primary-200">{f.title}</p>
                  <p className="mt-0.5 text-sm font-semibold text-stone-300">{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Image strip */}
      <section aria-label="Life at Bali Yogpeeth" className="overflow-hidden bg-white py-3">
        <ul className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...strip, ...strip].map((src, n) => (
            <li key={n} className="relative h-36 w-56 shrink-0 overflow-hidden rounded-md sm:h-44 sm:w-72" aria-hidden={n >= strip.length}>
              <Image src={src} alt="" fill sizes="288px" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>

      {/* Retreat */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionTitle title={home.retreat.heading} />
          <div className="grid overflow-hidden rounded-xl bg-stone-100 shadow-sm ring-1 ring-stone-200 lg:grid-cols-2">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[26rem]">
              <Image src={home.retreat.image} alt={home.retreat.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center p-6 lg:p-10">
              <p className="font-extrabold uppercase tracking-wide text-primary-500">{home.retreat.eyebrowLabel}</p>
              <h3 className="mt-1 text-3xl font-semibold text-stone-700 lg:text-4xl">{home.retreat.title}</h3>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {home.retreat.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 font-bold text-stone-700">
                    <Check className="mt-0.5 size-5 shrink-0 text-primary-500" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-stone-300 pt-5">
                <p>
                  <span className="block text-sm font-bold uppercase tracking-wide">Course fee from</span>
                  <span className="font-secondary text-3xl font-semibold text-stone-800">${home.retreat.priceFrom} USD</span>
                </p>
                <Link href={home.retreat.href} className="btn btn-primary">Book now <ArrowRight className="size-4" aria-hidden /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TeamSection />

      {/* Testimonials */}
      <section className="section bg-stone-100">
        <div className="container-x">
          <SectionTitle title={home.testimonialsHeading} />
          <Testimonials items={reviews} reviewHref={site.mapHref} />
        </div>
      </section>

      {/* Blogs */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionTitle title={home.blogsHeading.title} />
          <ul className="grid gap-4 md:grid-cols-3">
            {home.blogs.map((b) => (
              <li key={b.href}>
                <Link href={b.href} className="group block h-full overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:shadow-lg">
                  <span className="relative block aspect-[10/7] overflow-hidden">
                    <Image src={b.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  </span>
                  <span className="flex items-start justify-between gap-3 p-4">
                    <span className="font-secondary text-lg font-medium leading-snug text-stone-700 group-hover:text-primary-500">{b.title}</span>
                    <ArrowRight className="mt-1 size-5 shrink-0 text-primary-500" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 text-center">
            <Link href={home.blogsHeading.moreHref} className="btn btn-outline">Explore blogs</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-stone-100">
        <div className="container-x">
          <SectionTitle title="Frequently Asked Questions" />
          <Faq items={faqTop} />
          <details className="group mx-auto max-w-3xl">
            <summary className="mx-auto mt-4 w-fit cursor-pointer group-open:mb-3">
              <span className="btn btn-outline group-open:hidden">Show {faqRest.length} more questions</span>
              <span className="btn btn-outline hidden group-open:inline-flex">Show fewer</span>
            </summary>
            <Faq items={faqRest} />
          </details>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="relative isolate overflow-hidden bg-stone-900 py-16 text-white lg:py-24">
        <Image src="/images/bg/bg-bali.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-[center_35%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="font-extrabold uppercase tracking-wide text-primary-200">Your journey starts here</p>
            <h2 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{home.heroTagline}</h2>
            <p className="mt-4 max-w-xl text-lg font-semibold text-white/90">
              New batches start every month, with food and stay included from ${home.courseCards[0].sharedRoom} USD. Message us and we will help you choose the right course.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/book" className="btn btn-primary">Book your spot <ArrowRight className="size-4" aria-hidden /></Link>
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                <WhatsappIcon width={20} height={20} /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

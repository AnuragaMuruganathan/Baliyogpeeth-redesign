import Image from "next/image";
import Link from "next/link";
import { Flower2, GraduationCap, Mail, MapPin, PersonStanding, Phone, ShieldCheck } from "lucide-react";
import { site } from "@/data/site";
import { GoogleIcon, InstagramIcon, socialIcon } from "./icons";

// One brand tone for every stat icon (the old rainbow of circles read as clip art).
const statIcon = {
  google: <GoogleIcon width={24} height={24} />,
  graduate: <GraduationCap className="size-6" />,
  masters: <PersonStanding className="size-6" />,
  instagram: <InstagramIcon width={22} height={22} />,
  alliance: <ShieldCheck className="size-6" />,
  experience: <Flower2 className="size-6" />,
} as const;

export default function Footer() {
  return (
    // On lg the stats and footer fill exactly one screen below the scrolled header (4.5rem),
    // so the bottom of the page never shows a sliver of the section above.
    <footer className="flex flex-col lg:min-h-[calc(100svh-4.5rem)]">
      {/* Trust stats */}
      <div className="border-t border-stone-200 bg-white py-6 lg:py-5">
        <ul className="container-x grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {site.stats.map((s) => {
            const icon = statIcon[s.icon as keyof typeof statIcon] ?? statIcon.experience;
            return (
              <li key={s.label} className="flex items-center gap-3 py-1">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-500">{icon}</span>
                <span className="leading-tight">
                  <span className="block font-secondary text-xl font-semibold text-stone-800">{s.value}</span>
                  <span className="text-sm font-semibold">{s.label}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="relative flex flex-1 flex-col overflow-hidden bg-stone-800 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[url('/images/bg/bg-mandala-4.svg')] bg-[length:36rem] bg-center opacity-[0.04]"
        />
        <div className="container-x relative grid w-full flex-1 gap-8 py-10 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-6 lg:py-0">
          {/* Contact */}
          <div className="lg:flex lg:flex-col lg:justify-center lg:py-8">
            <h2 className="mb-5 text-xl font-semibold text-primary-300">Contact Details</h2>
            <ul className="space-y-5">
              <li className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded bg-primary text-white"><Phone className="size-5" aria-hidden /></span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary-300">Call / WhatsApp</p>
                  <a href={site.phoneHref} className="font-semibold hover:text-primary-200">{site.phone}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded bg-primary text-white"><Mail className="size-5" aria-hidden /></span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary-300">E-mail</p>
                  <a href={`mailto:${site.email}`} className="font-semibold break-all hover:text-primary-200">{site.email}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded bg-primary text-white"><MapPin className="size-5" aria-hidden /></span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary-300">Location</p>
                  <p className="text-sm font-semibold leading-relaxed">{site.address}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Brand panel */}
          <div className="flex flex-col items-center justify-center rounded-3xl bg-stone-700/70 px-6 py-10 text-center lg:rounded-t-none lg:py-8">
            <Image src="/images/brand/bali-yogpeeth-logo-w.svg" alt={site.name} width={360} height={164} className="h-auto w-56 lg:w-64" />
            <p className="mt-5 max-w-sm font-semibold leading-relaxed text-stone-200 lg:mt-4">
              A Yoga Teacher Training Sanctuary for Seekers ready to transform and flourish into their best selves
            </p>
            <div className="mt-5 flex gap-3">
              {site.socials.map((s) => {
                const Icon = socialIcon(s.label);
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-11 place-items-center rounded-full bg-primary text-white transition hover:bg-primary-600"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Courses */}
          <div className="lg:flex lg:flex-col lg:justify-center lg:py-8 lg:text-right">
            <h2 className="mb-5 text-xl font-semibold text-primary-300">Yoga Teacher Training</h2>
            <ul className="space-y-4 lg:space-y-3">
              {site.footerCourses.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="group block">
                    <span className="font-semibold group-hover:text-primary-200">{c.label}</span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-primary-300">{c.level}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Links and copyright share one bar on xl so the stats and footer fit a laptop screen;
            the right padding keeps the copyright clear of the floating WhatsApp button. */}
        <div className="relative mt-2 bg-stone-700/80 lg:mt-8">
          <div className="container-x flex flex-col items-center gap-x-6 gap-y-3 py-4 text-sm font-semibold xl:flex-row xl:justify-between xl:pr-24">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-stone-300">
              {site.footerTags.map((t) => (
                <li key={t.label}>
                  <Link href={t.href} className="transition hover:text-white">
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-center">
              © Copyright 2026 • <span className="text-primary-300">BALI YOGPEETH</span> • All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

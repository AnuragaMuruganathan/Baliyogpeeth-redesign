import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/data/pages";
import { site } from "@/data/site";
import PageBanner from "@/components/PageBanner";
import EnquiryForm from "@/components/EnquiryForm";
import { socialIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: { absolute: "Contact Us - Bali Yogpeeth" },
  description: contact.intro,
  alternates: { canonical: "/contact" },
};

const cardIcons = [Phone, Mail, MapPin];

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" image="/images/excursions/nature-walk-in-bali.jpg" />

      <section className="section">
        <div className="container-x grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
          <div className="flex flex-col gap-3">
            <p className="text-[1.05rem] leading-relaxed">{contact.intro}</p>
            {contact.cards.map((c, n) => {
              const Icon = cardIcons[n];
              return (
                <a key={c.label} href={c.href} target={n === 2 ? "_blank" : undefined} rel={n === 2 ? "noopener noreferrer" : undefined} className="flex items-center gap-4 rounded-xl bg-cream p-4 ring-1 ring-stone-200 transition hover:ring-primary-400">
                  <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-primary-500 text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-extrabold uppercase tracking-wider text-primary-600">{c.label}</span>
                    <span className="font-bold leading-snug text-stone-700">{c.value}</span>
                  </span>
                </a>
              );
            })}
            <div className="flex items-center gap-3 pt-1">
              <span className="font-bold text-stone-700">{contact.followLabel}</span>
              {site.socials.map((s) => {
                const Icon = socialIcon(s.label);
                return (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-10 place-items-center rounded-full bg-primary-500 text-white transition hover:bg-primary-600">
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-lg ring-1 ring-stone-200 lg:p-7">
            <h2 className="mb-4 text-2xl font-semibold text-primary">{contact.formTitle}</h2>
            <EnquiryForm fields={contact.fields} subject="Website enquiry - Bali Yogpeeth" submitLabel={contact.submitLabel} />
          </div>
        </div>
      </section>

      {site.mapEmbedSrc && (
        // The grey panel and link show through while the embed loads, or if it is blocked.
        <div className="relative h-80 bg-stone-200 lg:h-[26rem]">
          <a
            href={site.mapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 grid place-items-center font-bold text-stone-700 underline"
          >
            Open Bali Yogpeeth in Google Maps
          </a>
          <iframe
            src={site.mapEmbedSrc}
            title="Bali Yogpeeth location map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="relative block size-full border-0"
          />
        </div>
      )}
    </>
  );
}

import type { Metadata } from "next";
import { Check } from "lucide-react";
import { accommodation } from "@/data/pages";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import Gallery from "@/components/Gallery";
import Tabs from "@/components/Tabs";

export const metadata: Metadata = {
  title: { absolute: "Accommodation & Food - Bali Yogpeeth" },
  description: accommodation.intro,
  alternates: { canonical: "/accommodation-and-food" },
};

export default function AccommodationPage() {
  return (
    <>
      <PageBanner title="Accommodation & Food" image="/images/accommodation/swimming-pool-02.jpg" />

      <section className="section">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:items-end lg:gap-10">
            <div>
              <SectionTitle title={accommodation.title} align="left" ornament className="!mb-4" />
              <p className="text-[1.05rem] leading-relaxed">{accommodation.intro}</p>
            </div>
            <ul className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {accommodation.features.map((f) => (
                <li key={f} className="flex items-center gap-2 rounded-md bg-cream px-3 py-2 text-[0.95rem] font-bold leading-snug text-stone-700">
                  <Check className="size-4 shrink-0 text-primary-500" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8">
            <Tabs
              tabs={accommodation.galleries.map((g) => ({
                label: g.title,
                content: <Gallery images={g.images} alt={g.title} />,
              }))}
            />
          </div>
        </div>
      </section>

      <section className="section bg-stone-100">
        <div className="container-x">
          <SectionTitle title={accommodation.foodTitle} />
          <p className="mx-auto -mt-3 mb-5 max-w-2xl text-center text-[1.05rem] leading-relaxed">{accommodation.food}</p>
          <Gallery images={accommodation.foodImages} alt="Vegetarian meals at Bali Yogpeeth" />
        </div>
      </section>
    </>
  );
}

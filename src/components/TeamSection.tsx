import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { teachers } from "@/data/teachers";
import SectionTitle from "./SectionTitle";

/** Full photo grid for Home/About; `compact` is a one-row "taught by" strip for course pages. */
export default function TeamSection({ limit = 4, compact = false }: { limit?: number; compact?: boolean }) {
  const list = teachers.slice(0, limit);

  if (compact) {
    return (
      <section className="bg-primary-50 py-8">
        <div className="container-x flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-primary">Taught by E-RYT 500 teachers</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {list.map((t) => (
                <li key={t.name} className="flex items-center gap-3">
                  <Image src={t.image} alt="" width={48} height={48} className="size-12 rounded-full object-cover object-top ring-2 ring-white" />
                  <span className="leading-tight">
                    <span className="block font-bold text-stone-800">{t.name}</span>
                    <span className="text-sm">{t.shortRole}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/our-teachers" className="btn btn-outline shrink-0">
            Meet the teachers <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section relative overflow-hidden bg-primary-100/80">
      <div aria-hidden className="pointer-events-none absolute -bottom-10 -left-10 hidden size-96 bg-[url('/images/bg/bg-leaves-marks.png')] bg-contain bg-no-repeat opacity-40 lg:block" />
      <div className="container-x relative">
        <SectionTitle title="Enjoy Learning with Our Team" />
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {list.map((t) => (
            <li key={t.name} className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-stone-300 shadow-md">
              <Image src={t.image} alt={`${t.name}, ${t.role}`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-top transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-white lg:p-4">
                <p className="font-secondary text-[0.95rem] font-semibold leading-tight sm:text-base lg:text-xl">{t.shortRole}</p>
                <p className="font-delius text-primary-100 lg:text-lg">{t.name}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-6 text-center">
          <Link href="/our-teachers" className="btn btn-primary">More about teachers</Link>
        </div>
      </div>
    </section>
  );
}

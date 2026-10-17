import { ChevronDown } from "lucide-react";

type Item = { q: string; a: string };

/** Single readable column: two columns left uneven holes whenever answers differed in length. */
export default function Faq({ items }: { items: Item[] }) {
  return (
    <div className="mx-auto grid max-w-3xl gap-2.5">
      {items.map((f) => (
        <details
          key={f.q}
          className="group/faq rounded-lg border border-stone-200 bg-white shadow-sm open:border-primary-300"
        >
          <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-secondary text-[0.95rem] font-medium leading-snug text-stone-700 transition-colors hover:text-primary-500">
            {f.q}
            <ChevronDown className="size-5 shrink-0 transition-transform group-open/faq:rotate-180" aria-hidden />
          </summary>
          <p className="border-t border-stone-100 px-5 py-4 leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

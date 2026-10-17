import type { Metadata } from "next";
import { Info, Landmark } from "lucide-react";
import { payment } from "@/data/pages";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = {
  title: { absolute: payment.metaTitle },
  description: payment.metaDescription,
  alternates: { canonical: "/payment" },
};

export default function PaymentPage() {
  const bank = payment.methods.find((m) => m.name.startsWith("Bank"));
  const { advance, paypalForm } = payment;

  return (
    <>
      <PageBanner title="Course Payment" />
      <section className="section bg-stone-100">
        <div className="container-x">
          <p className="mx-auto mb-6 max-w-3xl text-center text-[1.05rem] leading-relaxed">
            Reserve your seat with a <strong className="text-stone-800">270 USD advance</strong> (250 USD course deposit + 20 USD
            PayPal/bank charges). The balance is paid on arrival.
          </p>

          <div className="grid items-start gap-5 lg:grid-cols-[1fr_1.6fr]">
            <div className="grid gap-4">
            {/* PayPal */}
            <div className="overflow-hidden rounded-2xl bg-white text-center shadow-lg ring-1 ring-stone-200">
              <p className="bg-primary-500 py-2.5 font-extrabold uppercase tracking-wide text-white">{advance.label}</p>
              <div className="p-6">
                <p className="font-secondary text-xl font-semibold uppercase text-stone-600">{advance.title}</p>
                <p className="mt-2 font-secondary text-5xl font-semibold text-primary-500">{advance.amount}</p>
                <p className="mt-1 font-bold">{advance.breakdown} <span className="font-semibold text-stone-500">{advance.note}</span></p>
                <form action={paypalForm.action} method="post" target="_blank" className="mt-5">
                  {Object.entries(paypalForm.fields).map(([name, value]) => (
                    <input key={name} type="hidden" name={name} value={value} />
                  ))}
                  <button type="submit" className="btn btn-primary w-full text-base">Pay with PayPal</button>
                </form>
              </div>
            </div>

            <div className="rounded-xl bg-white p-5 ring-1 ring-stone-200">
              <p className="mb-1 flex items-center gap-2 font-extrabold uppercase tracking-wide text-stone-700">
                <Info className="size-4 text-primary-500" aria-hidden /> {payment.ibanNote.title}
              </p>
              <p className="text-[0.95rem] leading-relaxed">
                Indian banks use an IFSC code instead of IBAN. For international transfers, enter the IFSC code in the IBAN field.
              </p>
            </div>
            </div>

            {/* Bank */}
            {bank && (
              <div className="rounded-2xl bg-white p-5 shadow-lg ring-1 ring-stone-200 lg:p-6">
                <p className="mb-1 flex items-center gap-2 font-secondary text-xl font-semibold text-primary-500">
                  <Landmark className="size-5" aria-hidden /> Bank Transfer
                </p>
                {bank.subtitle && <p className="mb-3 text-sm font-semibold">{bank.subtitle}</p>}
                <dl className="grid gap-px overflow-hidden rounded-lg bg-stone-200 sm:grid-cols-2">
                  {bank.details.map((d) => (
                    <div key={d.label} className={`bg-cream px-4 py-2.5 ${d.label === "Address" ? "sm:col-span-2" : ""}`}>
                      <dt className="text-xs font-extrabold uppercase tracking-wider text-primary-600">{d.label}</dt>
                      <dd className="select-all font-bold text-stone-800">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          <div className="mt-5">
            <ul className="grid gap-x-8 gap-y-2 rounded-xl md:grid-cols-3 bg-stone-800 p-5 text-white">
              {payment.notes.map((n) => (
                <li key={n} className="flex gap-2 text-[0.95rem] leading-snug">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-300" aria-hidden />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

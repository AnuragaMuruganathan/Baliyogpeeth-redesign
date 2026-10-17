"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import type { FormField } from "@/data/pages";
import { site } from "@/data/site";
import { WhatsappIcon } from "./icons";

type Props = {
  fields: FormField[];
  subject: string;
  submitLabel?: string;
  defaults?: Record<string, string>;
};

/**
 * Sends the enquiry with every field filled in, by email or WhatsApp (the visitor picks),
 * so it works without a mail backend. Swap `onSubmit` for a server action when one exists.
 */
export default function EnquiryForm({ fields, subject, submitLabel = "Send", defaults = {} }: Props) {
  const [sent, setSent] = useState<"email" | "whatsapp" | null>(null);
  const visible = fields.filter((f) => f.type !== "hidden");
  // With an odd number of short fields the last one would sit alone in a half-empty row.
  const short = visible.filter((f) => f.type !== "textarea");
  const lastShort = short.length % 2 === 1 ? short[short.length - 1]?.name : undefined;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "whatsapp" ? "whatsapp" : "email";
    const data = new FormData(e.currentTarget);
    const lines = visible
      .map((f) => [f.label, String(data.get(f.name) ?? "").trim()] as const)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`);
    const body = lines.join("\n");
    if (via === "whatsapp") {
      window.open(`${site.whatsappHref}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`, "_blank", "noopener");
    } else {
      window.location.assign(`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    }
    setSent(via);
  }

  const input =
    "w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-base text-stone-800 placeholder:text-stone-500 transition focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200";

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
      {visible.map((f) => {
        const id = `f-${f.name}`;
        const wide = f.type === "textarea" || f.name === lastShort;
        const required = f.required || f.name === "name" || f.type === "email";
        return (
          <div key={f.name} className={wide ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="mb-1 block text-sm font-bold text-stone-700">
              {f.label}
              {required && <span className="text-primary-600"> *</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea id={id} name={f.name} rows={4} placeholder={f.placeholder} required={required} className={input} />
            ) : f.type === "select" ? (
              <select id={id} name={f.name} required={required} defaultValue={defaults[f.name] ?? ""} className={input}>
                <option value="" disabled>
                  {f.placeholder ?? "Choose..."}
                </option>
                {f.options?.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={id}
                name={f.name}
                type={f.type}
                placeholder={f.placeholder}
                required={required}
                autoComplete={f.type === "email" ? "email" : f.type === "tel" ? "tel" : f.name === "name" ? "name" : f.name === "country" ? "country-name" : undefined}
                className={input}
              />
            )}
          </div>
        );
      })}

      <div className="flex flex-wrap items-center gap-3 pt-1 sm:col-span-2">
        <button type="submit" name="via" value="email" className="btn btn-primary">
          <Mail className="size-4" aria-hidden /> {submitLabel}
        </button>
        <button type="submit" name="via" value="whatsapp" className="btn border-2 border-whatsapp-dark text-whatsapp-dark hover:bg-whatsapp-dark hover:text-white">
          <WhatsappIcon width={18} height={18} /> Send on WhatsApp
        </button>
      </div>

      <div role="status" className="sm:col-span-2">
        {sent && (
          <p className="flex items-start gap-2 rounded-lg bg-primary-50 p-3 text-sm font-semibold text-stone-700 ring-1 ring-primary-200">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary-500" aria-hidden />
            {sent === "email"
              ? `Your email app opened with your details filled in. Press send there, or write to ${site.email} directly.`
              : "WhatsApp opened with your details filled in. Press send there to reach us."}
          </p>
        )}
      </div>
    </form>
  );
}

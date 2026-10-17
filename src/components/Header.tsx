"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, Menu, Phone, Sparkles, X } from "lucide-react";
import { site } from "@/data/site";
import { socialIcon } from "./icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  // The drawer and dropdowns remember the page they were opened on, so navigating closes them.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const setOpen = (v: boolean) => setOpenedOn(v ? pathname : null);
  const [menu, setMenu] = useState<{ label: string; on: string } | null>(null);
  const openMenu = menu?.on === pathname ? menu.label : null;
  const closeBtn = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 140);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeBtn.current?.focus();
  }, [open]);

  // Escape closes the drawer or an open dropdown; a click outside closes dropdowns.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenedOn(null);
      setMenu(null);
    };
    const onClick = (e: MouseEvent) => {
      if (nav.current && !nav.current.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Contact bar */}
      <div className={`hidden bg-primary-500 text-sm font-semibold text-white transition-[height] lg:block ${scrolled ? "h-0 overflow-hidden" : "h-10"}`}>
        <div className="container-x flex h-10 items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:underline">
              <Mail className="size-4" aria-hidden /> {site.email}
            </a>
            <a href={site.phoneHref} className="flex items-center gap-2 hover:underline">
              <Phone className="size-4" aria-hidden /> {site.phone}
            </a>
          </div>
          <Link href="/contact" className="flex items-center gap-2 hover:underline">
            <Sparkles className="size-4" aria-hidden /> Early bird discount available. Ask us
          </Link>
          <div className="flex items-center gap-1">
            {site.socials.map((s) => {
              const Icon = socialIcon(s.label);
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-8 place-items-center rounded-full transition hover:bg-white/20"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className={`transition-colors duration-300 ${scrolled ? "bg-primary-500 shadow-md" : "bg-white shadow-sm"}`}>
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
            <Image
              src={scrolled ? "/images/brand/bali-yogpeeth-logo-w.svg" : "/images/brand/bali-yogpeeth-logo.svg"}
              alt={site.name}
              width={212}
              height={96}
              priority
              className={`w-auto transition-[height] ${scrolled ? "h-11" : "h-12 lg:h-[4.25rem]"}`}
            />
          </Link>

          <nav aria-label="Main" ref={nav} className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-3">
              {site.nav.map((item) => {
                const active = item.href === pathname || item.children?.some((c) => c.href === pathname);
                const cls = `flex items-center gap-1 px-2 py-6 text-[0.95rem] font-bold uppercase tracking-wide transition-colors ${
                  scrolled ? "text-white hover:text-white/80" : active ? "text-primary-500" : "text-stone-600 hover:text-primary-500"
                }`;
                if (!item.children) {
                  return (
                    <li key={item.label}>
                      <Link href={item.href} className={cls} aria-current={item.href === pathname ? "page" : undefined}>
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const expanded = openMenu === item.label;
                return (
                  <li key={item.label} className="group relative">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`menu-${item.label}`}
                      onClick={() => setMenu(expanded ? null : { label: item.label, on: pathname })}
                      className={cls}
                    >
                      {item.label}
                      <ChevronDown className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                    <ul
                      id={`menu-${item.label}`}
                      className={`absolute left-0 top-full w-80 origin-top border-t-4 border-primary-500 bg-white py-2 shadow-xl transition group-hover:visible group-hover:scale-100 group-hover:opacity-100 ${
                        expanded ? "visible scale-100 opacity-100" : "invisible scale-y-95 opacity-0"
                      }`}
                    >
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            aria-current={c.href === pathname ? "page" : undefined}
                            className="block px-5 py-2.5 font-bold text-stone-600 transition hover:bg-primary-500 hover:text-white focus-visible:bg-primary-500 focus-visible:text-white"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/book" className={`btn hidden sm:inline-flex ${scrolled ? "btn-white" : "btn-primary"}`}>
              Enroll Now
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`grid size-11 place-items-center lg:hidden ${scrolled ? "text-white" : "text-stone-700"}`}
            >
              <Menu className="size-7" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer: inert while closed so its links can't be tabbed to */}
      <div id="mobile-menu" className={`fixed inset-0 z-50 lg:hidden ${open ? "visible" : "invisible"}`} inert={!open}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/50 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        />
        <nav
          aria-label="Mobile"
          role="dialog"
          aria-modal="true"
          className={`absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col overflow-y-auto bg-white transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-stone-200 px-4 py-3">
            <Image src="/images/brand/bali-yogpeeth-logo.svg" alt={site.name} width={140} height={64} className="h-11 w-auto" />
            <button ref={closeBtn} type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-11 place-items-center">
              <X className="size-6" />
            </button>
          </div>
          <ul className="flex-1 px-4 py-2">
            {site.nav.map((item) => (
              <li key={item.label} className="border-b border-stone-200">
                {item.children ? (
                  <details className="group">
                    <summary className="flex cursor-pointer items-center justify-between py-3 text-lg font-bold uppercase text-stone-700">
                      {item.label}
                      <ChevronDown className="size-5 transition group-open:rotate-180" aria-hidden />
                    </summary>
                    <ul className="pb-2 pl-3">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block py-2 font-semibold text-stone-600">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={item.href} className="block py-3 text-lg font-bold uppercase text-stone-700">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="space-y-3 bg-primary-50 p-4 text-sm font-semibold">
            <Link href="/contact" className="flex items-center gap-2 text-primary-600">
              <Sparkles className="size-4" aria-hidden /> Early bird discount available
            </Link>
            <a href={site.phoneHref} className="flex items-center gap-2"><Phone className="size-4 text-primary-500" aria-hidden />{site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2"><Mail className="size-4 text-primary-500" aria-hidden />{site.email}</a>
            <Link href="/book" className="btn btn-primary w-full">Enroll Now</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

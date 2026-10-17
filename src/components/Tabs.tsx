"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export default function Tabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const list = useRef<HTMLDivElement>(null);

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  function onKeyDown(e: KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    list.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  }

  return (
    <div>
      {/* Wraps instead of scrolling, so no tab is cut off and borders are never clipped */}
      <div role="tablist" ref={list} onKeyDown={onKeyDown} className="mb-5 flex flex-wrap gap-2">
        {tabs.map((t, n) => (
          <button
            key={t.label}
            role="tab"
            id={`${id}-tab-${n}`}
            aria-selected={active === n}
            aria-controls={`${id}-panel-${n}`}
            tabIndex={active === n ? 0 : -1}
            onClick={() => setActive(n)}
            className={`btn rounded-full border-2 px-4 text-[0.8rem] ${
              active === n
                ? "border-primary-500 bg-primary-500 text-white"
                : "border-stone-300 bg-white text-stone-700 hover:border-primary-400"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, n) => (
        <div
          key={t.label}
          role="tabpanel"
          id={`${id}-panel-${n}`}
          aria-labelledby={`${id}-tab-${n}`}
          hidden={active !== n}
          className="animate-fade"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}

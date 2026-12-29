"use client";

import { useState } from "react";
import { useLang, t } from "@/lib/i18n";
import { nav } from "@/content/site";

export function Nav() {
  const { lang, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const other = lang === "fr" ? "en" : "fr";

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/80 backdrop-blur-xl backdrop-saturate-150">
      <nav className="page flex h-12 items-center gap-7 text-sm">
        <a href="#top" className="mr-auto font-semibold">
          Ethan Picolo
        </a>
        {nav.links.map((l) => (
          <a key={l.id} href={`#${l.id}`} className="hidden text-ink/80 hover:text-ink md:block">
            {t(l.label, lang)}
          </a>
        ))}
        <button onClick={toggle} lang={other} className="h-11 text-ink/80 hover:text-ink">
          {t(nav.switchTo, lang)}
        </button>
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="h-11 text-ink/80 md:hidden"
        >
          {t(open ? nav.close : nav.menu, lang)}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="page pb-6 pt-2 md:hidden">
          {nav.links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block py-2.5 text-2xl font-semibold tracking-tight"
              >
                {t(l.label, lang)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

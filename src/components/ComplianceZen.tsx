"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { useLang, t } from "@/lib/i18n";
import { compliance } from "@/content/site";
import landing from "@/assets/projects/compliancezen-landing.webp";
import features from "@/assets/projects/compliancezen-features.webp";
import dashboard from "@/assets/projects/compliancezen-dashboard.webp";
import actions from "@/assets/projects/compliancezen-actions.webp";
import scanner from "@/assets/projects/compliancezen-scanner.webp";

const shots: Record<string, StaticImageData> = { landing, features, dashboard, actions, scanner };

export function ComplianceZen() {
  const { lang } = useLang();
  const [current, setCurrent] = useState(0);
  const screen = compliance.screens[current];

  return (
    <section id="projects" className="scroll-mt-12 py-20 sm:py-28">
      <div className="page">
        <h2 className="title">
          {compliance.title} <span className="text-muted">{t(compliance.subtitle, lang)}</span>
        </h2>

        <div
          role="group"
          aria-label={t(compliance.tabsLabel, lang)}
          className="mt-12 flex flex-wrap gap-x-6 gap-y-1 border-b border-line"
        >
          {compliance.screens.map((s, i) => (
            <button
              key={s.key}
              onClick={() => setCurrent(i)}
              aria-pressed={i === current}
              className={`-mb-px min-h-[44px] border-b-2 text-[15px] ${
                i === current ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {t(s.tab, lang)}
            </button>
          ))}
        </div>

        <figure className="mt-6">
          <div className="aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface">
            <Image
              key={screen.key}
              src={shots[screen.key]}
              alt={`ComplianceZen, ${t(screen.tab, lang)}`}
              className="h-full w-full object-cover object-top"
              sizes="(min-width: 1028px) 980px, 100vw"
            />
          </div>
          <figcaption aria-live="polite" className="mt-3 text-sm text-muted">
            {t(screen.caption, lang)}
          </figcaption>
        </figure>

        <div className="mt-12 grid gap-8 md:grid-cols-[1fr_260px] md:gap-16">
          <p className="text-[19px] leading-relaxed">{t(compliance.text, lang)}</p>
          <div className="text-[15px] leading-relaxed">
            <h3 className="font-semibold">{t(compliance.stackLabel, lang)}</h3>
            <p className="mt-1 text-muted">{compliance.stack}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

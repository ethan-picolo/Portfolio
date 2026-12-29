"use client";

import Image from "next/image";
import { useLang, t } from "@/lib/i18n";
import { contact, hero } from "@/content/site";
import portrait from "@/assets/portrait.webp";

export function Hero() {
  const { lang } = useLang();

  return (
    <section
      id="top"
      className="page grid items-center gap-10 py-14 sm:py-20 md:grid-cols-[minmax(0,1fr)_220px] lg:grid-cols-[minmax(0,1fr)_280px] md:gap-12 lg:gap-16 md:py-28"
    >
      <div>
        <h1 className="text-[2.25rem] font-semibold min-[360px]:text-[2.75rem] leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          {hero.name} <span className="text-muted">{t(hero.pitch, lang)}</span>
        </h1>
        <p className="mt-7 max-w-[34rem] text-xl leading-snug sm:text-2xl sm:leading-snug">
          {t(hero.search, lang)}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
          <a href="#contact" className="button">
            {t(hero.contactCta, lang)}
          </a>
          <a href={contact.cv} download className="link">
            {t(hero.cvCta, lang)}
          </a>
        </div>
      </div>
      <Image
        src={portrait}
        alt={t(hero.photoAlt, lang)}
        className="order-first w-36 rounded-2xl md:order-none md:w-full"
        sizes="(min-width: 768px) 280px, 144px"
        priority
      />
    </section>
  );
}

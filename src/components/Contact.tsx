"use client";

import { useLang, t } from "@/lib/i18n";
import { contact, contactSection } from "@/content/site";

export function Contact() {
  const { lang } = useLang();
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <section id="contact" className="page scroll-mt-12 py-20 sm:py-28">
      <h2 className="title">{t(contactSection.title, lang)}</h2>
      <p className="mt-5 max-w-[38rem] text-xl leading-snug text-muted sm:text-2xl sm:leading-snug">
        {t(contactSection.text, lang)}
      </p>
      <a
        href={`mailto:${contact.email}`}
        className="mt-10 inline-block break-all text-[1.4rem] font-semibold tracking-tight text-link hover:underline sm:text-4xl"
      >
        {contact.email}
      </a>
      <div className="mt-6 flex flex-wrap gap-x-8">
        <a href={contact.calendly} {...external} className="link">
          {t(contactSection.call, lang)}
        </a>
        <a href={contact.linkedin} {...external} className="link">
          {t(contactSection.linkedin, lang)}
        </a>
        <a href={contact.cv} download className="link">
          {t(contactSection.cv, lang)}
        </a>
      </div>
    </section>
  );
}

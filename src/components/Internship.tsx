"use client";

import { useLang, t } from "@/lib/i18n";
import { internship, script } from "@/content/site";

export function Internship() {
  const { lang } = useLang();

  return (
    <>
      <section id="internship" className="scroll-mt-12 bg-surface py-20 sm:py-28">
        <div className="page">
          <h2 className="title">{t(internship.title, lang)}</h2>
          <p className="mt-4 max-w-2xl text-xl leading-snug text-muted sm:text-2xl sm:leading-snug">
            {t(internship.intro, lang)}
          </p>
          <dl className="mt-14 border-b border-line">
            {internship.tasks.map((task) => (
              <div
                key={task.title.en}
                className="grid gap-1.5 border-t border-line py-6 md:grid-cols-[260px_1fr] md:gap-8"
              >
                <dt className="text-[19px] font-semibold">{t(task.title, lang)}</dt>
                <dd className="max-w-[40rem] text-[17px] leading-relaxed">{t(task.text, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-black py-20 text-[#f5f5f7] sm:py-32">
        <div className="page">
          <h2 className="title max-w-[17ch]">{t(script.title, lang)}</h2>
          <p className="mt-8 max-w-[42rem] text-[19px] leading-relaxed text-[#a1a1a6] sm:text-[21px]">
            {t(script.text, lang)}
          </p>
          <p className="mt-6 text-sm text-[#86868b]">{t(script.note, lang)}</p>
        </div>
      </section>
    </>
  );
}

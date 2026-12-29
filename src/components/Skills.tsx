"use client";

import { useLang, t } from "@/lib/i18n";
import { path, skills } from "@/content/site";

const row = "grid gap-1 border-t border-line py-5 md:grid-cols-[260px_1fr] md:gap-8";

export function Skills() {
  const { lang } = useLang();

  return (
    <div className="bg-surface py-20 sm:py-28">
      <section id="skills" className="page scroll-mt-24">
        <h2 className="title">{t(skills.title, lang)}</h2>
        <dl className="mt-10 text-[17px] leading-relaxed">
          {skills.rows.map((r) => (
            <div key={r.label.en} className={row}>
              <dt className="font-semibold">{t(r.label, lang)}</dt>
              <dd>{t(r.value, lang)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="path" className="page mt-20 scroll-mt-24 sm:mt-28">
        <h2 className="title">{t(path.title, lang)}</h2>
        <dl className="mt-10 text-[17px] leading-relaxed">
          {path.items.map((item) => (
            <div key={item.period.en} className={row}>
              <dt className="text-muted">{t(item.period, lang)}</dt>
              <dd>
                <span className="font-semibold">{t(item.name, lang)}</span>
                <br />
                {t(item.detail, lang)}
              </dd>
            </div>
          ))}
        </dl>
        <h3 className="mt-14 text-2xl font-semibold tracking-tight">{t(path.certTitle, lang)}</h3>
        <dl className="mt-5 text-[17px] leading-relaxed">
          {path.certs.map((c) => (
            <div key={c.issuer} className={row}>
              <dt className="font-semibold">{c.issuer}</dt>
              <dd>{c.names}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

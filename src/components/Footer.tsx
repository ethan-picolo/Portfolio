"use client";

import { useLang, t } from "@/lib/i18n";
import { contactSection } from "@/content/site";

export function Footer() {
  const { lang } = useLang();

  return (
    <footer className="border-t border-line">
      <div className="page flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>{t(contactSection.offline, lang)}</p>
        <p>Ethan Picolo, {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}

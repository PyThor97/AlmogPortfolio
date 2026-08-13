"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { locales, type Locale } from "@/i18n/config";
import { LanguagesIcon } from "./Icons";

/** Swaps the locale segment of the current URL, keeping the rest of the path. */
export default function LanguageToggle({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const next: Locale = locale === "en" ? "he" : "en";

  const segments = pathname.split("/");
  if (locales.includes(segments[1] as Locale)) {
    segments[1] = next;
  } else {
    segments.splice(1, 0, next);
  }
  const href = segments.join("/") || `/${next}`;

  return (
    <Link
      href={href}
      hrefLang={next}
      aria-label={label}
      title={label}
      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-xs font-semibold tracking-wide text-fg-muted transition hover:border-accent/50 hover:text-fg"
    >
      <LanguagesIcon className="text-[0.95rem]" />
      {next.toUpperCase()}
    </Link>
  );
}

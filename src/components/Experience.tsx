import { timeline } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience({ locale, t }: { locale: Locale; t: Dictionary }) {
  if (timeline.length === 0) return null;

  return (
    <section id="experience" className="scroll-mt-24 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.experience.eyebrow} title={t.experience.title} />

        <ol className="relative max-w-3xl border-s border-line ps-8">
          {timeline.map((entry, i) => (
            <li key={i} className="relative pb-12 last:pb-0">
              {/* Sits outside Reveal: the reveal transform would trap it. */}
              <span className="absolute -start-[calc(2rem+7px)] top-1.5 size-3.5 rounded-full border-2 border-bg bg-gradient-to-br from-accent to-accent-2" />
              <Reveal delay={i * 90}>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-fg-subtle">
                  {entry.period[locale]}
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight">
                  {entry.role[locale]}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-accent">
                  {entry.org[locale]}
                </p>
                <p className="mt-3 leading-relaxed text-fg-muted">
                  {entry.description[locale]}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

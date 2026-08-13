import { skillGroups } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="skills" className="scroll-mt-24 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          subtitle={t.skills.subtitle}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title.en} delay={i * 80}>
              <div className="surface-card group h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:border-accent/40">
                <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-fg-subtle transition group-hover:text-accent">
                  {group.title[locale]}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      dir="ltr"
                      className="rounded-lg border border-line bg-accent/[0.04] px-2.5 py-1.5 text-[0.8rem] font-medium text-fg-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

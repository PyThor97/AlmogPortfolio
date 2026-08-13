import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { GlobeIcon, MailIcon, SparkIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="about" className="scroll-mt-24 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div className="space-y-5">
            {profile.bio[locale].map((paragraph, i) => (
              <Reveal key={i} delay={i * 90}>
                <p className="text-lg leading-relaxed text-fg-muted">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={160}>
            <div className="surface-card relative overflow-hidden rounded-3xl p-7">
              <div className="pointer-events-none absolute -end-16 -top-16 size-40 rounded-full bg-gradient-to-br from-accent to-accent-2 opacity-20 blur-2xl" />
              <ul className="relative space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <GlobeIcon className="mt-0.5 text-[1.15rem] text-accent" />
                  <div>
                    <p className="font-semibold">{profile.location[locale]}</p>
                    <p className="text-fg-subtle">{profile.headline[locale]}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MailIcon className="mt-0.5 text-[1.15rem] text-accent" />
                  <div className="min-w-0">
                    <a
                      href={`mailto:${profile.email}`}
                      className="block truncate font-semibold underline-offset-4 hover:underline"
                      dir="ltr"
                    >
                      {profile.email}
                    </a>
                    <p className="text-fg-subtle">{t.contact.emailMe}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <SparkIcon className="mt-0.5 text-[1.15rem] text-accent" />
                  <div>
                    <p className="font-semibold">{t.hero.available}</p>
                    <p className="text-fg-subtle">{profile.stats[1].label[locale]}</p>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

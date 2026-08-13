import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  ArrowDownIcon,
  FileIcon,
  GithubIcon,
  GlobeIcon,
  LinkedinIcon,
  MailIcon,
} from "./Icons";
import Reveal from "./Reveal";
import RotatingText from "./RotatingText";

const socialIcons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: MailIcon,
  globe: GlobeIcon,
  file: FileIcon,
};

export default function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    /* No min-height + items-center here: when the content is taller than the
       viewport that combination pushes the top of the hero off-screen. */
    <section className="relative px-5 pb-20 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-bg-elevated/60 px-3.5 py-1.5 text-xs font-medium text-fg-muted backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {t.hero.available}
          </span>
        </Reveal>

        <Reveal delay={90}>
          <p className="mt-8 text-base font-medium text-fg-muted sm:text-lg">
            {t.hero.intro}
          </p>
        </Reveal>

        <Reveal delay={150}>
          <h1 className="mt-1.5 text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-[5.5rem]">
            <span className="text-gradient animate-shimmer">{profile.name[locale]}</span>
          </h1>
        </Reveal>

        <Reveal delay={210}>
          <p className="mt-4 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            {profile.headline[locale]}
          </p>
        </Reveal>

        <Reveal delay={260}>
          <p className="mt-2 min-h-[1.8em] text-lg text-fg-muted sm:text-xl">
            <RotatingText phrases={profile.taglines[locale]} />
          </p>
        </Reveal>

        <Reveal delay={330}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:shadow-xl hover:shadow-accent/35"
            >
              {t.hero.viewWork}
              <ArrowDownIcon className="text-[1.05rem] transition group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-fg transition hover:border-accent/60 hover:bg-accent/5"
            >
              {t.hero.getInTouch}
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-fg-muted underline-offset-4 transition hover:text-accent hover:underline"
              >
                <FileIcon className="text-[1.05rem]" />
                {t.hero.downloadCv}
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-10 flex items-center gap-3">
            {profile.socials.map((social) => {
              const SocialIcon = socialIcons[social.icon];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  title={social.label}
                  className="grid size-10 place-items-center rounded-full border border-line text-fg-muted transition hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
                >
                  <SocialIcon className="text-[1.1rem]" />
                </a>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={470}>
          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-8">
            {profile.stats.map((stat) => (
              <div key={stat.value + stat.label.en}>
                {/* dir="ltr" keeps "5+" from rendering as "+5" in Hebrew. */}
                <dt dir="ltr" className="text-3xl font-bold tracking-tight text-gradient rtl:text-end">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs font-medium text-fg-subtle sm:text-sm">
                  {stat.label[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";

import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  CheckIcon,
  CopyIcon,
  FileIcon,
  GithubIcon,
  GlobeIcon,
  LinkedinIcon,
  MailIcon,
} from "./Icons";
import Reveal from "./Reveal";

const socialIcons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: MailIcon,
  globe: GlobeIcon,
  file: FileIcon,
};

export default function Contact({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the mailto button still works */
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="surface-card relative overflow-hidden rounded-[2rem] px-7 py-16 text-center sm:px-14">
            <div className="pointer-events-none absolute -top-24 start-1/2 size-72 -translate-x-1/2 rounded-full bg-gradient-to-br from-accent to-accent-2 opacity-20 blur-3xl rtl:translate-x-1/2" />

            <div className="relative">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                {t.contact.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                {t.contact.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-fg-muted">
                {t.contact.subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:shadow-xl hover:shadow-accent/35"
                >
                  <MailIcon className="text-[1.05rem]" />
                  {t.contact.emailMe}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-fg-muted transition hover:border-accent/60 hover:text-fg"
                >
                  {copied ? (
                    <CheckIcon className="text-[1.05rem] text-emerald-500" />
                  ) : (
                    <CopyIcon className="text-[1.05rem]" />
                  )}
                  {copied ? t.contact.copied : t.contact.copy}
                </button>
              </div>

              <p dir="ltr" className="mt-6 font-mono text-sm text-fg-subtle">
                {profile.email}
              </p>

              <div className="mt-10 flex items-center justify-center gap-3">
                {profile.socials
                  .filter((social) => social.icon !== "mail")
                  .map((social) => {
                    const SocialIcon = socialIcons[social.icon];
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={social.label}
                        title={social.label}
                        className="grid size-11 place-items-center rounded-full border border-line text-fg-muted transition hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
                      >
                        <SocialIcon className="text-[1.15rem]" />
                      </a>
                    );
                  })}
              </div>

              <p className="mt-8 text-xs text-fg-subtle">
                {profile.location[locale]}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

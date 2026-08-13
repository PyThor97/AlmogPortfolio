import { notFound } from "next/navigation";

import About from "@/components/About";
import Ambient from "@/components/Ambient";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { profile, timeline } from "@/data/profile";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);
  const initials = profile.name[locale].trim().charAt(0).toUpperCase();

  return (
    <>
      <Ambient />
      <Header
        locale={locale}
        t={t}
        showExperience={timeline.length > 0}
        initials={initials}
      />
      <main id="main">
        <Hero locale={locale} t={t} />
        <About locale={locale} t={t} />
        <Skills locale={locale} t={t} />
        <Projects locale={locale} t={t} />
        <Experience locale={locale} t={t} />
        <Contact locale={locale} t={t} />
      </main>
      <Footer locale={locale} t={t} />
    </>
  );
}

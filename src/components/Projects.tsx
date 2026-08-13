"use client";

import { useMemo, useState } from "react";

import { categories, categoryLabels, projects, type Category } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Filter = "all" | "featured" | Category;

export default function Projects({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [filter, setFilter] = useState<Filter>("all");

  // Only offer filters that actually match something.
  const availableCategories = useMemo(
    () => categories.filter((c) => projects.some((p) => p.category === c)),
    [],
  );
  const hasFeatured = useMemo(() => projects.some((p) => p.featured), []);

  const visible = useMemo(() => {
    const list =
      filter === "all"
        ? projects
        : filter === "featured"
          ? projects.filter((p) => p.featured)
          : projects.filter((p) => p.category === filter);

    // Featured first, otherwise keep the order from the data file.
    return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [filter]);

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: t.projects.all },
    ...(hasFeatured ? [{ key: "featured" as Filter, label: t.projects.featured }] : []),
    ...availableCategories.map((c) => ({
      key: c as Filter,
      label: categoryLabels[c][locale],
    })),
  ];

  return (
    <section id="projects" className="scroll-mt-24 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />

        <Reveal>
          <div className="mb-10 flex flex-wrap gap-2">
            {filters.map((item) => {
              const isActive = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "border-transparent bg-gradient-to-r from-accent to-accent-2 text-white shadow-md shadow-accent/25"
                      : "border-line text-fg-muted hover:border-accent/50 hover:text-fg"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {visible.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line p-12 text-center text-fg-subtle">
            {t.projects.empty}
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((project, i) => (
              <Reveal key={project.slug} delay={(i % 3) * 90} className="h-full">
                <ProjectCard project={project} locale={locale} t={t} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

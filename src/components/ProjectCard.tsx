import { categoryLabels, type Project } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { BookIcon, CodeIcon, ExternalIcon } from "./Icons";

const statusStyles: Record<string, string> = {
  live: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
  wip: "bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/25",
  archived: "bg-slate-500/12 text-slate-500 dark:text-slate-400 border-slate-500/25",
};

/** Deterministic hue per project so the placeholder art is stable across renders. */
function hueFor(slug: string) {
  let hash = 0;
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) % 360;
  return hash;
}

export default function ProjectCard({
  project,
  locale,
  t,
}: {
  project: Project;
  locale: Locale;
  t: Dictionary;
}) {
  const hue = hueFor(project.slug);
  const links = project.links ?? {};
  const hasLinks = Boolean(links.github || links.live || links.docs);

  // Clicking anywhere on the card follows its main destination: the live site
  // if there is one, otherwise the docs, otherwise the repo.
  const primaryHref = links.live ?? links.docs ?? links.github;

  return (
    <article className="surface-card group relative flex h-full flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/10 has-[a:focus-visible]:border-accent/60">
      {/* Cover */}
      <div className="relative aspect-[16/9] overflow-hidden">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="size-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="size-full transition duration-500 group-hover:scale-105"
            style={{
              backgroundImage: `radial-gradient(120% 120% at 15% 10%, hsl(${hue} 80% 62% / 0.9) 0%, hsl(${(hue + 55) % 360} 78% 52% / 0.75) 45%, transparent 100%)`,
            }}
          >
            <div className="grid size-full place-items-center bg-black/10">
              <span
                dir="ltr"
                className="px-6 text-center text-xl font-extrabold tracking-tight text-white/90 drop-shadow"
              >
                {project.title}
              </span>
            </div>
          </div>
        )}

        {primaryHref && (
          <span
            aria-hidden
            className="absolute end-3 top-3 grid size-8 place-items-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100"
          >
            <ExternalIcon className="text-[0.95rem]" />
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/55 to-transparent p-3">
          <span className="rounded-full bg-black/45 px-2.5 py-1 text-[0.7rem] font-semibold text-white backdrop-blur">
            {categoryLabels[project.category][locale]}
          </span>
          <span dir="ltr" className="text-[0.7rem] font-semibold text-white/85">
            {project.year}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 dir="ltr" className="text-lg font-bold tracking-tight rtl:text-end">
            {project.title}
          </h3>
          {project.status && (
            <span
              className={`shrink-0 rounded-full border px-2 py-0.5 text-[0.68rem] font-semibold ${statusStyles[project.status]}`}
            >
              {t.projects.status[project.status]}
            </span>
          )}
        </div>

        <p className="mt-1.5 text-sm font-medium text-accent">
          {project.tagline[locale]}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-fg-muted">
          {project.description[locale]}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-4 space-y-2">
            {project.highlights.map((highlight, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-fg-muted">
                <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent to-accent-2" />
                <span>{highlight[locale]}</span>
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li
              key={tech}
              dir="ltr"
              className="rounded-md border border-line px-2 py-1 text-[0.72rem] font-medium text-fg-subtle"
            >
              {tech}
            </li>
          ))}
        </ul>

        {hasLinks && (
          // z-20 keeps these above the full-card overlay link below.
          <div className="relative z-20 mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
            {links.live && (
              <a
                href={links.live}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-fg transition hover:text-accent"
              >
                <ExternalIcon className="text-[1rem]" />
                {t.projects.viewLive}
              </a>
            )}
            {links.github && (
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-fg-muted transition hover:text-accent"
              >
                <CodeIcon className="text-[1rem]" />
                {t.projects.viewCode}
              </a>
            )}
            {links.docs && (
              <a
                href={links.docs}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-fg-muted transition hover:text-accent"
              >
                <BookIcon className="text-[1rem]" />
                {t.projects.viewDocs}
              </a>
            )}
          </div>
        )}
      </div>

      {/* Stretched link: covers the whole card without nesting anchors, so the
          buttons above (z-20) stay independently clickable. */}
      {primaryHref && (
        <a
          href={primaryHref}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${project.title} — ${project.tagline[locale]}`}
          className="absolute inset-0 z-10 rounded-3xl focus:outline-none"
        />
      )}
    </article>
  );
}

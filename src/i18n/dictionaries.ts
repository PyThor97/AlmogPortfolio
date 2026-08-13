import type { Locale } from "./config";

const en = {
  meta: {
    title: "Almog — Software Developer",
    description:
      "Portfolio of Almog, a software developer building web apps, game systems, automation and embedded projects.",
  },
  nav: {
    about: "About",
    skills: "Skills",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
    menu: "Menu",
    skipToContent: "Skip to content",
  },
  hero: {
    available: "Open to opportunities",
    intro: "Hi, I'm",
    viewWork: "View my work",
    getInTouch: "Get in touch",
    downloadCv: "Download CV",
    scroll: "Scroll",
  },
  about: {
    eyebrow: "About",
    title: "A bit about me",
    availability: "Full-time software development roles",
  },
  skills: {
    eyebrow: "Toolbox",
    title: "Technologies I work with",
    subtitle: "The stacks I reach for, grouped by where they live.",
  },
  projects: {
    eyebrow: "Work",
    title: "Selected projects",
    subtitle: "Things I designed, built and shipped.",
    all: "All",
    featured: "Featured",
    viewCode: "Code",
    viewLive: "Live",
    viewDocs: "Docs",
    empty: "No projects in this category yet.",
    status: {
      live: "Live",
      wip: "In progress",
      archived: "Archived",
    },
  },
  experience: {
    eyebrow: "Path",
    title: "Experience",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build something",
    subtitle:
      "I'm looking for a software development role. If you think I'd be a fit, I'd love to hear from you.",
    emailMe: "Email me",
    copy: "Copy address",
    copied: "Copied",
  },
  footer: {
    builtWith: "Built with Next.js & Tailwind CSS",
    rights: "All rights reserved.",
  },
  theme: {
    toggle: "Toggle theme",
    light: "Light",
    dark: "Dark",
  },
  language: {
    toggle: "Switch language",
  },
};

/** Hebrew must mirror the English shape exactly — TypeScript enforces it. */
const he: typeof en = {
  meta: {
    title: "אלמוג — מפתח תוכנה",
    description:
      "תיק העבודות של אלמוג, מפתח תוכנה הבונה אפליקציות ווב, מערכות משחק, אוטומציה ופרויקטים משובצי מחשב.",
  },
  nav: {
    about: "אודות",
    skills: "כישורים",
    projects: "פרויקטים",
    experience: "ניסיון",
    contact: "צור קשר",
    menu: "תפריט",
    skipToContent: "דלג לתוכן",
  },
  hero: {
    available: "פתוח להצעות",
    intro: "היי, אני",
    viewWork: "לצפייה בעבודות",
    getInTouch: "בוא נדבר",
    downloadCv: "הורדת קורות חיים",
    scroll: "גלול",
  },
  about: {
    eyebrow: "אודות",
    title: "קצת עליי",
    availability: "משרות פיתוח תוכנה במשרה מלאה",
  },
  skills: {
    eyebrow: "ארגז הכלים",
    title: "טכנולוגיות שאני עובד איתן",
    subtitle: "הסטאקים שאני משתמש בהם, מסודרים לפי היכן שהם חיים.",
  },
  projects: {
    eyebrow: "עבודות",
    title: "פרויקטים נבחרים",
    subtitle: "דברים שעיצבתי, בניתי והוצאתי לאוויר.",
    all: "הכל",
    featured: "מומלצים",
    viewCode: "קוד",
    viewLive: "אתר חי",
    viewDocs: "תיעוד",
    empty: "אין עדיין פרויקטים בקטגוריה הזו.",
    status: {
      live: "באוויר",
      wip: "בפיתוח",
      archived: "בארכיון",
    },
  },
  experience: {
    eyebrow: "המסלול",
    title: "ניסיון",
  },
  contact: {
    eyebrow: "יצירת קשר",
    title: "בוא נבנה משהו",
    subtitle: "אני מחפש תפקיד בפיתוח תוכנה. אם נראה לך שאני מתאים, אשמח לשמוע ממך.",
    emailMe: "שלח לי מייל",
    copy: "העתק כתובת",
    copied: "הועתק",
  },
  footer: {
    builtWith: "נבנה עם Next.js ו-Tailwind CSS",
    rights: "כל הזכויות שמורות.",
  },
  theme: {
    toggle: "החלף ערכת נושא",
    light: "בהיר",
    dark: "כהה",
  },
  language: {
    toggle: "החלף שפה",
  },
};

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, he };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

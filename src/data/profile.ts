import type { Localized } from "@/i18n/config";

/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT ME — this file is your identity across the whole site.
 *  Everything here is bilingual: { en: "...", he: "..." }
 * ─────────────────────────────────────────────────────────────
 */

export type SocialLink = {
  label: string;
  href: string;
  /** Icon key — see components/Icons.tsx */
  icon: "github" | "linkedin" | "mail" | "globe" | "file";
};

export type SkillGroup = {
  title: Localized;
  items: string[];
};

export type TimelineEntry = {
  period: Localized;
  role: Localized;
  org: Localized;
  description: Localized;
};

export const profile = {
  name: {
    en: "Almog",
    he: "אלמוג",
  } satisfies Localized,

  /** Shown right under your name — one line, keep it sharp. */
  headline: {
    en: "Software Developer",
    he: "מפתח תוכנה",
  } satisfies Localized,

  /** The rotating/typed subtitle in the hero. */
  taglines: {
    en: [
      "Full-stack web development",
      "Game systems & Lua scripting",
      "Python automation & ML",
      "Embedded & IoT projects",
    ],
    he: [
      "פיתוח ווב פול-סטאק",
      "מערכות משחק וסקריפטים ב-Lua",
      "אוטומציה ולמידת מכונה בפייתון",
      "פרויקטים משובצי מחשב ו-IoT",
    ],
  } satisfies Record<"en" | "he", string[]>,

  /** 2–4 sentences. This is the paragraph a recruiter actually reads. */
  bio: {
    en: [
      "I build software end to end — from the database and the API up to the interface people actually touch.",
      "Most of what I know came from shipping real things: multiplayer game servers with paying users, web apps, bots, and hardware projects. I like problems where I have to learn a new stack to solve them.",
      "Currently looking for a software development role where I can keep building and keep learning.",
    ],
    he: [
      "אני בונה תוכנה מקצה לקצה — מהמסד נתונים וה-API ועד הממשק שהמשתמש באמת נוגע בו.",
      "רוב מה שאני יודע הגיע מלהוציא דברים אמיתיים לאוויר: שרתי משחק מרובי משתתפים עם משתמשים משלמים, אפליקציות ווב, בוטים ופרויקטי חומרה. אני אוהב בעיות שדורשות ממני ללמוד סטאק חדש כדי לפתור אותן.",
      "כרגע מחפש תפקיד בפיתוח תוכנה שבו אוכל להמשיך לבנות ולהמשיך ללמוד.",
    ],
  } satisfies Record<"en" | "he", string[]>,

  location: {
    en: "Israel",
    he: "ישראל",
  } satisfies Localized,

  email: "almogluzon@gmail.com",

  /** Set to null to hide the "Download CV" button. Put the PDF in /public. */
  resumeUrl: "/almog-cv.pdf" as string | null,

  socials: [
    { label: "GitHub", href: "https://github.com/PyThor97", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/almog-luzon/",
      icon: "linkedin",
    },
    { label: "Email", href: "mailto:almogluzon@gmail.com", icon: "mail" },
  ] satisfies SocialLink[],

  /** Quick numbers in the hero. Keep it to 3 — more reads as filler. */
  stats: [
    { value: "5+", label: { en: "Years coding", he: "שנות תכנות" } },
    { value: "15+", label: { en: "Projects shipped", he: "פרויקטים שהושקו" } },
    { value: "8+", label: { en: "Languages & stacks", he: "שפות וסטאקים" } },
  ] satisfies { value: string; label: Localized }[],
};

export const skillGroups: SkillGroup[] = [
  {
    title: { en: "Languages", he: "שפות" },
    items: ["TypeScript", "JavaScript", "Python", "C#", "Lua", "C++", "SQL", "Java"],
  },
  {
    title: { en: "Frontend", he: "צד לקוח" },
    items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Vite"],
  },
  {
    title: { en: "Backend & Data", he: "צד שרת ונתונים" },
    items: ["Node.js", "Express", "FastAPI", "PostgreSQL", "MongoDB", "MySQL", "REST APIs"],
  },
  {
    title: { en: "Tools & Platforms", he: "כלים ופלטפורמות" },
    items: ["Git", "Docker", "Linux", "Vercel", "Unity", "Arduino / ESP32", "CI/CD"],
  },
];

/**
 * Optional. Leave the array empty ([]) and the Experience section disappears.
 */
export const timeline: TimelineEntry[] = [
  {
    period: { en: "2023 — Present", he: "2023 — היום" },
    role: { en: "Founder & Lead Developer", he: "מייסד ומפתח ראשי" },
    org: { en: "PyThor Scripts", he: "PyThor Scripts" },
    description: {
      en: "Design and ship commercial multiplayer game scripts used on live servers, plus the documentation site and storefront around them.",
      he: "מעצב ומפתח סקריפטים מסחריים למשחקים מרובי משתתפים שרצים על שרתים חיים, יחד עם אתר התיעוד וחנות המוצרים סביבם.",
    },
  },
];

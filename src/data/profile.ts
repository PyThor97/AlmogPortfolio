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
    en: "Almog Luzon",
    he: "אלמוג לוזון",
  } satisfies Localized,

  /** Shown right under your name — one line, keep it sharp. */
  headline: {
    en: "Junior Software Engineer",
    he: "מפתח תוכנה ג'וניור",
  } satisfies Localized,

  /** The rotating/typed subtitle in the hero. */
  taglines: {
    en: [
      "Python & backend engineering",
      "Full-stack web development",
      "REST APIs & data-driven systems",
      "Teaching C# to the next batch",
    ],
    he: [
      "פייתון ופיתוח צד שרת",
      "פיתוח ווב פול-סטאק",
      "REST APIs ומערכות מונחות נתונים",
      "מלמד C# את הדור הבא",
    ],
  } satisfies Record<"en" | "he", string[]>,

  /** 2–4 sentences. This is the paragraph a recruiter actually reads. */
  bio: {
    en: [
      "I'm a Software Practical Engineer who builds production systems end to end — from the database and the API up to the interface people actually touch.",
      "I came to software the long way round, from intensive yeshiva studies. Along the way I wrote Python tooling for operational data analysis in IDF Unit 9900, and today I teach C# and problem-solving to students at a cyber education centre — which turns out to be the fastest way to find the holes in your own understanding.",
      "Most of what I know came from shipping real things rather than from tutorials. I'm focused on backend engineering, APIs and data-driven systems, and I'm looking for a role where I can keep building at that level.",
    ],
    he: [
      "אני הנדסאי תוכנה שבונה מערכות פרודקשן מקצה לקצה — מהמסד נתונים וה-API ועד הממשק שהמשתמש באמת נוגע בו.",
      "הגעתי לתוכנה בדרך הארוכה, מלימודי ישיבה אינטנסיביים. בדרך כתבתי כלים בפייתון לניתוח נתונים מבצעיים ביחידה 9900, והיום אני מלמד C# ופתרון בעיות בתלמידים במרכז לחינוך סייבר — מה שמתברר כדרך המהירה ביותר למצוא את החורים בהבנה של עצמך.",
      "רוב מה שאני יודע הגיע מלהוציא דברים אמיתיים לאוויר, לא ממדריכים. אני מתמקד בפיתוח צד שרת, ב-APIs ובמערכות מונחות נתונים, ומחפש תפקיד שבו אוכל להמשיך לבנות ברמה הזו.",
    ],
  } satisfies Record<"en" | "he", string[]>,

  location: {
    en: "Tiberias, Israel",
    he: "טבריה, ישראל",
  } satisfies Localized,

  email: "almogluzon@gmail.com",

  /** Set to null to hide the "Download CV" button. Put the PDF in /public. */
  resumeUrl: "/Almog_Luzon_Resume.pdf" as string | null,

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
    { value: "2016", label: { en: "Writing code since", he: "כותב קוד מאז" } },
    { value: "8", label: { en: "Projects shipped", he: "פרויקטים שהושקו" } },
    { value: "5", label: { en: "Languages", he: "שפות תכנות" } },
  ] satisfies { value: string; label: Localized }[],
};

/** Mirrors the CV, plus what the projects on this page actually demonstrate. */
export const skillGroups: SkillGroup[] = [
  {
    title: { en: "Programming", he: "תכנות" },
    items: [
      "Python",
      "C#",
      "JavaScript",
      "TypeScript",
      "Lua",
      "OOP",
      "Data Structures",
    ],
  },
  {
    title: { en: "Backend & Data", he: "צד שרת ונתונים" },
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "SQL",
      "MariaDB / MySQL",
      "MongoDB",
      "Google Sheets API",
      "Google OAuth",
      "JWT",
    ],
  },
  {
    title: { en: "Web", he: "ווב" },
    items: ["Next.js", "React", "Vite", "Tailwind CSS", "Socket.IO", "JSON"],
  },
  {
    title: { en: "Platforms & Tools", he: "פלטפורמות וכלים" },
    items: [
      "Unity",
      "Arduino",
      "Git",
      "GitHub",
      "Visual Studio",
      "VS Code",
      "Vercel",
      "Claude Code",
    ],
  },
];

/**
 * Optional. Leave the array empty ([]) and the Experience section disappears.
 */
export const timeline: TimelineEntry[] = [
  {
    period: { en: "2025 — Present", he: "2025 — היום" },
    role: { en: "Programming Instructor", he: "מדריך תכנות" },
    org: {
      en: "StartTech — Center for Cyber Education",
      he: "StartTech — המרכז לחינוך סייבר",
    },
    description: {
      en: "Teach C#, OOP and software problem-solving through hands-on projects. Review student code, explain the concepts behind the bug, and walk them through structured debugging rather than handing over the fix.",
      he: "מלמד C#, תכנות מונחה עצמים ופתרון בעיות בתוכנה דרך פרויקטים מעשיים. עובר על קוד של תלמידים, מסביר את העיקרון שמאחורי התקלה ומוביל אותם בתהליך דיבאג מסודר במקום למסור להם את התיקון.",
    },
  },
  {
    period: { en: "2023 — Present", he: "2023 — היום" },
    role: { en: "Founder & Lead Developer", he: "מייסד ומפתח ראשי" },
    org: { en: "PyThor Scripts", he: "PyThor Scripts" },
    description: {
      en: "Design and ship commercial multiplayer game scripts running on live servers, plus the documentation site and storefront around them.",
      he: "מעצב ומפתח סקריפטים מסחריים למשחקים מרובי משתתפים שרצים על שרתים חיים, יחד עם אתר התיעוד וחנות המוצרים סביבם.",
    },
  },
  {
    period: { en: "2022 — 2025", he: "2022 — 2025" },
    role: { en: "Software Practical Engineer Diploma", he: "דיפלומת הנדסאי תוכנה" },
    org: {
      en: "Kinneret Technological College",
      he: "המכללה הטכנולוגית כנרת",
    },
    description: {
      en: "C#, object-oriented programming, data structures and algorithms, databases, software engineering and system development.",
      he: "C#, תכנות מונחה עצמים, מבני נתונים ואלגוריתמים, מסדי נתונים, הנדסת תוכנה ופיתוח מערכות.",
    },
  },
  {
    period: { en: "2020 — 2022", he: "2020 — 2022" },
    role: { en: "IT Technician", he: "טכנאי מחשבים" },
    org: { en: "Luzon Israeli Center", he: "מרכז ישראלי לוזון" },
    description: {
      en: "Maintained computers, networks and software, diagnosed faults and supported end users.",
      he: "תחזוקת מחשבים, רשתות ותוכנה, אבחון תקלות ותמיכה במשתמשי קצה.",
    },
  },
  {
    period: { en: "2019 — 2020", he: "2019 — 2020" },
    role: { en: "GIS Operator", he: "מפעיל GIS" },
    org: { en: "Israel Electric Corporation", he: "חברת החשמל לישראל" },
    description: {
      en: "Maintained and processed GIS data for electrical infrastructure projects and supported operational teams with data-quality workflows.",
      he: "תחזוקה ועיבוד של נתוני GIS לפרויקטי תשתיות חשמל, ותמיכה בצוותים מבצעיים בתהליכי בקרת איכות נתונים.",
    },
  },
  {
    period: { en: "2016 — 2019", he: "2016 — 2019" },
    role: {
      en: "Geospatial Intelligence Systems Operator",
      he: "מפעיל מערכות מודיעין גיאוגרפי",
    },
    org: { en: "IDF — Unit 9900", he: 'צה"ל — יחידה 9900' },
    description: {
      en: "Operated GIS and geospatial intelligence systems, and wrote Python tooling that automated repetitive analysis over structured operational data.",
      he: "הפעלת מערכות GIS ומודיעין גיאוגרפי, וכתיבת כלים בפייתון שעשו אוטומציה לניתוחים חוזרים על נתונים מבצעיים מובנים.",
    },
  },
];

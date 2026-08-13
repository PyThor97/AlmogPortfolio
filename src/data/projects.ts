import type { Localized } from "@/i18n/config";

/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT ME — this is the whole projects section.
 *
 *  ⚠️  The entries below were seeded from folder names on your
 *      drive as a starting skeleton. Rewrite the descriptions in
 *      your own words before you send this site to anyone, and
 *      delete any project you don't want shown.
 *
 *  To add a project: copy any block, change the fields.
 *  To feature it at the top: `featured: true`.
 *  Order on the page = order in this array (featured ones first).
 * ─────────────────────────────────────────────────────────────
 */

export const categories = ["web", "games", "ai", "embedded", "tools"] as const;
export type Category = (typeof categories)[number];

export const categoryLabels: Record<Category, Localized> = {
  web: { en: "Web", he: "ווב" },
  games: { en: "Games", he: "משחקים" },
  ai: { en: "AI & Data", he: "AI ונתונים" },
  embedded: { en: "Embedded & IoT", he: "חומרה ו-IoT" },
  tools: { en: "Tools", he: "כלים" },
};

export type ProjectStatus = "live" | "wip" | "archived";

export type Project = {
  slug: string;
  title: string;
  tagline: Localized;
  description: Localized;
  /** 2–4 bullets. What you actually built / the hard part / the result. */
  highlights?: Localized[];
  tech: string[];
  category: Category;
  year: string;
  featured?: boolean;
  status?: ProjectStatus;
  links?: {
    github?: string;
    live?: string;
    docs?: string;
  };
  /** Path under /public, e.g. "/projects/quizquest.png". Falls back to a generated gradient. */
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "pythor-scripts",
    title: "PyThor Scripts",
    tagline: {
      en: "Commercial script suite for RedM multiplayer servers",
      he: "חבילת סקריפטים מסחרית לשרתי RedM מרובי משתתפים",
    },
    description: {
      en: "A collection of gameplay systems for RedM servers built on the VORPCore framework — minigames, a wild-horse taming system, an honor system and more. Written in Lua against the RDR3 native API, with a client/server split, persistent player state, and configuration files server owners can tune without touching code.",
      he: "אוסף מערכות גיימפליי לשרתי RedM המבוססות על פריימוורק VORPCore — מיני-משחקים, מערכת אילוף סוסי בר, מערכת כבוד ועוד. נכתב ב-Lua מול ה-API הנייטיבי של RDR3, עם הפרדת client/server, שמירת מצב שחקן מתמשכת וקבצי הגדרות שבעלי שרתים יכולים לכוונן בלי לגעת בקוד.",
    },
    highlights: [
      {
        en: "Client/server architecture with authoritative server-side validation to prevent cheating",
        he: "ארכיטקטורת client/server עם ולידציה סמכותית בצד השרת למניעת רמאות",
      },
      {
        en: "Persistent player progression backed by a SQL database",
        he: "התקדמות שחקן מתמשכת הנשמרת במסד נתונים SQL",
      },
      {
        en: "Sold and supported as a real product with paying server owners",
        he: "נמכר ונתמך כמוצר אמיתי מול בעלי שרתים משלמים",
      },
    ],
    tech: ["Lua", "RedM", "VORPCore", "SQL", "JavaScript"],
    category: "games",
    year: "2023—2026",
    featured: true,
    status: "live",
    links: {},
  },
  {
    slug: "pythor-forge-docs",
    title: "PyThor Forge — Docs",
    tagline: {
      en: "Documentation site for the PyThor script ecosystem",
      he: "אתר תיעוד לאקוסיסטם הסקריפטים של PyThor",
    },
    description: {
      en: "A searchable documentation portal covering installation, configuration and API reference for every PyThor script, so customers can self-serve instead of opening support tickets.",
      he: "פורטל תיעוד עם חיפוש המכסה התקנה, קונפיגורציה ותיעוד API לכל סקריפט של PyThor, כדי שלקוחות יוכלו לפתור בעצמם במקום לפתוח פניות תמיכה.",
    },
    highlights: [
      {
        en: "Content-driven architecture — docs are data, not hand-written pages",
        he: "ארכיטקטורה מונחית תוכן — התיעוד הוא דאטה, לא דפים כתובים ביד",
      },
      {
        en: "Cut repeat support questions by giving every config option a documented home",
        he: "צמצם שאלות תמיכה חוזרות בכך שכל אופציית קונפיגורציה קיבלה תיעוד",
      },
    ],
    tech: ["React", "TypeScript", "Vite", "Markdown"],
    category: "web",
    year: "2025",
    featured: true,
    status: "live",
    links: {},
  },
  {
    slug: "quizquest",
    title: "QuizQuest",
    tagline: {
      en: "Interactive quiz platform",
      he: "פלטפורמת חידונים אינטראקטיבית",
    },
    description: {
      en: "A quiz application where users play through question sets and get scored in real time. Covers the full loop: authoring questions, serving a session, tracking answers and presenting results.",
      he: "אפליקציית חידונים שבה משתמשים משחקים דרך מערכי שאלות ומקבלים ניקוד בזמן אמת. מכסה את המעגל המלא: יצירת שאלות, ניהול סשן, מעקב אחר תשובות והצגת תוצאות.",
    },
    tech: ["JavaScript", "React", "Node.js"],
    category: "web",
    year: "2024",
    featured: true,
    status: "live",
    links: {},
  },
  {
    slug: "hillel-connect",
    title: "HillelConnect / HillelHub",
    tagline: {
      en: "Community platform for students",
      he: "פלטפורמה קהילתית לסטודנטים",
    },
    description: {
      en: "A web platform connecting students to community events and resources, with user accounts, content management and a responsive interface built mobile-first.",
      he: "פלטפורמת ווב המחברת סטודנטים לאירועים ומשאבים קהילתיים, עם חשבונות משתמש, ניהול תוכן וממשק רספונסיבי שנבנה mobile-first.",
    },
    tech: ["React", "Node.js", "MongoDB"],
    category: "web",
    year: "2024",
    status: "wip",
    links: {},
  },
  {
    slug: "hasbara-bot",
    title: "hasbaraBot",
    tagline: {
      en: "Automation bot with a content pipeline",
      he: "בוט אוטומציה עם צינור תוכן",
    },
    description: {
      en: "A Python bot that automates a content workflow end to end — fetching source material, processing it, and publishing on a schedule without manual intervention.",
      he: "בוט בפייתון שמבצע אוטומציה מלאה לתהליך תוכן — משיכת חומר מקור, עיבוד ופרסום לפי לוח זמנים ללא התערבות ידנית.",
    },
    tech: ["Python", "APIs", "Automation"],
    category: "tools",
    year: "2025",
    status: "live",
    links: {},
  },
  {
    slug: "machine-learning",
    title: "Machine Learning Projects",
    tagline: {
      en: "Model training, evaluation and data pipelines",
      he: "אימון מודלים, הערכה וצינורות נתונים",
    },
    description: {
      en: "A set of applied ML projects: cleaning and exploring datasets, training models, and measuring what actually works instead of trusting the first accuracy number.",
      he: "אוסף פרויקטי ML יישומיים: ניקוי וחקירת מערכי נתונים, אימון מודלים ומדידה של מה שבאמת עובד במקום להאמין למספר הדיוק הראשון.",
    },
    tech: ["Python", "scikit-learn", "pandas", "NumPy", "Jupyter"],
    category: "ai",
    year: "2024",
    status: "archived",
    links: {},
  },
  {
    slug: "aquasense",
    title: "AquaSense",
    tagline: {
      en: "Sensor-driven water monitoring system",
      he: "מערכת ניטור מים מבוססת חיישנים",
    },
    description: {
      en: "An IoT project that reads water-quality sensors on a microcontroller, streams the readings, and surfaces them in a dashboard with alerting on out-of-range values.",
      he: "פרויקט IoT שקורא חיישני איכות מים על מיקרו-בקר, משדר את הקריאות ומציג אותן בדשבורד עם התראות על ערכים חורגים.",
    },
    tech: ["C++", "ESP32", "Sensors", "Python"],
    category: "embedded",
    year: "2024",
    status: "archived",
    links: {},
  },
  {
    slug: "escape-room-iot",
    title: "IoT Escape Room",
    tagline: {
      en: "Physical puzzle room wired to microcontrollers",
      he: "חדר בריחה פיזי המחובר למיקרו-בקרים",
    },
    description: {
      en: "A physical escape-room build where puzzles are driven by microcontrollers, sensors and actuators, coordinated by a central controller that tracks room state and unlocks stages in sequence.",
      he: "בניית חדר בריחה פיזי שבו החידות מונעות על ידי מיקרו-בקרים, חיישנים ומפעילים, בתיאום בקר מרכזי שעוקב אחר מצב החדר ופותח שלבים לפי סדר.",
    },
    tech: ["Arduino", "C++", "Electronics", "Python"],
    category: "embedded",
    year: "2024",
    status: "archived",
    links: {},
  },
  {
    slug: "dream-game",
    title: "DreamGame",
    tagline: {
      en: "2D action-RPG built in Unity",
      he: "משחק תפקידים אקשן דו-ממדי ב-Unity",
    },
    description: {
      en: "A 2D action-RPG with a hand-rolled state machine driving player and enemy behaviour, a stat and modifier system, ScriptableObject-based content authoring, and a save system.",
      he: "משחק תפקידים אקשן דו-ממדי עם מכונת מצבים שנכתבה מאפס המניעה התנהגות שחקן ואויבים, מערכת סטטים ומודיפיירים, יצירת תוכן מבוססת ScriptableObject ומערכת שמירה.",
    },
    highlights: [
      {
        en: "Custom state machine instead of an off-the-shelf asset — full control over transitions",
        he: "מכונת מצבים בהתאמה אישית במקום אסט מוכן — שליטה מלאה במעברים",
      },
      {
        en: "Data-driven content: new items, enemies and skills are assets, not code changes",
        he: "תוכן מונחה נתונים: פריטים, אויבים ויכולות חדשים הם אסטים ולא שינויי קוד",
      },
    ],
    tech: ["C#", "Unity", "Game Design"],
    category: "games",
    year: "2025",
    status: "wip",
    links: {},
  },
];

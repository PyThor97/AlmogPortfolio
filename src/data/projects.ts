import type { Localized } from "@/i18n/config";

/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT ME — this is the whole projects section.
 *
 *  Descriptions below were derived from each repo's actual
 *  dependencies, README and folder layout — not from guesswork.
 *  Still: read them once and make sure they match what you'd say
 *  in an interview.
 *
 *  `links.live` is what a click on the card opens. Where it's
 *  missing the card falls back to docs, then to the repo.
 *
 *  To add a project: copy any block, change the fields.
 *  To feature it at the top: `featured: true`.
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
    /** Opened when the card is clicked. Add these — a card with no live site is weaker. */
    github?: string;
    live?: string;
    docs?: string;
  };
  /** Path under /public, e.g. "/projects/quizquest.png". Falls back to a generated gradient. */
  image?: string;
};

const GH = "https://github.com/PyThor97";

export const projects: Project[] = [
  {
    slug: "kdam-magshimim",
    title: "Kdam Magshimim — Class Management",
    tagline: {
      en: "Role-based class management system for a national CS program",
      he: "מערכת ניהול כיתות מבוססת הרשאות לתוכנית ארצית",
    },
    description: {
      en: "A management system for the Kdam Magshimim program: instructors see their own class, coordinators see every class they own and write weekly feedback, admins see everything. Built on Next.js with Google OAuth for sign-in and Google Sheets as the datastore — one spreadsheet per class, coordinated through a central index sheet.",
      he: "מערכת ניהול לתוכנית קדם מגשימים: מדריך רואה רק את הכיתה שלו, רכז רואה את כל הכיתות שלו וכותב פידבק שבועי, ואדמין רואה הכל. בנוי ב-Next.js עם התחברות Google OAuth ו-Google Sheets כמסד הנתונים — קובץ לכל כיתה, מתואם דרך גיליון אינדקס מרכזי.",
    },
    highlights: [
      {
        en: "In active acquisition discussions with Magshimim for organisation-wide use",
        he: "נמצא בדיונים פעילים עם מגשימים לרכישה ולשימוש ארגוני רחב",
      },
      {
        en: "Four permission tiers enforced server-side, not just hidden in the UI",
        he: "ארבע רמות הרשאה שנאכפות בצד השרת, לא רק מוסתרות בממשק",
      },
      {
        en: "Attendance and progress tracking, plus automated email reminders on a schedule",
        he: "מעקב נוכחות והתקדמות, ותזכורות מייל אוטומטיות לפי לוח זמנים",
      },
    ],
    tech: ["Next.js", "TypeScript", "NextAuth", "Google Sheets API", "Tailwind CSS"],
    category: "web",
    year: "2026",
    featured: true,
    status: "live",
    links: {
      live: "https://kdam-magshimim-app.vercel.app",
      github: `${GH}/kdam_magshimim_app`,
    },
  },
  {
    slug: "hillel-hub",
    title: "Hillel Hub",
    tagline: {
      en: "Full-stack community platform for students",
      he: "פלטפורמה קהילתית פול-סטאק לסטודנטים",
    },
    description: {
      en: "A Hebrew-first community platform where students find events and resources. A React single-page client talks to an Express API over MySQL, with Google sign-in and JWT sessions kept in cookies. It ships as one deployable unit — in production the same Express process serves both the API and the built client, so there's a single service to host and a single origin to secure.",
      he: "פלטפורמה קהילתית בעברית שבה סטודנטים מוצאים אירועים ומשאבים. לקוח React בעמוד יחיד מדבר עם שרת Express מעל MySQL, עם התחברות Google וסשני JWT בעוגיות. נפרס כיחידה אחת — בפרודקשן אותו תהליך Express מגיש גם את ה-API וגם את הלקוח הבנוי, כך שיש שירות אחד לארח ומקור אחד לאבטח.",
    },
    highlights: [
      {
        en: "One deployable unit: Express serves the API and the built client from a single origin",
        he: "יחידת פריסה אחת: Express מגיש את ה-API ואת הלקוח הבנוי מאותו מקור",
      },
      {
        en: "Google OAuth verified server-side, with JWT sessions in HTTP-only cookies",
        he: "Google OAuth מאומת בצד השרת, עם סשני JWT בעוגיות HTTP-only",
      },
      {
        en: "Health endpoint reports both service and database status for monitoring",
        he: "נקודת קצה לבדיקת תקינות שמדווחת על מצב השירות והמסד לצורכי ניטור",
      },
    ],
    tech: [
      "React 19",
      "Express",
      "MySQL",
      "Google OAuth",
      "JWT",
      "Vite",
      "Railway",
    ],
    category: "web",
    year: "2026",
    featured: true,
    status: "live",
    links: {
      live: "https://hilelconnect-production.up.railway.app",
      github: `${GH}/HilelConnect`,
    },
  },
  {
    slug: "quizquest",
    title: "QuizQuest",
    tagline: {
      en: "Hebrew quiz game with live classroom play",
      he: "משחק חידונים בעברית עם משחק כיתתי בזמן אמת",
    },
    description: {
      en: "Play a solo quiz without an account, or join a teacher-hosted game using a room code. Teachers can create quizzes and use progress reports to identify topics that need review. Socket.IO synchronizes live games, while an Express API and MySQL handle sessions and scoring.",
      he: "אפשר לשחק לבד בלי חשבון, או להצטרף למשחק כיתתי באמצעות קוד חדר. מורים יכולים ליצור חידונים ולזהות בדוחות ההתקדמות נושאים שכדאי לחזור עליהם. Socket.IO מסנכרן את המשחקים בזמן אמת, ושרת Express עם MySQL מנהל סשנים וניקוד.",
    },
    highlights: [
      {
        en: "WebSocket game loop — scores and state propagate to every player instantly",
        he: "לולאת משחק על WebSocket — ניקוד ומצב מתפשטים לכל השחקנים מיידית",
      },
      {
        en: "Live classroom rooms with QR-code joining and score recovery after reconnecting",
        he: "הצטרפות למשחק כיתתי באמצעות QR ושחזור הניקוד לאחר ניתוק",
      },
      {
        en: "Hashed credentials, JWT sessions, and a versioned SQL schema with seed data",
        he: "סיסמאות מגובבות, סשני JWT, וסכמת SQL מגורסת עם נתוני זריעה",
      },
    ],
    tech: [
      "React",
      "Socket.IO",
      "Express",
      "MySQL",
      "Leaflet",
      "JWT",
      "Cloudinary",
      "Vite",
    ],
    category: "web",
    year: "2025",
    featured: true,
    status: "live",
    links: {
      live: "https://quizquest-game.up.railway.app/solo/start",
      github: `${GH}/QuizQuest`,
    },
  },
  {
    slug: "pythor-scripts",
    title: "PyThor Scripts",
    tagline: {
      en: "Commercial script suite for RedM multiplayer servers",
      he: "חבילת סקריפטים מסחרית לשרתי RedM מרובי משתתפים",
    },
    description: {
      en: "Gameplay systems for RedM servers built on the VORPCore framework — minigames, a wild-horse taming system, an honor system and more. Written in Lua against the RDR3 native API, with a client/server split, persistent player state and config files server owners can tune without touching code.",
      he: "מערכות גיימפליי לשרתי RedM מעל פריימוורק VORPCore — מיני-משחקים, מערכת אילוף סוסי בר, מערכת כבוד ועוד. נכתב ב-Lua מול ה-API הנייטיבי של RDR3, עם הפרדת client/server, שמירת מצב שחקן מתמשכת וקבצי הגדרות שבעלי שרתים מכווננים בלי לגעת בקוד.",
    },
    highlights: [
      {
        en: "Authoritative server-side validation — the client is never trusted",
        he: "ולידציה סמכותית בצד השרת — הלקוח לעולם לא נאמן",
      },
      {
        en: "Persistent player progression backed by SQL",
        he: "התקדמות שחקן מתמשכת מגובה SQL",
      },
      {
        en: "Sold and supported as a real product with paying server owners",
        he: "נמכר ונתמך כמוצר אמיתי מול בעלי שרתים משלמים",
      },
    ],
    tech: ["Lua", "RedM", "VORPCore", "SQL"],
    category: "games",
    year: "2023—2026",
    featured: true,
    status: "live",
    links: { live: "https://pythor-forge.tebex.io" },
  },
  {
    slug: "pythor-forge-docs",
    title: "PyThor's Forge — Docs",
    tagline: {
      en: "Documentation portal for the PyThor script ecosystem",
      he: "פורטל תיעוד לאקוסיסטם הסקריפטים של PyThor",
    },
    description: {
      en: "A documentation site covering installation, configuration and API reference for every PyThor script, so customers can self-serve instead of opening support tickets. Content lives as data and is rendered through a single set of routes, which means a new script is a data entry rather than a new page.",
      he: "אתר תיעוד המכסה התקנה, קונפיגורציה ותיעוד API לכל סקריפט של PyThor, כדי שלקוחות יפתרו בעצמם במקום לפתוח פניות תמיכה. התוכן חי כדאטה ומוצג דרך סט routes אחד — כך שסקריפט חדש הוא רשומת נתונים ולא דף חדש.",
    },
    tech: ["React", "Vite", "React Router", "Vercel"],
    category: "web",
    year: "2026",
    status: "live",
    links: {
      live: "https://py-thor-forge-docs-y7e4.vercel.app",
      github: `${GH}/PyThor-Forge-docs`,
    },
  },
  {
    slug: "outlaw-valley",
    title: "Outlaw Valley",
    tagline: {
      en: "Website for a RedM roleplay server",
      he: "אתר לשרת רולפליי ב-RedM",
    },
    description: {
      en: "The public-facing site for a RedM roleplay community — server information, rules and onboarding for new players, built as a fast single-page app with a period-appropriate visual style.",
      he: "האתר הציבורי של קהילת רולפליי ב-RedM — מידע על השרת, חוקים וקליטת שחקנים חדשים, בנוי כאפליקציית עמוד יחיד מהירה עם עיצוב שתואם את תקופת המשחק.",
    },
    tech: ["React", "Vite", "Tailwind CSS", "React Router"],
    category: "web",
    year: "2026",
    status: "live",
    links: {
      live: "https://outlaw-valley-website.vercel.app",
      github: `${GH}/Outlaw_Valley_website`,
    },
  },
  {
    slug: "speech-to-text",
    title: "Speech to Text",
    tagline: {
      en: "Offline desktop transcription with voice commands",
      he: "תמלול דיבור לא מקוון עם פקודות קוליות",
    },
    description: {
      en: "A Windows desktop app that transcribes speech in real time and recognises spoken commands that trigger actions. Everything runs locally — no cloud, no API key, no audio leaves the machine. It can transcribe the microphone or the computer's own output, reading straight off the sound card so a YouTube video or a Zoom call can be captured without a mic.",
      he: "אפליקציית דסקטופ ל-Windows שמתמללת דיבור בזמן אמת ומזהה פקודות קוליות שמפעילות פעולות. הכל רץ מקומית — בלי ענן, בלי API key, ובלי שהאודיו עוזב את המחשב. אפשר לתמלל את המיקרופון או את הסאונד של המחשב עצמו, בקריאה ישירה מכרטיס הקול, כך שסרטון ביוטיוב או שיחת זום נלכדים בלי מיקרופון.",
    },
    highlights: [
      {
        en: "Fully offline — a privacy guarantee, not a marketing line",
        he: "לא מקוון לחלוטין — הבטחת פרטיות, לא סיסמה שיווקית",
      },
      {
        en: "Captures system audio directly from the sound card, not through a loopback mic",
        he: "לוכד סאונד מערכת ישירות מכרטיס הקול, לא דרך מיקרופון לולאה",
      },
      {
        en: "Bilingual UI that flips language and layout direction instantly",
        he: "ממשק דו-לשוני שמחליף שפה וכיוון פריסה מיידית",
      },
    ],
    tech: ["Python", "Speech Recognition", "Audio Processing", "Desktop UI"],
    category: "tools",
    year: "2026",
    status: "live",
    links: { github: `${GH}/hasbaraBot` },
  },
  {
    slug: "kdam-magshimim-lib",
    title: "kMagshimimLib",
    tagline: {
      en: "Reusable .NET library with a playground project",
      he: "ספריית .NET לשימוש חוזר עם פרויקט ניסויים",
    },
    description: {
      en: "A C# class library packaged as a proper solution, with a separate playground project alongside it for exercising the API while developing — the library stays clean and the experiments stay out of it.",
      he: "ספריית מחלקות ב-C# ארוזה כ-solution מסודר, עם פרויקט playground נפרד לצידה להרצת ה-API תוך כדי פיתוח — הספרייה נשארת נקייה והניסויים נשארים מחוצה לה.",
    },
    tech: ["C#", ".NET"],
    category: "tools",
    year: "2026",
    status: "wip",
    links: { github: `${GH}/kdam_magshimim_lib` },
  },
];

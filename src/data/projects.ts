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
        en: "Four permission tiers enforced server-side, not just hidden in the UI",
        he: "ארבע רמות הרשאה שנאכפות בצד השרת, לא רק מוסתרות בממשק",
      },
      {
        en: "Google Sheets as the database — no DB to host, and staff can read the data directly",
        he: "Google Sheets כמסד נתונים — אין מה לתחזק, והצוות קורא את הנתונים ישירות",
      },
      {
        en: "Hebrew-first interface with full RTL support",
        he: "ממשק בעברית עם תמיכה מלאה ב-RTL",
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
    slug: "hillel-connect",
    title: "HillelConnect",
    tagline: {
      en: "Full-stack community platform, TypeScript end to end",
      he: "פלטפורמה קהילתית פול-סטאק, TypeScript מקצה לקצה",
    },
    description: {
      en: "A multilingual community platform built as a TypeScript monorepo — React client, Express API and a shared types package that keeps both sides honest. Authentication goes through Google OAuth with JWT sessions, the data layer runs on Prisma, and every request body is validated with Zod before it reaches the database.",
      he: "פלטפורמה קהילתית רב-לשונית שנבנתה כ-monorepo ב-TypeScript — לקוח React, שרת Express וחבילת טיפוסים משותפת ששומרת על שני הצדדים מסונכרנים. האימות דרך Google OAuth עם סשני JWT, שכבת הנתונים על Prisma, וכל גוף בקשה עובר ולידציה ב-Zod לפני שהוא מגיע למסד.",
    },
    highlights: [
      {
        en: "Shared types package means a schema change breaks the build, not production",
        he: "חבילת טיפוסים משותפת — שינוי סכמה שובר את הבילד, לא את הפרודקשן",
      },
      {
        en: "Zod validation and rate limiting on the API surface",
        he: "ולידציית Zod והגבלת קצב על שכבת ה-API",
      },
      {
        en: "i18next throughout, so the whole UI switches language at runtime",
        he: "i18next לאורך כל האפליקציה — כל הממשק מחליף שפה בזמן ריצה",
      },
    ],
    tech: [
      "TypeScript",
      "React 19",
      "Express",
      "Prisma",
      "Zod",
      "TanStack Query",
      "i18next",
      "Tailwind CSS",
    ],
    category: "web",
    year: "2026",
    featured: true,
    status: "wip",
    links: { github: `${GH}/HilelConnect` },
  },
  {
    slug: "quizquest",
    title: "QuizQuest",
    tagline: {
      en: "Real-time, location-based quiz game",
      he: "משחק חידון בזמן אמת מבוסס מיקום",
    },
    description: {
      en: "A quiz game where questions are tied to places on a map and players compete live. Socket.IO keeps every client in sync as answers come in, an Express API backed by MySQL handles sessions and scoring, and image uploads go through Cloudinary so the database stays lean.",
      he: "משחק חידון שבו שאלות קשורות למקומות על מפה ושחקנים מתחרים בזמן אמת. Socket.IO מסנכרן את כל הלקוחות תוך כדי שהתשובות נכנסות, שרת Express מעל MySQL מנהל סשנים וניקוד, והעלאות תמונות עוברות דרך Cloudinary כדי לשמור על מסד נתונים רזה.",
    },
    highlights: [
      {
        en: "WebSocket game loop — scores and state propagate to every player instantly",
        he: "לולאת משחק על WebSocket — ניקוד ומצב מתפשטים לכל השחקנים מיידית",
      },
      {
        en: "Interactive Leaflet map as the primary game surface",
        he: "מפת Leaflet אינטראקטיבית כמשטח המשחק המרכזי",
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
    year: "2026",
    featured: true,
    status: "live",
    links: { github: `${GH}/QuizQuest` },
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
    slug: "aquasense",
    title: "AquaSense",
    tagline: {
      en: "ESP-based water monitoring with an MQTT dashboard",
      he: "ניטור מים מבוסס ESP עם דשבורד MQTT",
    },
    description: {
      en: "An IoT system where an ESP microcontroller samples water sensors and publishes readings over MQTT. A web client subscribes through a WebSocket bridge and renders the stream live, so the hardware and the dashboard stay decoupled — the board doesn't know or care who is listening.",
      he: "מערכת IoT שבה מיקרו-בקר ESP דוגם חיישני מים ומפרסם קריאות ב-MQTT. לקוח ווב נרשם דרך גשר WebSocket ומציג את הזרם בזמן אמת, כך שהחומרה והדשבורד נשארים מנותקים — הבקר לא יודע ולא אכפת לו מי מאזין.",
    },
    highlights: [
      {
        en: "Pub/sub architecture — adding a second consumer needs no firmware change",
        he: "ארכיטקטורת pub/sub — הוספת צרכן שני לא דורשת שינוי בקושחה",
      },
    ],
    tech: ["ESP32", "C++", "MQTT", "WebSocket", "React"],
    category: "embedded",
    year: "2026",
    status: "archived",
    links: {},
  },
  {
    slug: "escape-room-iot",
    title: "IoT Escape Room",
    tagline: {
      en: "Physical puzzle room driven by two microcontrollers",
      he: "חדר בריחה פיזי המונע בשני מיקרו-בקרים",
    },
    description: {
      en: "A physical escape-room build split across two Arduino controllers: one owns the puzzles and their sensors, the other owns the lock. They coordinate over the network, so solving the puzzle sequence on one board is what physically releases the lock on the other.",
      he: "בניית חדר בריחה פיזי המחולקת לשני בקרי Arduino: אחד אחראי על החידות והחיישנים שלהן, השני אחראי על המנעול. הם מתואמים דרך הרשת, כך שפתרון רצף החידות בבקר אחד הוא מה שמשחרר פיזית את המנעול בשני.",
    },
    highlights: [
      {
        en: "Two-controller split keeps the lock logic isolated from puzzle state",
        he: "פיצול לשני בקרים מבודד את לוגיקת המנעול ממצב החידות",
      },
    ],
    tech: ["Arduino", "C++", "Sensors", "Networking"],
    category: "embedded",
    year: "2026",
    status: "archived",
    links: { github: `${GH}/IOT_Task_EscapeRoom` },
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
  {
    slug: "dream-game",
    title: "DreamGame",
    tagline: {
      en: "2D action-RPG built in Unity",
      he: "משחק תפקידים אקשן דו-ממדי ב-Unity",
    },
    description: {
      en: "A 2D action-RPG with a hand-rolled state machine driving player and enemy behaviour, a stat and modifier system, ScriptableObject-based content authoring, and a save system built on a common interface.",
      he: "משחק תפקידים אקשן דו-ממדי עם מכונת מצבים שנכתבה מאפס המניעה התנהגות שחקן ואויבים, מערכת סטטים ומודיפיירים, יצירת תוכן מבוססת ScriptableObject ומערכת שמירה מעל ממשק משותף.",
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
    year: "2026",
    status: "wip",
    links: {},
  },
];

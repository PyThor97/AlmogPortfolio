# Almog — Portfolio

אתר תיק עבודות אישי. Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · דו-לשוני EN/HE עם RTL מלא.

---

## הרצה

```bash
npm install
npm run dev
```

האתר יעלה על http://localhost:3000 ויפנה אוטומטית ל-`/en` או ל-`/he` לפי שפת הדפדפן.

```bash
npm run build   # בדיקת production build + טייפים
npm start       # הרצת ה-build
```

---

## מה עורכים ואיפה

כל התוכן נמצא בשני קבצים. **אין צורך לגעת ברכיבים.**

| רוצה לשנות | הקובץ |
|---|---|
| שם, כותרת, ביו, מייל, קישורים, סטטיסטיקות, כישורים, ניסיון | [src/data/profile.ts](src/data/profile.ts) |
| הפרויקטים המוצגים | [src/data/projects.ts](src/data/projects.ts) |
| טקסטים של הממשק (כפתורים, כותרות סעיפים) | [src/i18n/dictionaries.ts](src/i18n/dictionaries.ts) |
| צבעים, רקע, טיפוגרפיה | [src/app/globals.css](src/app/globals.css) |

כל שדה טקסט הוא דו-לשוני:

```ts
tagline: {
  en: "Commercial script suite for RedM servers",
  he: "חבילת סקריפטים מסחרית לשרתי RedM",
},
```

TypeScript ייכשל בבנייה אם שכחת אחת השפות — זו הכוונה.

### הוספת פרויקט

פתח את [src/data/projects.ts](src/data/projects.ts), העתק בלוק קיים ושנה:

```ts
{
  slug: "my-project",              // מזהה ייחודי
  title: "My Project",
  tagline: { en: "...", he: "..." },
  description: { en: "...", he: "..." },
  highlights: [                     // אופציונלי — 2-4 בולטים
    { en: "...", he: "..." },
  ],
  tech: ["TypeScript", "PostgreSQL"],
  category: "web",                  // web | games | ai | embedded | tools
  year: "2026",
  featured: true,                   // יוצג ראשון
  status: "live",                   // live | wip | archived
  links: {
    github: "https://github.com/...",
    live: "https://...",
    docs: "https://...",
  },
  image: "/projects/my-project.png", // אופציונלי — ראה למטה
},
```

**סדר התצוגה** = הסדר במערך, כשפרויקטים עם `featured: true` קופצים לראש.
**מסננים** נבנים אוטומטית מהקטגוריות שבפועל קיימות.

### תמונות פרויקטים

שים צילומי מסך ב-`public/projects/` והפנה אליהם ב-`image`. בלי `image`, הכרטיס
מייצר לבד גרדיאנט צבעוני יציב לפי ה-slug — נראה טוב, אבל צילום מסך אמיתי תמיד
משכנע יותר.

יחס מומלץ: **16:9** (לדוגמה 1280×720).

### קורות חיים

שים `almog-cv.pdf` בתיקיית `public/`. אם אתה לא רוצה כפתור הורדה — קבע
`resumeUrl: null` ב-[src/data/profile.ts](src/data/profile.ts).

---

## ⚠️ לפני ששולחים למגייס

הפרויקטים בקובץ `projects.ts` נוצרו כשלד לפי שמות תיקיות בדיסק. **תעבור עליהם
ותכתוב מחדש בעצמך** — במיוחד:

- [ ] תיאורים ובולטים — שיהיו מדויקים למה שבנית בפועל
- [ ] `tech` — רק מה שבאמת השתמשת בו
- [ ] `links` — כרגע ריקים; בלי לינק ל-GitHub או לאתר חי הכרטיס פחות משכנע
- [ ] `stats` ב-`profile.ts` — המספרים הם placeholder
- [ ] `socials` ב-`profile.ts` — הכתובות של GitHub ו-LinkedIn הן כלליות
- [ ] מחיקת פרויקטים שלא רלוונטיים

---

## פריסה ל-Vercel

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

ואז ב-[vercel.com/new](https://vercel.com/new): Import מה-GitHub → Deploy.
Vercel מזהה Next.js לבד, אין מה להגדיר. כל push ל-`main` יפרוס מחדש.

דומיין אישי מתחברים תחת Project → Settings → Domains.

---

## מבנה

```
src/
├─ app/
│  ├─ layout.tsx          root pass-through
│  ├─ page.tsx            הפניה ל-/en
│  ├─ not-found.tsx       404
│  ├─ globals.css         טוקנים, אנימציות, base
│  └─ [locale]/
│     ├─ layout.tsx       <html lang/dir>, פונטים, מטא, בוטסטראפ ערכת נושא
│     └─ page.tsx         הרכבת כל הסעיפים
├─ components/            Header, Hero, About, Skills, Projects, ...
├─ data/                  ← התוכן שלך
├─ i18n/                  locales + מילון
└─ proxy.ts               זיהוי שפה והפניה (מה שהיה middleware עד Next 16)
```

**ערכת נושא:** בהיר/כהה, נשמר ב-`localStorage`, ברירת מחדל לפי העדפת המערכת.
סקריפט inline ב-`<head>` מונע הבהוב בטעינה.

**RTL:** מנוהל דרך `dir` על `<html>` + מחלקות לוגיות של Tailwind
(`ps-*`, `me-*`, `start-*`). שמות טכנולוגיות ומיילים עטופים ב-`dir="ltr"`
כדי שלא יישברו בעברית.

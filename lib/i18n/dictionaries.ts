export type Locale = "en" | "km";

export const dictionaries = {
  en: {
    brand: "EduSys",
    tagline: "Unified Multi-Level School Management System",
    subtitle:
      "Enterprise digital governance from Nursery through University — powered by Laravel, MySQL, MinIO, and Next.js.",
    statusTitle: "System Readiness",
    apiConnected: "API Connected",
    apiOffline: "API Offline (Start Laravel on :8000)",
    checking: "Checking...",
    database: "MySQL Database",
    storage: "MinIO Object Storage",
    modulesLoaded: "Plug-and-Play Modules",
    tiersTitle: "5 Educational Tiers",
    getStarted: "Proceed to Onboarding",
    signIn: "Sign In",
    tiers: [
      {
        slug: "nursery",
        name: "Nursery School",
        desc: "Daily care logs, ratios, allergies & authorized pickup.",
      },
      {
        slug: "primary",
        name: "Primary School",
        desc: "Homeroom attendance, Gold Star merits & homework.",
      },
      {
        slug: "secondary",
        name: "Secondary School",
        desc: "Period timetables, substitutes, gradebooks & clubs.",
      },
      {
        slug: "high_school",
        name: "High School",
        desc: "STEM/Arts streams, national exam prep & CGPA.",
      },
      {
        slug: "university",
        name: "University",
        desc: "Faculties, credit registration, thesis & blockchain diplomas.",
      },
    ],
  },
  km: {
    brand: "EduSys",
    tagline: "ប្រព័ន្ធគ្រប់គ្រងសាលារៀនគ្រប់កម្រិត",
    subtitle:
      "វេទិកាឌីជីថលសម្រាប់គ្រប់គ្រងចាប់ពីសាលាមត្តេយ្យដល់សាកលវិទ្យាល័យ — បង្កើតឡើងដោយ Laravel, MySQL, MinIO និង Next.js។",
    statusTitle: "ស្ថានភាពប្រព័ន្ធ",
    apiConnected: "បានភ្ជាប់ API",
    apiOffline: "API មិនទាន់ដំណើរការ (ចាប់ផ្តើម Laravel លើ :8000)",
    checking: "កំពុងពិនិត្យ...",
    database: "មូលដ្ឋានទិន្នន័យ MySQL",
    storage: "ប្រព័ន្ធផ្ទុកឯកសារ MinIO",
    modulesLoaded: "ម៉ូឌុលប្រព័ន្ធសរុប",
    tiersTitle: "កម្រិតអប់រំទាំង ៥",
    getStarted: "ចាប់ផ្តើមរៀបចំសាលា",
    signIn: "ចូលប្រើប្រាស់",
    tiers: [
      {
        slug: "nursery",
        name: "សាលាមត្តេយ្យ",
        desc: "កំណត់ត្រាថែទាំប្រចាំថ្ងៃ អាហារ/គេង និងអ្នកទទួលដែលមានសិទ្ធិ។",
      },
      {
        slug: "primary",
        name: "បឋមសិក្សា",
        desc: "វត្តមានប្រចាំថ្ងៃ ផ្កាយមាសលើកទឹកចិត្ត និងកិច្ចការផ្ទះ។",
      },
      {
        slug: "secondary",
        name: "អនុវិទ្យាល័យ",
        desc: "កាលវិភាគម៉ោងសិក្សា គ្រូជំនួស ពិន្ទុ និងក្លឹបសិស្ស។",
      },
      {
        slug: "high_school",
        name: "វិទ្យាល័យ",
        desc: "ជំនាញវិទ្យាសាស្ត្រ/សង្គម ត្រៀមបាក់ឌុប និងគណនា GPA។",
      },
      {
        slug: "university",
        name: "សាកលវិទ្យាល័យ",
        desc: "មហាវិទ្យាល័យ ការចុះឈ្មោះក្រេឌីត និក្ខេបបទ និងសញ្ញាបត្រឌីជីថល។",
      },
    ],
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

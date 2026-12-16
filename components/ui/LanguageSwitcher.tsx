"use client";

import { motion } from "motion/react";
import { HiOutlineGlobeAlt } from "react-icons/hi2";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/90 p-1 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
      <HiOutlineGlobeAlt className="ml-2 h-4 w-4 text-slate-500" />
      {(["en", "km"] as const).map((lang) => {
        const active = locale === lang;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLocale(lang)}
            className={`relative rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              active
                ? "text-white"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            {active && (
              <motion.span
                layoutId="edusys-locale-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-blue-600"
              />
            )}
            <span className="relative z-10">{lang === "en" ? "EN" : "ខ្មែរ"}</span>
          </button>
        );
      })}
    </div>
  );
}

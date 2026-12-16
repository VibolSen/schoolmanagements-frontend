"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
  HiOutlineBuildingLibrary,
  HiOutlineCheckCircle,
  HiOutlineCircleStack,
  HiOutlineCloud,
  HiOutlineExclamationTriangle,
  HiOutlinePuzzlePiece,
  HiOutlineSparkles,
  HiOutlineUserGroup,
} from "react-icons/hi2";
import { api, type ApiResponse } from "@/lib/api";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

interface HealthData {
  app: string;
  version: string;
  services: {
    database: string;
    minio_s3: string;
  };
  catalog: {
    educational_levels: number;
    modules: number;
  };
}

const tierIcons = [
  HiOutlineSparkles,
  HiOutlineBookOpen,
  HiOutlineUserGroup,
  HiOutlineAcademicCap,
  HiOutlineBuildingLibrary,
];

export default function HomePage() {
  const { t } = useLanguage();
  const [health, setHealth] = useState<HealthData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<ApiResponse<HealthData>>("/health")
      .then((res) => setHealth(res.data.data))
      .catch(() => setHealth(null))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/30">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/25">
            <HiOutlineAcademicCap className="h-6 w-6" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {t.brand}
            </span>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              v1.0 Foundation
            </p>
          </div>
        </div>
        <LanguageSwitcher />
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-16 pt-6">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl border border-slate-200/80 bg-white/80 p-8 shadow-xl shadow-slate-200/40 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {t.tagline}
              </h1>
              <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-300">
                {t.subtitle}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
              {loading ? (
                <span className="text-slate-500">{t.checking}</span>
              ) : health ? (
                <>
                  <HiOutlineCheckCircle className="h-4 w-4 text-emerald-500" />
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {t.apiConnected}
                  </span>
                </>
              ) : (
                <>
                  <HiOutlineExclamationTriangle className="h-4 w-4 text-amber-500" />
                  <span className="text-amber-700 dark:text-amber-400">
                    {t.apiOffline}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
              <HiOutlineCircleStack className="h-6 w-6 text-blue-600" />
              <div>
                <p className="text-xs text-slate-500">{t.database}</p>
                <p className="text-sm font-semibold">
                  {health ? health.services.database.toUpperCase() : "MySQL 9.7"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
              <HiOutlineCloud className="h-6 w-6 text-indigo-600" />
              <div>
                <p className="text-xs text-slate-500">{t.storage}</p>
                <p className="text-sm font-semibold">
                  {health ? health.services.minio_s3.toUpperCase() : "MinIO S3"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
              <HiOutlinePuzzlePiece className="h-6 w-6 text-violet-600" />
              <div>
                <p className="text-xs text-slate-500">{t.modulesLoaded}</p>
                <p className="text-sm font-semibold">
                  {health ? `${health.catalog.modules} / 17` : "17 Modules"}
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold text-slate-800 dark:text-slate-200">
            {t.tiersTitle}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.tiers.map((tier, idx) => {
              const Icon = tierIcons[idx] ?? HiOutlineAcademicCap;
              return (
                <motion.div
                  key={tier.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.35 }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {tier.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                    {tier.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

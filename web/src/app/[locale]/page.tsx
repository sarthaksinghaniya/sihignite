import type { Metadata } from "next";
import { Box, CodeBracket, Globe, Router } from "@/components/icons/geist";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { Explorer } from "@/components/explorer";
import { FreshnessBanner } from "@/components/freshness-banner";
import { JsonLd } from "@/components/json-ld";
import { SearchBar } from "@/components/search-bar";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { StatsSection } from "@/components/stats-section";
import { routing } from "@/i18n/routing";
import { stats } from "@/lib/ps";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sih2026.vuce.in";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const path = (loc: string) => `${SITE_URL}/${loc}`;

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: path(locale),
      languages: Object.fromEntries(
        routing.locales.map((loc) => [loc, path(loc)]),
      ),
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: "SIH 2026 Problem Statements",
          description:
            "All 226 Smart India Hackathon 2026 problem statements with titles, descriptions, organizations, themes and deadlines.",
          url: "https://sih2026.vuce.in",
          creator: {
            "@type": "Organization",
            name: "Smart India Hackathon",
            url: "https://sih.gov.in",
          },
          license: "https://creativecommons.org/licenses/by/4.0/",
          distribution: [
            {
              "@type": "DataDownload",
              encodingFormat: "application/json",
              contentUrl:
                "https://github.com/sarthaksinghaniya/sih-2026-problem-statements/blob/main/data/sih2026_ps.json",
            },
            {
              "@type": "DataDownload",
              encodingFormat: "text/csv",
              contentUrl:
                "https://github.com/sarthaksinghaniya/sih-2026-problem-statements/blob/main/data/sih2026_ps.csv",
            },
          ],
          variableMeasured: [
            "ps_number",
            "title",
            "description",
            "organization",
            "category",
            "theme",
            "deadline",
          ],
        }}
      />

      <section className="relative flex min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden border-b border-border/80 bg-radial-glow py-8 sm:py-16">
        {/* Background Grid & Speed Telemetry Lines */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <div className="pointer-events-none absolute left-0 top-12 hidden h-px w-1/3 bg-gradient-to-r from-primary/80 via-primary/30 to-transparent lg:block" />
        <div className="pointer-events-none absolute right-0 top-24 hidden h-px w-1/4 bg-gradient-to-l from-ring/70 via-ring/20 to-transparent lg:block" />
        <div className="pointer-events-none absolute -right-20 bottom-6 hidden h-48 w-[420px] -skew-x-12 border-y border-border/40 dark:border-white/5 bg-gradient-to-r from-transparent via-primary/[0.04] to-transparent lg:block" />

        <div className="relative mx-auto my-auto flex w-full max-w-5xl flex-col items-center justify-center gap-5 sm:gap-6 px-4 text-center sm:px-6">
          {/* Release & Verification Capsule */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-border/80 dark:border-white/12 bg-card/90 dark:bg-white/[0.04] px-3.5 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-medium text-muted-foreground shadow-md backdrop-blur-2xl transition-all hover:border-border dark:hover:border-white/20">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-semibold text-foreground tracking-tight whitespace-nowrap">
              {t("hero.badgeLive")}
            </span>
            <span className="text-muted-foreground/40">•</span>
            <span className="text-muted-foreground whitespace-nowrap">{t("hero.badgeAll")}</span>
          </div>

          {/* Headline with Theme-Aware Typography */}
          <div className="space-y-3 max-w-3xl">
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-balance text-foreground leading-[1.15]">
              {t("hero.title")}
            </h1>
            <p className="mx-auto max-w-2xl text-xs sm:text-base md:text-lg text-muted-foreground font-normal leading-relaxed px-1">
              {t("hero.subtitle", {
                total: stats.total,
                software: stats.software,
                hardware: stats.hardware,
              })}
            </p>
          </div>

          {/* SearchBar */}
          <Suspense
            fallback={
              <div className="flex h-14 w-full max-w-2xl items-center justify-center rounded-2xl border border-border bg-card backdrop-blur-xl">
                <Spinner className="size-4 text-muted-foreground" />
              </div>
            }
          >
            <div className="w-full max-w-2xl px-0 sm:px-0">
              <SearchBar />
            </div>
          </Suspense>

          {/* High-Contrast Interactive Metric HUD Pills */}
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-2.5 pt-1 text-[11px] sm:text-xs w-full max-w-sm sm:max-w-none px-0 sm:px-0">
            <div className="group inline-flex items-center justify-center gap-2 rounded-xl border border-border/80 dark:border-slate-700/60 bg-card/90 dark:bg-slate-800/40 px-3 py-2 sm:px-3.5 font-medium shadow-md backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-border">
              <Box className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
              <span className="font-mono font-bold text-foreground">{stats.total}</span>
              <span className="text-muted-foreground font-medium">{t("hero.pillTotal")}</span>
            </div>

            <div className="group inline-flex items-center justify-center gap-2 rounded-xl border border-sky-500/40 bg-sky-500/10 px-3 py-2 sm:px-3.5 font-medium text-sky-600 dark:text-[#00d4ff] shadow-2xs backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/70 hover:bg-sky-500/20">
              <CodeBracket className="size-3.5 shrink-0 text-sky-600 dark:text-[#00d4ff]" />
              <span className="font-mono font-bold text-sky-600 dark:text-white">{stats.software}</span>
              <span className="font-semibold text-sky-600 dark:text-[#00d4ff]">{t("hero.pillSoftware")}</span>
            </div>

            <div className="group inline-flex items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 sm:px-3.5 font-medium text-amber-600 dark:text-[#ffb800] shadow-2xs backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/70 hover:bg-amber-500/20">
              <Router className="size-3.5 shrink-0 text-amber-600 dark:text-[#ffb800]" />
              <span className="font-mono font-bold text-amber-600 dark:text-white">{stats.hardware}</span>
              <span className="font-semibold text-amber-600 dark:text-[#ffb800]">{t("hero.pillHardware")}</span>
            </div>

            <div className="group inline-flex items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 sm:px-3.5 font-medium text-primary shadow-2xs backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-500/70 hover:bg-rose-500/20">
              <Globe className="size-3.5 shrink-0 text-primary" />
              <span className="font-mono font-bold text-primary dark:text-white">{stats.orgs.length}</span>
              <span className="font-semibold text-primary">{t("hero.pillOrgs")}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6">
        <FreshnessBanner />
      </div>

      <Suspense
        fallback={
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 px-4 py-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-48 rounded-xl border border-border" />
            ))}
          </div>
        }
      >
        <Explorer />
      </Suspense>

      <StatsSection />
    </>
  );
}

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

      <section className="relative overflow-hidden border-b border-white/10 bg-radial-glow py-16 sm:py-24">
        {/* Background Grid & F1 Speed Telemetry Lines */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <div className="pointer-events-none absolute left-0 top-12 hidden h-px w-1/3 bg-gradient-to-r from-primary/80 via-primary/30 to-transparent lg:block" />
        <div className="pointer-events-none absolute right-0 top-24 hidden h-px w-1/4 bg-gradient-to-l from-ring/70 via-ring/20 to-transparent lg:block" />
        <div className="pointer-events-none absolute -right-20 bottom-6 hidden h-48 w-[420px] -skew-x-12 border-y border-white/5 bg-gradient-to-r from-transparent via-primary/[0.04] to-transparent lg:block" />

        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-7 px-4 text-center sm:px-6">
          {/* Top F1 Race Control & TechNeekX Badge */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary shadow-[0_0_20px_rgba(255,45,61,0.2)] backdrop-blur-xl">
              <span className="size-1.5 rounded-full bg-primary animate-ping" />
              <span className="font-mono text-[10px] font-bold tracking-[0.16em]">TECHNEEKX // F1 RACE CONTROL</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ring/30 bg-ring/10 px-3.5 py-1 text-xs font-semibold text-ring shadow-[0_0_20px_rgba(0,212,255,0.18)] backdrop-blur-xl">
              <span className="size-1.5 rounded-full bg-ring" />
              <span className="font-mono text-[10px] font-bold tracking-[0.16em]">LIVE TELEMETRY</span>
            </div>
          </div>

          {/* Release & Verification Capsule */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl transition-all hover:border-white/20">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-semibold text-foreground tracking-tight">
              {t("hero.badgeLive")}
            </span>
            <span className="text-white/20">•</span>
            <span className="text-muted-foreground">{t("hero.badgeAll")}</span>
          </div>

          {/* Headline with Apple-grade Typography */}
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-balance bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
              {t("hero.title")}
            </h1>
            <p className="mx-auto max-w-2xl text-base sm:text-lg text-muted-foreground/90 font-normal leading-relaxed">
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
              <div className="flex h-14 w-full max-w-2xl items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl">
                <Spinner className="size-4 text-muted-foreground" />
              </div>
            }
          >
            <SearchBar />
          </Suspense>

          {/* Interactive Metric HUD Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 text-xs">
            <div className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 font-medium text-muted-foreground shadow-[0_4px_20px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] hover:text-foreground">
              <Box className="size-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="font-mono font-bold text-foreground">{stats.total}</span>
              <span className="text-muted-foreground/90">{t("hero.pillTotal")}</span>
            </div>

            <div className="group inline-flex items-center gap-2 rounded-xl border border-ring/25 bg-ring/[0.06] px-3.5 py-2 font-medium text-ring shadow-[0_4px_20px_rgba(0,212,255,0.08),inset_0_1px_0_rgba(0,212,255,0.15)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-ring/50 hover:bg-ring/[0.12] hover:shadow-[0_6px_24px_rgba(0,212,255,0.18)]">
              <CodeBracket className="size-3.5 text-ring" />
              <span className="font-mono font-bold text-foreground">{stats.software}</span>
              <span>{t("hero.pillSoftware")}</span>
            </div>

            <div className="group inline-flex items-center gap-2 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] px-3.5 py-2 font-medium text-amber-300 shadow-[0_4px_20px_rgba(251,191,36,0.08),inset_0_1px_0_rgba(251,191,36,0.15)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/50 hover:bg-amber-400/[0.12] hover:shadow-[0_6px_24px_rgba(251,191,36,0.18)]">
              <Router className="size-3.5 text-amber-300" />
              <span className="font-mono font-bold text-foreground">{stats.hardware}</span>
              <span>{t("hero.pillHardware")}</span>
            </div>

            <div className="group inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-primary/[0.06] px-3.5 py-2 font-medium text-primary shadow-[0_4px_20px_rgba(255,45,61,0.08),inset_0_1px_0_rgba(255,45,61,0.15)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/[0.12] hover:shadow-[0_6px_24px_rgba(255,45,61,0.2)]">
              <Globe className="size-3.5 text-primary" />
              <span className="font-mono font-bold text-foreground">{stats.orgs.length}</span>
              <span>{t("hero.pillOrgs")}</span>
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

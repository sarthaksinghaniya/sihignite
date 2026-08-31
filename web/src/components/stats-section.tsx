import { Box, ChartBarPeak, CodeBracket, Globe, Router } from "@/components/icons/geist";
import { getTranslations } from "next-intl/server";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { stats } from "@/lib/ps";

export async function StatsSection() {
  const t = await getTranslations("stats");
  return (
    <section aria-label="Statistics" className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
      <div className="flex items-center gap-2.5 mb-8">
        <div className="flex size-8 items-center justify-center rounded-lg border border-ring/40 bg-ring/10 text-ring shadow-[0_0_16px_rgba(0,212,255,0.2)]">
          <ChartBarPeak className="size-4" />
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-foreground">
            {t("title")}
          </h2>
          <p className="text-xs text-muted-foreground">Real-time database metrics & telemetry</p>
        </div>
        <span className="ml-auto hidden rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-primary shadow-[0_0_16px_rgba(255,45,61,0.2)] sm:inline-flex">
          BUILD. COMPETE. INNOVATE.
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-2xl border border-border/80 dark:border-white/12 bg-card/90 dark:bg-white/[0.03] backdrop-blur-2xl transition-all duration-300 shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)] hover:-translate-y-1 hover:border-ring/50 hover:shadow-xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-xs font-semibold text-foreground/80 dark:text-slate-300">
              {t("totalCard")}
              <Box className="size-4 text-muted-foreground" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-3xl font-extrabold text-primary dark:text-ring tracking-tight">{stats.total}</p>
            <p className="mt-1 text-xs text-muted-foreground font-medium">{t("totalSub")}</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-border/80 dark:border-white/12 bg-card/90 dark:bg-white/[0.03] backdrop-blur-2xl transition-all duration-300 shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)] hover:-translate-y-1 hover:border-ring/50 hover:shadow-xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-xs font-semibold text-foreground/80 dark:text-slate-300">
              {t("softwareCard")}
              <CodeBracket className="size-4 text-sky-600 dark:text-ring" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-3xl font-extrabold text-sky-600 dark:text-ring tracking-tight">{stats.software}</p>
            <p className="mt-1 text-xs text-muted-foreground font-medium">
              {t("softwareSub", { percent: ((stats.software / stats.total) * 100).toFixed(0) })}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-border/80 dark:border-white/12 bg-card/90 dark:bg-white/[0.03] backdrop-blur-2xl transition-all duration-300 shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)] hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-xs font-semibold text-foreground/80 dark:text-slate-300">
              {t("hardwareCard")}
              <Router className="size-4 text-amber-600 dark:text-[#ffb800]" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-3xl font-extrabold text-amber-600 dark:text-[#ffb800] tracking-tight">{stats.hardware}</p>
            <p className="mt-1 text-xs text-muted-foreground font-medium">
              {t("hardwareSub", { percent: ((stats.hardware / stats.total) * 100).toFixed(0) })}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-border/80 dark:border-white/12 bg-card/90 dark:bg-white/[0.03] backdrop-blur-2xl transition-all duration-300 shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)] hover:-translate-y-1 hover:border-rose-500/50 hover:shadow-xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-xs font-semibold text-foreground/80 dark:text-slate-300">
              {t("orgsCard")}
              <Globe className="size-4 text-primary" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-3xl font-extrabold text-primary tracking-tight">{stats.orgs.length}</p>
            <p className="mt-1 text-xs text-muted-foreground font-medium">{t("orgsSub")}</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="rounded-2xl border border-border/80 dark:border-white/12 bg-card/90 dark:bg-white/[0.03] backdrop-blur-2xl shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
          <CardHeader className="pb-3 border-b border-border/60 dark:border-white/10">
            <CardTitle className="text-sm font-bold flex items-center justify-between text-foreground">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary dark:bg-ring" />
                {t("themesCard")}
              </span>
              <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">{t("distribution")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3.5 pt-4">
            {stats.themes.slice(0, 8).map((t) => (
              <div key={t.name} className="flex items-center gap-3">
                <span className="w-48 truncate text-xs font-medium text-foreground/90 dark:text-slate-200">{t.name}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted dark:bg-white/10 ring-1 ring-border dark:ring-white/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 dark:from-ring dark:to-emerald-300 shadow-2xs transition-all duration-500"
                    style={{ width: `${(t.count / stats.themes[0].count) * 100}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-xs font-bold text-foreground/80 dark:text-slate-300">
                  {t.count}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-border/80 dark:border-white/12 bg-card/90 dark:bg-white/[0.03] backdrop-blur-2xl shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
          <CardHeader className="pb-3 border-b border-border/60 dark:border-white/10">
            <CardTitle className="text-sm font-bold flex items-center justify-between text-foreground">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" />
                {t("orgsCard2")}
              </span>
              <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">{t("count")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3.5 pt-4">
            {stats.orgs.slice(0, 8).map((o) => (
              <div key={o.name} className="flex items-center gap-3">
                <span className="w-48 truncate text-xs font-medium text-foreground/90 dark:text-slate-200">{o.name}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted dark:bg-white/10 ring-1 ring-border dark:ring-white/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-amber-400 shadow-2xs transition-all duration-500"
                    style={{ width: `${(o.count / stats.orgs[0].count) * 100}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-xs font-bold text-foreground/80 dark:text-slate-300">
                  {o.count}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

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
        <Card className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-ring/40 hover:shadow-[0_16px_36px_rgba(0,0,0,0.4),0_0_24px_rgba(0,212,255,0.1)]">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
              {t("totalCard")}
              <Box className="size-4 text-muted-foreground" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-3xl font-extrabold text-ring tracking-tight">{stats.total}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t("totalSub")}</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-ring/40 hover:shadow-[0_16px_36px_rgba(0,0,0,0.4),0_0_24px_rgba(0,212,255,0.1)]">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
              {t("softwareCard")}
              <CodeBracket className="size-4 text-ring" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-3xl font-extrabold text-ring tracking-tight">{stats.software}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("softwareSub", { percent: ((stats.software / stats.total) * 100).toFixed(0) })}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:shadow-[0_16px_36px_rgba(0,0,0,0.4),0_0_24px_rgba(251,191,36,0.1)]">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
              {t("hardwareCard")}
              <Router className="size-4 text-amber-300" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-3xl font-extrabold text-amber-300 tracking-tight">{stats.hardware}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("hardwareSub", { percent: ((stats.hardware / stats.total) * 100).toFixed(0) })}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_16px_36px_rgba(0,0,0,0.4),0_0_24px_rgba(255,45,61,0.15)]">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
              {t("orgsCard")}
              <Globe className="size-4 text-primary" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-3xl font-extrabold text-primary tracking-tight">{stats.orgs.length}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t("orgsSub")}</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-lg">
          <CardHeader className="pb-3 border-b border-white/10">
            <CardTitle className="text-sm font-bold flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-ring" />
                {t("themesCard")}
              </span>
              <span className="font-mono text-[10px] text-muted-foreground/80 uppercase tracking-wider">{t("distribution")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3.5 pt-4">
            {stats.themes.slice(0, 8).map((t) => (
              <div key={t.name} className="flex items-center gap-3">
                <span className="w-48 truncate text-xs font-medium text-foreground/90">{t.name}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5 ring-1 ring-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-ring to-emerald-300 shadow-[0_0_12px_rgba(0,212,255,0.4)] transition-all duration-500"
                    style={{ width: `${(t.count / stats.themes[0].count) * 100}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-xs font-bold text-muted-foreground">
                  {t.count}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-lg">
          <CardHeader className="pb-3 border-b border-white/10">
            <CardTitle className="text-sm font-bold flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" />
                {t("orgsCard2")}
              </span>
              <span className="font-mono text-[10px] text-muted-foreground/80 uppercase tracking-wider">{t("count")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3.5 pt-4">
            {stats.orgs.slice(0, 8).map((o) => (
              <div key={o.name} className="flex items-center gap-3">
                <span className="w-48 truncate text-xs font-medium text-foreground/90">{o.name}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5 ring-1 ring-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-amber-300 shadow-[0_0_12px_rgba(255,45,61,0.35)] transition-all duration-500"
                    style={{ width: `${(o.count / stats.orgs[0].count) * 100}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-xs font-bold text-muted-foreground">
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

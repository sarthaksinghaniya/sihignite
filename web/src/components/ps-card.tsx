"use client";

import { Database, External, Flag, Globe } from "@/components/icons/geist";
import { useTranslations } from "next-intl";
import { useMemo } from "react";

import { Link } from "@/i18n/navigation";

import { DeadlineCountdown } from "@/components/deadline-countdown";
import { Highlight, markQuery } from "@/components/highlight";
import { ShortlistButton } from "@/components/shortlist-button";
import { Card, CardContent } from "@/components/ui/card";
import { descriptionExcerpt, type ProblemStatement } from "@/lib/ps";

export function PsCard({
  ps,
  query = "",
  variant = "grid",
}: {
  ps: ProblemStatement;
  query?: string;
  variant?: "grid" | "list";
}) {
  const title = useMemo(() => markQuery(ps.title, query), [ps.title, query]);
  const excerpt = useMemo(
    () => markQuery(descriptionExcerpt(ps, variant === "list" ? 260 : 180), query),
    [ps, query, variant],
  );

  const isSoftware = ps.category === "Software";
  const t = useTranslations("card");

  const cardClass =
    "group relative overflow-hidden rounded-2xl border border-border/80 dark:border-white/12 bg-card/90 dark:bg-white/[0.03] backdrop-blur-2xl transition-all duration-300 shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-[2px] before:bg-gradient-to-r before:from-primary/80 before:via-ring/50 before:to-transparent hover:-translate-y-1 hover:border-ring/50 hover:shadow-xl hover:dark:shadow-[0_20px_48px_rgba(0,0,0,0.5),0_0_30px_rgba(0,212,255,0.15)]" +
    (variant === "grid" ? " flex h-full flex-col" : "");

  const categoryPill = (
    <span
      className={
        isSoftware
          ? "inline-flex items-center rounded-lg border border-sky-500/40 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-600 dark:text-ring shadow-2xs backdrop-blur-xs"
          : "inline-flex items-center rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-600 dark:text-[#ffb800] shadow-2xs backdrop-blur-xs"
      }
    >
      {ps.category}
    </span>
  );

  const themeTag = (
    <span className="inline-flex items-center gap-1 rounded-lg border border-border/80 dark:border-white/15 bg-muted/60 dark:bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-foreground/80 dark:text-slate-200 transition-colors group-hover:border-ring/40 group-hover:text-primary dark:group-hover:text-white">
      <Flag className="size-3 text-muted-foreground dark:text-slate-300 shrink-0" />
      <span className="truncate max-w-[150px] sm:max-w-[180px]">{ps.theme}</span>
    </span>
  );

  const datasetTag =
    ps.dataset_link.trim() ? (
      <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-600 dark:text-emerald-400 shadow-2xs">
        <Database className="size-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
        Dataset
      </span>
    ) : null;

  const actions = (
    <div className="flex items-center gap-1 shrink-0">
      <div onClick={(e) => e.preventDefault()}>
        <ShortlistButton psNumber={ps.ps_number} variant="outline" size="icon" />
      </div>
    </div>
  );

  if (variant === "list") {
    return (
      <Card className={cardClass}>
        <Link href={`/ps/${ps.ps_number}`} className="flex h-full flex-col">
          <CardContent className="flex flex-1 items-start gap-4 p-5">
            <div className="flex min-w-0 flex-1 flex-col gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-md border border-primary/50 bg-primary/10 dark:bg-primary/20 px-2 py-0.5 font-mono text-[11px] font-bold text-primary dark:text-white shadow-2xs">
                  {ps.ps_number}
                </span>
                {categoryPill}
                {themeTag}
                {datasetTag}
              </div>

              <h3 className="line-clamp-2 text-heading-16 text-foreground dark:text-white font-bold transition-colors group-hover:text-ring flex items-start justify-between gap-2">
                <span>
                  <Highlight text={title} />
                </span>
                <External className="size-4 shrink-0 text-muted-foreground dark:text-slate-400 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </h3>

              <p className="line-clamp-2 text-copy-14 text-muted-foreground dark:text-slate-300">
                <Highlight text={excerpt} />
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-label-12 text-muted-foreground dark:text-slate-300">
                <span className="flex items-center gap-1.5 truncate max-w-[280px]" title={ps.org}>
                  <Globe className="size-3.5 shrink-0 text-muted-foreground dark:text-slate-400" />
                  <span className="truncate text-foreground/90 dark:text-slate-200 font-medium">{ps.org}</span>
                </span>
                <span className="shrink-0 font-mono text-[11px] text-muted-foreground dark:text-slate-300">
                  {t("deadline", { deadline: ps.deadline })}
                </span>
                {ps.ideas && (
                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground dark:text-slate-300">{t("ideas", { ideas: ps.ideas })}</span>
                )}
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-2.5">
              <DeadlineCountdown ps={ps} />
              {actions}
            </div>
          </CardContent>
        </Link>
      </Card>
    );
  }

  return (
    <Card className={cardClass}>
      <Link href={`/ps/${ps.ps_number}`} className="flex h-full flex-col">
        <CardContent className="flex flex-1 flex-col justify-between gap-4 p-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-md border border-primary/50 bg-primary/10 dark:bg-primary/20 px-2 py-0.5 font-mono text-[11px] font-bold text-primary dark:text-white shadow-2xs">
                {ps.ps_number}
              </span>
              <div className="flex items-center gap-1.5">
                <DeadlineCountdown ps={ps} />
                {actions}
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="line-clamp-2 text-heading-16 text-foreground dark:text-white font-bold transition-colors group-hover:text-ring flex items-start justify-between gap-2 leading-snug">
                <span>
                  <Highlight text={title} />
                </span>
                <External className="size-4 shrink-0 text-muted-foreground dark:text-slate-400 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </h3>

              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {categoryPill}
                {themeTag}
                {datasetTag}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-border/60 dark:border-white/10 pt-3 text-xs text-muted-foreground dark:text-slate-300">
            <span
              className="flex items-center gap-1.5 min-w-0 flex-1 text-foreground/90 dark:text-slate-200 group-hover:text-primary dark:group-hover:text-white transition-colors"
              title={ps.org}
            >
              <Globe className="size-3.5 shrink-0 text-muted-foreground dark:text-slate-400" />
              <span className="truncate text-[12px] font-medium">{ps.org}</span>
            </span>
            <span className="shrink-0 font-mono text-[11px] text-muted-foreground dark:text-slate-300 font-semibold">{ps.deadline}</span>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}

"use client";

import { Clock } from "@/components/icons/geist";
import { useTranslations } from "next-intl";

import { Skeleton } from "@/components/ui/skeleton";
import { useMounted } from "@/hooks/use-local-storage";
import { daysUntil, type ProblemStatement } from "@/lib/ps";

export function DeadlineCountdown({ ps }: { ps: ProblemStatement }) {
  const mounted = useMounted();
  const t = useTranslations("countdown");

  if (!mounted) {
    return <Skeleton className="h-6 w-24 rounded-full shrink-0" />;
  }

  const date = ps.deadline_date ? new Date(ps.deadline_date + "T00:00:00") : null;
  if (!date) return null;

  const days = daysUntil(date);
  let label = t("dueToday");
  let colorStyle =
    "border-emerald-500/40 bg-emerald-500/10 text-emerald-400 font-bold shadow-[0_0_12px_rgba(52,211,153,0.2)]";
  if (days > 0) {
    label = days === 1 ? t("dueTomorrow") : t("dueIn", { days });
    if (days <= 15) {
      colorStyle =
        "border-rose-500/40 bg-rose-500/10 text-rose-400 font-bold shadow-[0_0_12px_rgba(244,63,94,0.2)]";
    } else if (days <= 45) {
      colorStyle =
        "border-[#ffb800]/40 bg-[#ffb800]/10 text-[#ffb800] font-bold shadow-[0_0_12px_rgba(255,184,0,0.2)]";
    }
  } else if (days < 0) {
    label = t("passed");
    colorStyle =
      "border-slate-700/60 bg-slate-800/50 text-slate-300 font-bold";
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[11px] font-semibold tracking-tight whitespace-nowrap shrink-0 ${colorStyle}`}
    >
      <Clock className="size-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

import { Information } from "@/components/icons/geist";
import { getTranslations } from "next-intl/server";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { problemStatements } from "@/lib/ps";

export async function FreshnessBanner() {
  const t = await getTranslations("banner");
  const scraped = problemStatements[0]?.scraped_at;
  if (!scraped) return null;
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
      <Alert className="rounded-2xl border border-amber-500/40 bg-amber-500/[0.08] p-4 shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl transition-all">
        <Information className="size-4.5 text-amber-600 dark:text-[#ffb800] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <AlertTitle className="font-bold text-xs sm:text-sm flex flex-wrap items-center gap-2 tracking-tight text-foreground">
            <span>{t("title")}</span>
            <span className="rounded-lg border border-amber-500/50 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-600 dark:text-[#ffb800]">
              {scraped}
            </span>
          </AlertTitle>
          <AlertDescription className="text-xs text-muted-foreground dark:text-slate-300 leading-relaxed">
            {t("desc")}
          </AlertDescription>
        </div>
      </Alert>
    </div>
  );
}

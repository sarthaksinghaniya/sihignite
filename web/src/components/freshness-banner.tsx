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
      <Alert className="rounded-2xl border border-amber-400/25 bg-amber-400/[0.05] p-4 text-foreground shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(251,191,36,0.15)] backdrop-blur-xl transition-all">
        <Information className="size-4.5 text-amber-300 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <AlertTitle className="font-semibold text-xs sm:text-sm flex items-center gap-2 tracking-tight text-foreground">
            <span>{t("title")}</span>
            <span className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
              {scraped}
            </span>
          </AlertTitle>
          <AlertDescription className="text-xs text-muted-foreground/90 leading-relaxed">
            {t("desc")}
          </AlertDescription>
        </div>
      </Alert>
    </div>
  );
}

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
      <Alert className="rounded-md border-amber-400/35 bg-amber-400/10 text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.04)] backdrop-blur-xs">
        <Information className="size-4 text-amber-300 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <AlertTitle className="font-semibold text-xs flex items-center gap-2">
            <span>{t("title")}</span>
            <span className="rounded-md border border-amber-400/35 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
              {scraped}
            </span>
          </AlertTitle>
          <AlertDescription className="text-xs text-muted-foreground leading-relaxed">
            {t("desc")}
          </AlertDescription>
        </div>
      </Alert>
    </div>
  );
}

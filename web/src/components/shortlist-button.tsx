"use client";

import { Star } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useShortlist } from "@/hooks/use-shortlist";
import { cn } from "@/lib/utils";

export function ShortlistButton({
  psNumber,
  variant = "ghost",
  size = "icon",
}: {
  psNumber: string;
  variant?: "ghost" | "outline" | "secondary";
  size?: "icon" | "sm";
}) {
  const { isShortlisted, toggle } = useShortlist();
  const active = isShortlisted(psNumber);
  const t = useTranslations("shortlistBtn");

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant={active ? "secondary" : variant}
            size={size}
            className={cn(
              "shrink-0 transition-all duration-150 rounded-xl",
              size === "icon"
                ? "size-8 p-0 border border-border/80 dark:border-white/12 bg-card/80 dark:bg-white/[0.04]"
                : "h-9 px-3 gap-1.5 text-xs font-semibold border border-border/80 dark:border-white/12 bg-card/80 dark:bg-white/[0.04]",
              active
                ? "border-amber-400/50 bg-amber-400/15 text-amber-500 font-bold hover:bg-amber-400/25"
                : "text-foreground hover:bg-accent hover:text-foreground",
            )}
            aria-label={active ? t("remove") : t("add")}
            aria-pressed={active}
            onClick={(e: React.MouseEvent) => {
              e.preventDefault();
              e.stopPropagation();
              toggle(psNumber);
            }}
          >
            <Star
              className={cn(
                "size-3.5 transition-transform duration-150",
                active && "scale-110 fill-current",
              )}
            />
            {size === "sm" && (active ? t("remove") : t("add"))}
          </Button>
        }
      />
      <TooltipContent>{active ? t("remove") : t("add")}</TooltipContent>
    </Tooltip>
  );
}

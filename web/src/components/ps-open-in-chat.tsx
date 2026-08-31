"use client";

import { ChevronDown, CursorClick } from "@/components/icons/geist";
import { useTranslations } from "next-intl";

import {
  OpenIn,
  OpenInChatGPT,
  OpenInClaude,
  OpenInContent,
  OpenInCursor,
  OpenInLabel,
  OpenInScira,
  OpenInSeparator,
  OpenInT3,
  OpenInv0,
} from "@/components/ai-elements/open-in-chat";
import { Button } from "@/components/ui/button";
import {
  DropdownMenuGroup,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { psChatPrompt, type ProblemStatement } from "@/lib/ps";

export function PsOpenInChat({
  ps,
  size = "sm",
  className,
}: {
  ps: ProblemStatement;
  size?: "sm" | "icon";
  className?: string;
}) {
  const t = useTranslations("openInChat");
  const query = psChatPrompt(ps);

  return (
    <OpenIn query={query}>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size={size === "icon" ? "icon" : "sm"}
            className={cn(
              size === "icon"
                ? "size-8 p-0 border border-border/80 dark:border-white/12 bg-card/80 dark:bg-white/[0.04] text-foreground shrink-0 rounded-xl"
                : "h-9 px-3 gap-1.5 text-xs font-semibold border border-border/80 dark:border-white/12 bg-card/80 dark:bg-white/[0.04] text-foreground hover:bg-accent hover:text-foreground rounded-xl",
              className,
            )}
            aria-label={t("aria")}
          >
            {size === "icon" ? (
              <CursorClick className="size-3.5" />
            ) : (
              <>
                <CursorClick className="size-3.5" />
                {t("label")}
                <ChevronDown className="size-3.5" />
              </>
            )}
          </Button>
        }
      />
      <OpenInContent>
        <DropdownMenuGroup>
          <OpenInLabel>{t("menuLabel")}</OpenInLabel>
          <OpenInSeparator />
          <OpenInChatGPT />
          <OpenInClaude />
          <OpenInCursor />
          <OpenInScira />
          <OpenInT3 />
          <OpenInv0 />
        </DropdownMenuGroup>
      </OpenInContent>
    </OpenIn>
  );
}

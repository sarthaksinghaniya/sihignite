"use client";

import { MagnifyingGlass, Star } from "@/components/icons/geist";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/kbd";
import { ThemeToggle } from "@/components/theme-toggle";
import { useShortlist } from "@/hooks/use-shortlist";
import { useMounted } from "@/hooks/use-local-storage";
import { Link } from "@/i18n/navigation";

export function SiteHeader({ onOpenCommand }: { onOpenCommand: () => void }) {
  const { shortlisted } = useShortlist();
  const mounted = useMounted();
  const t = useTranslations("header");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/80 shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ring/40 to-transparent" />
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between gap-2 sm:gap-3 px-3 sm:px-6">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 sm:gap-3 font-medium text-foreground transition-all hover:opacity-95"
        >
          <div className="flex size-8 sm:size-9.5 shrink-0 items-center justify-center rounded-xl border border-primary/50 bg-primary/10 dark:bg-primary/20 font-mono text-[11px] sm:text-xs font-black text-primary shadow-[0_0_20px_rgba(255,45,61,0.25)] transition-transform group-hover:scale-105">
            TX
          </div>
          <div className="flex min-w-0 flex-col justify-center leading-tight">
            <span className="truncate font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-primary">
              TECHNEEKX
            </span>
            <span className="truncate text-xs font-extrabold tracking-tight text-foreground max-w-[130px] min-[380px]:max-w-[170px] min-[480px]:max-w-[240px] sm:max-w-none sm:text-base">
              {t("brand")}
            </span>
          </div>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <Button
            variant="outline"
            size="sm"
            className="hidden h-9 w-64 justify-between rounded-xl border-border/80 dark:border-white/10 bg-card/80 dark:bg-white/[0.04] px-3 font-sans text-xs text-muted-foreground hover:border-ring/40 hover:bg-accent hover:text-foreground shadow-2xs backdrop-blur-md md:flex"
            onClick={onOpenCommand}
          >
            <span className="flex items-center gap-2">
              <MagnifyingGlass className="size-3.5 text-muted-foreground" />
              {t("search")}
            </span>
            <Kbd className="pt-1 pointer-events-none hidden size-5 items-center justify-center rounded-md border border-border dark:border-white/10 bg-muted dark:bg-white/10 font-mono text-[10px] shadow-2xs sm:flex text-foreground">
              ⌘
            </Kbd>
          </Button>

          <Button
            variant="outline"
            size="icon-sm"
            className="rounded-xl border-border/80 dark:border-white/10 bg-card/80 dark:bg-white/[0.04] md:hidden"
            aria-label={t("search")}
            onClick={onOpenCommand}
          >
            <MagnifyingGlass className="size-4" />
          </Button>

          <Link href="/shortlist" aria-label={t("shortlist")}>
            <Button
              variant="outline"
              size="sm"
              className="relative h-9 gap-1.5 rounded-xl border-border/80 dark:border-white/10 bg-card/80 dark:bg-white/[0.04] px-2.5 sm:px-3 text-xs font-semibold hover:border-amber-400/40 hover:bg-accent transition-all shadow-2xs backdrop-blur-md text-foreground"
            >
              <Star className="size-3.5 text-amber-500" />
              <span className="hidden sm:inline">{t("shortlist")}</span>
              {mounted && shortlisted.size > 0 ? (
                <span className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1.5 font-mono text-[10px] font-bold text-white shadow-[0_0_10px_rgba(255,45,61,0.6)]">
                  {shortlisted.size}
                </span>
              ) : null}
            </Button>
          </Link>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

"use client";

import { MagnifyingGlass, Star } from "@/components/icons/geist";
import { useTranslations } from "next-intl";

import { LocaleSwitcher } from "@/components/locale-switcher";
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
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/88 shadow-[0_1px_0_rgb(255_255_255/0.04),0_16px_42px_rgb(0_0_0/0.22)] backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ring/45 to-transparent" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 font-medium text-foreground transition-opacity hover:opacity-95"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-primary/55 bg-primary/12 font-mono text-[11px] font-black text-primary shadow-[0_0_24px_rgb(255_45_61/0.18)]">
            TX
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
              TECHNEEKX
            </span>
            <span className="mt-1 flex min-w-0 items-center gap-2">
              <span className="truncate text-heading-14">{t("brand")}</span>
              <span className="hidden text-muted-foreground sm:inline">/</span>
              <span className="hidden text-label-13 text-muted-foreground sm:inline">
                {t("brandSub")}
              </span>
            </span>
          </span>
          <Badge
            variant="outline"
            className="hidden border-ring/35 bg-ring/8 font-mono text-[10px] text-ring sm:inline-flex"
          >
            {t("version")}
          </Badge>
        </Link>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="hidden h-9 w-64 justify-between rounded-md border-border/80 bg-muted/40 px-3 font-mono text-xs text-muted-foreground hover:border-ring/45 hover:bg-muted hover:text-foreground md:flex"
            onClick={onOpenCommand}
          >
            <span className="flex items-center gap-2">
              <MagnifyingGlass className="size-3.5 text-muted-foreground" />
              {t("search")}
            </span>
            <Kbd className="pointer-events-none hidden size-5 items-center justify-center shadow-2xs sm:flex">
              ⌘K
            </Kbd>
          </Button>

          <Button
            variant="outline"
            size="icon-sm"
            className="md:hidden"
            aria-label={t("search")}
            onClick={onOpenCommand}
          >
            <MagnifyingGlass className="size-4" />
          </Button>

          <Link href="/shortlist" aria-label={t("shortlist")}>
            <Button
            variant="outline"
            size="sm"
            className="relative h-9 gap-1.5 rounded-md border-border/80 px-3 text-xs font-semibold"
          >
              <Star className="size-3.5" />
              <span className="hidden sm:inline">{t("shortlist")}</span>
              {mounted && shortlisted.size > 0 ? (
                <Badge
                  variant="default"
                  className="ml-0.5 h-4 min-w-4 rounded-full px-1.5 font-mono text-[10px] font-semibold"
                >
                  {shortlisted.size}
                </Badge>
              ) : null}
            </Button>
          </Link>

          <LocaleSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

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
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ring/40 to-transparent" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3 font-medium text-foreground transition-all hover:opacity-95"
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/50 bg-primary/15 font-mono text-[12px] font-black text-primary shadow-[0_0_24px_rgba(255,45,61,0.3)] transition-transform group-hover:scale-105">
            TX
          </div>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
              TECHNEEKX
            </span>
            <span className="mt-1 flex min-w-0 items-center gap-2">
              <span className="truncate text-sm sm:text-base font-bold tracking-tight text-foreground">
                {t("brand")}
              </span>
              <span className="hidden text-muted-foreground/60 sm:inline">/</span>
              <span className="hidden text-xs text-muted-foreground/90 sm:inline">
                {t("brandSub")}
              </span>
            </span>
          </span>
          <Badge
            variant="outline"
            className="hidden rounded-lg border-ring/30 bg-ring/10 font-mono text-[10px] font-semibold text-ring shadow-xs sm:inline-flex"
          >
            {t("version")}
          </Badge>
        </Link>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            className="hidden h-9 w-64 justify-between rounded-xl border-white/10 bg-white/[0.04] px-3 font-sans text-xs text-muted-foreground hover:border-ring/40 hover:bg-white/[0.08] hover:text-foreground shadow-2xs backdrop-blur-md md:flex"
            onClick={onOpenCommand}
          >
            <span className="flex items-center gap-2">
              <MagnifyingGlass className="size-3.5 text-muted-foreground" />
              {t("search")}
            </span>
            <Kbd className="pointer-events-none hidden size-5 items-center justify-center rounded-md border border-white/10 bg-white/10 font-mono text-[10px] shadow-2xs sm:flex">
              ⌘K
            </Kbd>
          </Button>

          <Button
            variant="outline"
            size="icon-sm"
            className="rounded-xl border-white/10 bg-white/[0.04] md:hidden"
            aria-label={t("search")}
            onClick={onOpenCommand}
          >
            <MagnifyingGlass className="size-4" />
          </Button>

          <Link href="/shortlist" aria-label={t("shortlist")}>
            <Button
              variant="outline"
              size="sm"
              className="relative h-9 gap-1.5 rounded-xl border-white/10 bg-white/[0.04] px-3 text-xs font-semibold hover:border-amber-400/40 hover:bg-white/[0.08] transition-all shadow-2xs backdrop-blur-md"
            >
              <Star className="size-3.5 text-amber-300" />
              <span className="hidden sm:inline">{t("shortlist")}</span>
              {mounted && shortlisted.size > 0 ? (
                <span className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1.5 font-mono text-[10px] font-bold text-white shadow-[0_0_10px_rgba(255,45,61,0.6)]">
                  {shortlisted.size}
                </span>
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

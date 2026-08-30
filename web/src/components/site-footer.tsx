import { Box, ChevronRight, CodeBracket, Router } from "@/components/icons/geist";
import { Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { stats } from "@/lib/ps";
import { orgSlugs, orgPs, themeSlugs, themePs } from "@/lib/routes";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const th = await getTranslations("header");

  const themes = Object.entries(themeSlugs).slice(0, 8);
  const orgs = Object.entries(orgSlugs).slice(0, 8);

  const navLink =
    "inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-all duration-150 hover:text-foreground hover:translate-x-0.5";

  return (
    <footer className="relative mt-auto border-t border-white/10 bg-background/85 backdrop-blur-2xl shadow-[0_-12px_48px_rgba(0,0,0,0.4)]">
      {/* Telemetry F1 Racing Gradient Accent Line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="absolute inset-x-0 top-[1px] h-[1px] bg-gradient-to-r from-transparent via-ring/30 to-transparent opacity-60" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Mission Statement */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-primary shadow-[0_0_20px_rgba(255,45,61,0.25)]">
                <span className="size-1.5 rounded-full bg-primary animate-pulse" />
                TECHNEEKX
              </span>
              <span className="font-semibold text-foreground text-[14px] tracking-tight">{th("brand")}</span>
            </div>

            <p className="max-w-md text-[13px] text-muted-foreground leading-relaxed">
              {t.rich("desc", {
                count: stats.total,
                link: (chunks) => (
                  <a
                    href="https://sih.gov.in/sih2026PS"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline underline-offset-3 hover:text-primary transition-colors"
                  >
                    {chunks}
                  </a>
                ),
              })}
            </p>

            {/* Performance Telemetry Pills */}
            <div className="flex flex-wrap gap-2 font-mono text-[11px] text-muted-foreground pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-card/60 px-2.5 py-1 backdrop-blur-md">
                <Box className="size-3 text-muted-foreground" /> {stats.total} {t("pillTotal")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-ring/35 bg-ring/10 px-2.5 py-1 text-ring backdrop-blur-md">
                <CodeBracket className="size-3 text-ring" /> {stats.software} {t("pillSoftware")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 text-amber-300 backdrop-blur-md">
                <Router className="size-3 text-amber-300" /> {stats.hardware} {t("pillHardware")}
              </span>
            </div>

            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-muted-foreground/80">
                <Sparkles className="size-3 text-primary" />
                BUILD. COMPETE. INNOVATE.
              </span>
            </div>
          </div>

          {/* Browse Navigation */}
          <nav aria-label={t("browse")} className="space-y-3.5">
            <div className="flex items-center gap-2">
              <span className="size-1 rounded-full bg-ring" />
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/90">
                {t("browse")}
              </h3>
            </div>
            <ul className="space-y-2">
              <li>
                <Link href="/" className={navLink}>
                  <ChevronRight className="size-3 text-muted-foreground/60" />
                  {t("allStatements")}
                </Link>
              </li>
              <li>
                <Link href="/shortlist" className={navLink}>
                  <ChevronRight className="size-3 text-muted-foreground/60" />
                  {th("shortlist")}
                </Link>
              </li>
              <li>
                <Link href="/themes" className={navLink}>
                  <ChevronRight className="size-3 text-muted-foreground/60" />
                  {t("themes")}
                </Link>
              </li>
              <li>
                <Link href="/orgs" className={navLink}>
                  <ChevronRight className="size-3 text-muted-foreground/60" />
                  {t("orgs")}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Themes Navigation */}
          <nav aria-label={t("themes")} className="space-y-3.5">
            <div className="flex items-center gap-2">
              <span className="size-1 rounded-full bg-emerald-400" />
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/90">
                {t("themes")}
              </h3>
            </div>
            <ul className="space-y-2">
              {themes.map(([name, slug]) => (
                <li key={name}>
                  <Link href={`/themes/${slug}`} className={navLink}>
                    <ChevronRight className="size-3 shrink-0 text-muted-foreground/60" />
                    <span className="truncate">{name}</span>
                    <span className="ml-auto font-mono text-[10px] text-muted-foreground/70 rounded bg-white/5 px-1.5 py-0.5">
                      {themePs(name).length}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Organizations Navigation */}
          <nav aria-label={t("orgs")} className="space-y-3.5">
            <div className="flex items-center gap-2">
              <span className="size-1 rounded-full bg-amber-400" />
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/90">
                {t("orgs")}
              </h3>
            </div>
            <ul className="space-y-2">
              {orgs.map(([name, slug]) => (
                <li key={name}>
                  <Link href={`/orgs/${slug}`} className={navLink}>
                    <ChevronRight className="size-3 shrink-0 text-muted-foreground/60" />
                    <span className="truncate">{name}</span>
                    <span className="ml-auto font-mono text-[10px] text-muted-foreground/70 rounded bg-white/5 px-1.5 py-0.5">
                      {orgPs(name).length}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Legal & Rights Reserved Section */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <div className="space-y-1">
            <p className="text-[12px] text-muted-foreground">{t("disclaimer")}</p>
            <p className="font-mono text-[11px] font-semibold text-foreground/80">
              © {new Date().getFullYear()} <span className="text-primary font-bold">TECHNEEKX</span>. All rights reserved. · Licensed under MIT License.
            </p>
          </div>
          <div className="flex flex-col items-center sm:items-end gap-1">
            <p className="font-mono text-[11px] text-muted-foreground/80">
              {t.rich("madeBy", {
                author: (chunks) => (
                  <a
                    href="https://github.com/sarthaksinghaniya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline underline-offset-3 hover:text-primary transition-colors"
                  >
                    {chunks}
                  </a>
                ),
              })}
            </p>
            <span className="font-mono text-[10px] tracking-wider text-muted-foreground/60 uppercase">
              TECH × INNOVATION × COMPETITION
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

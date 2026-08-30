import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { stats } from "@/lib/ps";
import { themePs, themes, themeSlugs } from "@/lib/routes";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sih2026.vuce.in";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "landing" });
  const path = (loc: string) =>
    `${SITE_URL}${getPathname({ href: "/themes", locale: loc })}`;

  return {
    title: `${t("breadcrumbThemes")} - SIH 2026 Problem Statements`,
    description: t("themesIndexDesc", { count: themes.length }),
    alternates: {
      canonical: path(locale),
      languages: Object.fromEntries(routing.locales.map((loc) => [loc, path(loc)])),
    },
  };
}

export default async function ThemesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("landing");

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <div className="space-y-3 border-b border-border/70 pb-6">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
          TECHNEEKX // THEME GRID
        </p>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {stats.themes.length} · SIH 2026
        </p>
        <h1 className="text-heading-32 sm:text-heading-40 text-foreground">
          {t("breadcrumbThemes")}
        </h1>
        <p className="max-w-2xl text-copy-16 text-muted-foreground">
          {t("themesIndexDesc", { count: themes.length })}
        </p>
      </div>

      <div className="grid gap-2.5 py-6 sm:grid-cols-2 lg:grid-cols-3">
        {themes.map((name) => {
          const count = themePs(name).length;
          return (
            <Link
              key={name}
              href={getPathname({ href: `/themes/${themeSlugs[name]}`, locale })}
              className="group flex items-center justify-between gap-3 rounded-md border border-border/80 bg-card/85 px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-ring/45 hover:shadow-[0_18px_44px_rgb(0_0_0/0.28)]"
            >
              <span className="text-label-14 font-medium text-foreground group-hover:text-primary">
                {name}
              </span>
              <Badge variant="outline" className="border-ring/30 bg-ring/8 font-mono text-[10px] text-ring shrink-0">
                {count}
              </Badge>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

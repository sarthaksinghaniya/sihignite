import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Box, Code2, ExternalLink, Globe, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { stats } from "@/lib/ps";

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
  return {
    title: "About - SIH 2026 Portal & TechNeekX Community",
    description:
      "Learn about the SIH 2026 Problem Statements archive, its features, and the TechNeekX community empowering developers and student teams.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/about`,
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Header Banner */}
      <div className="space-y-4 text-center sm:text-left border-b border-border/70 dark:border-white/10 pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 dark:border-ring/30 bg-primary/10 dark:bg-ring/10 px-3.5 py-1 text-xs font-semibold text-primary dark:text-ring shadow-2xs">
          <span className="size-1.5 rounded-full bg-primary dark:bg-ring animate-pulse" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
            ABOUT // SIH 2026 PORTAL & TECHNEEKX
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          About this Portal & TechNeekX
        </h1>
        <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
          Discover the purpose of the Smart India Hackathon (SIH) 2026 Problem Statements archive and learn more about the TechNeekX innovation community behind it.
        </p>
      </div>

      <div className="mt-10 space-y-12">
        {/* Section 1: About this Website & Project */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl border border-primary/40 dark:border-ring/40 bg-primary/10 dark:bg-ring/15 text-primary dark:text-ring shadow-2xs">
              <Layers className="size-4.5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                About this SIH 2026 PORTAL by TechNeekX
              </h2>
              <p className="text-xs text-muted-foreground font-mono">SIH 2026 ARCHIVE & EXPLORER WORKSPACE</p>
            </div>
          </div>

          <Card className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-white/[0.03] backdrop-blur-xl shadow-md dark:shadow-xl">
            <CardContent className="p-6 sm:p-8 space-y-6">
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                The <strong className="text-foreground font-semibold">Smart India Hackathon (SIH) 2026</strong> is one of the world&apos;s largest open innovation initiatives, bringing together student minds to solve real-world challenges issued by government ministries, departments, PSUs, and premier organizations.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                This website is a <strong className="text-foreground font-semibold">community-maintained, high-speed portal</strong> designed to streamline how student teams, mentors, and developers explore, analyze, filter, and shortlist all <strong className="text-primary dark:text-ring font-mono font-bold">{stats.total}</strong> official problem statements.
              </p>

              {/* Core Features Grid */}
              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <div className="flex items-start gap-3 rounded-xl border border-border/60 dark:border-white/5 bg-muted/50 dark:bg-white/[0.02] p-4">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-ring shrink-0 mt-0.5">
                    <Zap className="size-4" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-foreground">Instant Search & Filtering</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Search titles, themes, ministries, and PS IDs (e.g. SIH26001) in real-time with fast keyboard shortcuts (⌘K).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-border/60 dark:border-white/5 bg-muted/50 dark:bg-white/[0.02] p-4">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-[#ffb800] shrink-0 mt-0.5">
                    <Box className="size-4" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-foreground">Software vs Hardware Categories</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Filter between <strong className="text-sky-600 dark:text-ring">{stats.software} Software</strong> and <strong className="text-amber-600 dark:text-[#ffb800]">{stats.hardware} Hardware</strong> challenges effortlessly.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-border/60 dark:border-white/5 bg-muted/50 dark:bg-white/[0.02] p-4">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
                    <ShieldCheck className="size-4" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-foreground">Private Shortlist & Notes</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Bookmark your team&apos;s top candidate statements and write private brainstorming notes stored locally in your browser.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-border/60 dark:border-white/5 bg-muted/50 dark:bg-white/[0.02] p-4">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                    <Globe className="size-4" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-foreground">Verified Official Snapshot</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Directly synchronized with official sih.gov.in records for submission deadlines, idea counts, and dataset links.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Section 2: About TechNeekX Community */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl border border-primary/40 bg-primary/15 text-primary shadow-2xs">
              <Sparkles className="size-4.5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                About TechNeekX Community
              </h2>
              <p className="text-xs text-muted-foreground font-mono">INNOVATION · COMPETITION · TECH EXCELLENCE</p>
            </div>
          </div>

          <Card className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-white/[0.03] backdrop-blur-xl shadow-md dark:shadow-xl overflow-hidden">
            <CardContent className="p-6 sm:p-8 space-y-6">
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                <strong className="text-foreground font-semibold">TechNeekX</strong> is an innovation-focused tech community empowering developers, student innovators, software engineers, and hackathon competitors. We build high-impact technical platforms, foster open-source contributions, and help developer teams excel in national and global tech competitions.
              </p>

              <div className="grid gap-4 sm:grid-cols-3 pt-2">
                <div className="rounded-xl border border-border/60 dark:border-white/5 bg-muted/50 dark:bg-white/[0.02] p-4 space-y-1.5">
                  <span className="font-mono text-xs font-bold text-primary uppercase tracking-wider">01. Learn & Build</span>
                  <p className="text-xs text-muted-foreground">Hands-on software development, modern web engineering, and production-grade architectures.</p>
                </div>
                <div className="rounded-xl border border-border/60 dark:border-white/5 bg-muted/50 dark:bg-white/[0.02] p-4 space-y-1.5">
                  <span className="font-mono text-xs font-bold text-sky-600 dark:text-ring uppercase tracking-wider">02. Hackathons</span>
                  <p className="text-xs text-muted-foreground">Team formation, ideation mentorship, and strategic preparation for competitive hackathons.</p>
                </div>
                <div className="rounded-xl border border-border/60 dark:border-white/5 bg-muted/50 dark:bg-white/[0.02] p-4 space-y-1.5">
                  <span className="font-mono text-xs font-bold text-amber-600 dark:text-[#ffb800] uppercase tracking-wider">03. Community</span>
                  <p className="text-xs text-muted-foreground">Connecting passionate tech enthusiasts to collaborate, innovate, and solve real-world problems.</p>
                </div>
              </div>

              {/* Official Website CTA Banner */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-primary/30 bg-primary/[0.08] p-4 sm:p-5">
                <div className="space-y-1 text-center sm:text-left">
                  <p className="text-sm font-bold text-foreground">Explore TechNeekX Official Website</p>
                  <p className="text-xs text-muted-foreground">Visit techneekx.in to learn more about our community initiatives, hackathons, and projects.</p>
                </div>
                <a
                  href="https://techneekx.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 font-mono text-xs font-bold text-white shadow-md transition-all hover:scale-105 shrink-0"
                >
                  techneekx.in
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Section 3: Navigation & Action Buttons */}
        <section className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-white/[0.03] p-6 backdrop-blur-xl shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base font-bold text-foreground">Ready to explore SIH 2026 Problem Statements?</h3>
            <p className="text-xs text-muted-foreground">Filter by organization, theme, or dataset availability now.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link href="/">
              <Button size="sm" className="rounded-xl font-semibold gap-2">
                Browse Statements
                <ArrowUpRight className="size-4" />
              </Button>
            </Link>
            <a href="https://techneekx.in" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm" className="rounded-xl border-border/80 dark:border-white/10 gap-2">
                techneekx.in
                <ExternalLink className="size-3.5 text-muted-foreground" />
              </Button>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

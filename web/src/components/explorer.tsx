"use client";

import { ChevronLeft, ChevronRight, Cross, GridSquare, Inbox, SettingsSliders, Tabs as ListViewIcon } from "@/components/icons/geist";
import { useTranslations, useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";

import { PsCard } from "@/components/ps-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import { useExplorer, PAGE_SIZE } from "@/hooks/use-explorer";
import { stats, problemStatements } from "@/lib/ps";
import type { FilterState, ViewMode } from "@/lib/filters";

import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RotateCcwIcon, ArrowUpDownIcon } from "lucide-react";
import {
  Box,
  Database,
  Globe,
  MagnifyingGlass,
} from "@/components/icons/geist";

function CategoryTabs({
  value,
  onChange,
}: {
  value: FilterState["categories"];
  onChange: (v: FilterState["categories"]) => void;
}) {
  const t = useTranslations("explorer");
  const active = value.length === 0 ? "all" : value.length === 1 ? value[0] : "both";
  return (
    <Tabs
      value={active}
      onValueChange={(v) => {
        if (v === "all") onChange([]);
        else onChange([v as "Software" | "Hardware"]);
      }}
      className="w-full sm:w-auto"
    >
      <TabsList className="grid h-auto w-full grid-cols-3 rounded-xl border border-border/80 dark:border-white/12 bg-card/90 dark:bg-white/[0.04] p-1 shadow-xs backdrop-blur-xl sm:w-auto overflow-hidden">
        <TabsTrigger value="all" className="h-auto rounded-lg font-sans text-xs font-semibold px-3 py-1.5 border border-transparent transition-all text-muted-foreground hover:text-foreground data-active:bg-muted dark:data-active:bg-white/15 data-active:text-foreground dark:data-active:text-white">
          {t("tabAll", { count: stats.total })}
        </TabsTrigger>
        <TabsTrigger value="Software" className="h-auto rounded-lg font-sans text-xs font-semibold px-3 py-1.5 border border-transparent transition-all text-muted-foreground hover:text-foreground data-active:bg-sky-500/15 dark:data-active:bg-ring/20 data-active:text-sky-600 dark:data-active:text-ring">
          {t("tabSoftware", { count: stats.software })}
        </TabsTrigger>
        <TabsTrigger value="Hardware" className="h-auto rounded-lg font-sans text-xs font-semibold px-3 py-1.5 border border-transparent transition-all text-muted-foreground hover:text-foreground data-active:bg-amber-500/15 dark:data-active:bg-[#ffb800]/20 data-active:text-amber-600 dark:data-active:text-[#ffb800]">
          {t("tabHardware", { count: stats.hardware })}
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}

function sortLabel(t: (k: string) => string, key: string) {
  const map: Record<string, string> = {
    sno: "sortSno",
    title: "sortTitle",
    theme: "sortTheme",
    org: "sortOrg",
    deadline: "sortDeadline",
  };
  return t(map[key] || "sortSno");
}

function FilterControls({
  filters,
  activeCount,
  setFilter,
  toggleTheme,
  onReset,
}: {
  filters: FilterState;
  activeCount: number;
  setFilter: (k: keyof FilterState, v: FilterState[keyof FilterState]) => void;
  toggleTheme: (t: string) => void;
  onReset: () => void;
}) {
  const t = useTranslations("explorer");
  const [themeSearch, setThemeSearch] = useState("");

  const filteredThemes = useMemo(() => {
    if (!themeSearch.trim()) return stats.themes;
    return stats.themes.filter((t) =>
      t.name.toLowerCase().includes(themeSearch.toLowerCase()),
    );
  }, [themeSearch]);

  return (
    <Card className="rounded-2xl border border-border/80 dark:border-white/12 bg-card/90 dark:bg-white/[0.03] shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
      <CardHeader className="p-4 pb-3 border-b border-border/60 dark:border-white/10">
        <CardTitle className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-foreground">
          <span className="flex items-center gap-2">
            <SettingsSliders className="size-4 text-primary dark:text-ring" />
            {t("filterLabel")}
          </span>
          {activeCount > 0 ? (
            <div className="flex items-center gap-1.5">
              <Badge variant="default" className="font-mono text-[10px] h-4 px-1.5 rounded-full bg-primary text-white font-bold">
                {activeCount} {t("activeBadge")}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                className="h-5 px-1.5 text-[10px] text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg"
                onClick={onReset}
              >
                Reset
              </Button>
            </div>
          ) : (
            <Badge variant="outline" className="border-ring/40 bg-ring/10 font-mono text-[10px] text-primary dark:text-ring font-semibold rounded-full">
              {stats.total} {t("totalBadge")}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-4 space-y-4">
        {/* Organization Filter */}
        <div className="space-y-2">
          <Label htmlFor="org-filter" className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
            <Globe className="size-3.5 text-muted-foreground" />
            {t("orgFilter")}
          </Label>
          <Select
            value={filters.org || "all"}
            onValueChange={(v) => setFilter("org", v === "all" ? "" : (v ?? ""))}
          >
            <SelectTrigger id="org-filter" className="w-full h-9 rounded-xl border-border/80 dark:border-white/12 bg-background/80 dark:bg-white/[0.04] text-xs font-medium text-foreground">
              <SelectValue>
                {filters.org ? filters.org : t("allOrgs", { count: stats.orgs.length })}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="max-h-64 border-border bg-popover text-popover-foreground shadow-2xl backdrop-blur-2xl">
              <SelectItem value="all" className="text-xs font-medium">
                {t("allOrgs", { count: stats.orgs.length })}
              </SelectItem>
              {stats.orgs.map((o) => (
                <SelectItem key={o.name} value={o.name} className="text-xs font-medium">
                  {o.name} ({o.count})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator className="bg-border/60 dark:bg-white/10" />

        {/* Themes Filter */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <Box className="size-3.5 text-muted-foreground" />
              {t("themesLabel", { count: stats.themes.length })}
            </Label>
            {filters.themes.length > 0 && (
              <Badge variant="secondary" className="font-mono text-[10px] px-1.5 bg-primary/10 text-primary font-bold border border-primary/30">
                {filters.themes.length} {t("selected")}
              </Badge>
            )}
          </div>

          <div className="relative">
            <MagnifyingGlass className="absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t("searchThemes")}
              value={themeSearch}
              onChange={(e) => setThemeSearch(e.target.value)}
              className="h-8 pl-8 text-xs rounded-xl border-border/80 dark:border-white/12 bg-background/80 dark:bg-white/[0.04] text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <ScrollArea className="h-44 rounded-xl border border-border/80 dark:border-white/12 bg-background/50 dark:bg-white/[0.02] p-1.5">
            <div className="space-y-1">
              {filteredThemes.length === 0 ? (
                <p className="p-2 text-center text-xs text-muted-foreground">{t("noThemes")}</p>
              ) : (
                filteredThemes.map((t) => {
                  const checked = filters.themes.includes(t.name);
                  return (
                    <div
                      key={t.name}
                      onClick={() => toggleTheme(t.name)}
                      className={`flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-xs cursor-pointer transition-colors ${
                        checked
                          ? "border border-ring/40 bg-ring/15 text-primary dark:text-ring font-bold"
                          : "hover:bg-muted text-foreground/90 hover:text-foreground font-medium"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <Checkbox
                          id={`theme-${t.name}`}
                          checked={checked}
                          onCheckedChange={() => toggleTheme(t.name)}
                          className="size-3.5"
                        />
                        <span className="truncate text-[11.5px]">{t.name}</span>
                      </div>
                      <Badge
                        variant={checked ? "default" : "outline"}
                        className={
                          checked
                            ? "font-mono text-[10px] h-4 px-1.5 shrink-0 bg-primary dark:bg-ring text-white dark:text-black font-bold"
                            : "font-mono text-[10px] h-4 px-1.5 shrink-0 border-border dark:border-white/15 bg-muted dark:bg-white/10 text-muted-foreground dark:text-slate-300 font-semibold"
                        }
                      >
                        {t.count}
                      </Badge>
                    </div>
                  );
                })
              )}
            </div>
          </ScrollArea>
        </div>

        <Separator className="bg-border/60 dark:bg-white/10" />

        {/* Has Dataset Switch */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-border/80 dark:border-white/12 bg-background/50 dark:bg-white/[0.03] p-2.5">
          <Label htmlFor="dataset-switch" className="flex items-center gap-1.5 text-xs font-semibold text-foreground cursor-pointer">
            <Database className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            {t("onlyDataset")}
          </Label>
          <Switch
            id="dataset-switch"
            checked={filters.hasDataset}
            onCheckedChange={(v) => setFilter("hasDataset", v)}
          />
        </div>

        <Separator className="bg-border/60 dark:bg-white/10" />

        {/* Sort By */}
        <div className="space-y-2">
          <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
            <ArrowUpDownIcon className="size-3.5 text-muted-foreground" />
            {t("sortBy")}
          </Label>
          <Select value={filters.sort || "sno"} onValueChange={(v) => setFilter("sort", v ?? "sno")}>
            <SelectTrigger className="w-full h-9 rounded-xl border-border/80 dark:border-white/12 bg-background/80 dark:bg-white/[0.04] text-xs font-medium text-foreground">
              <SelectValue>
                {sortLabel(t, filters.sort || "sno")}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="text-xs border-border bg-popover text-popover-foreground shadow-2xl backdrop-blur-2xl">
              <SelectItem value="sno" className="text-xs font-medium">{t("sortSno")}</SelectItem>
              <SelectItem value="title" className="text-xs font-medium">{t("sortTitle")}</SelectItem>
              <SelectItem value="theme" className="text-xs font-medium">{t("sortTheme")}</SelectItem>
              <SelectItem value="org" className="text-xs font-medium">{t("sortOrg")}</SelectItem>
              <SelectItem value="deadline" className="text-xs font-medium">{t("sortDeadline")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Reset Button */}
        {activeCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-center gap-1.5 rounded-xl border-border/80 dark:border-white/12 bg-background/80 dark:bg-white/[0.04] text-xs font-semibold text-foreground hover:bg-muted mt-1"
            onClick={onReset}
          >
            <RotateCcwIcon className="size-3.5" />
            {t("reset")}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export function Explorer() {
  const t = useTranslations("explorer");
  const locale = useLocale();
  const searchParams = useSearchParams();
  const {
    filters,
    setFilter,
    toggleTheme,
    reset,
    total,
    pageCount,
    pageItems,
    activeCount,
    urlFor,
  } = useExplorer(searchParams.toString());
  const resultsRef = useRef<HTMLDivElement>(null);

  const goToPage = (page: number) => {
    setFilter("page", page);
    const resultsTop = resultsRef.current?.getBoundingClientRect().top;
    if (resultsTop !== undefined) {
      window.scrollTo({
        top: window.scrollY + resultsTop - 16,
        behavior: "smooth",
      });
    }
  };

  const [mobileOpen, setMobileOpen] = useState(false);

  const orgNames = useMemo(
    () => new Set(problemStatements.map((ps) => ps.org)),
    [],
  );
  const validOrg = filters.org && orgNames.has(filters.org) ? filters.org : "";

  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
      <div className="flex flex-col gap-6 py-6 lg:flex-row lg:gap-8">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto scrollbar-thin pr-1">
            <FilterControls
              filters={{ ...filters, org: validOrg }}
              activeCount={activeCount}
              setFilter={setFilter}
              toggleTheme={toggleTheme}
              onReset={reset}
            />
          </div>
        </aside>

        <div ref={resultsRef} className="min-w-0 flex-1 space-y-4">
          <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <CategoryTabs
              value={filters.categories}
              onChange={(v) => setFilter("categories", v)}
            />

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <p className="font-mono text-xs text-slate-300">
                <span className="font-bold text-white">{total}</span> {t("showingCount", { totalAll: stats.total })}
              </p>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="relative gap-1.5 rounded-xl border-white/12 bg-white/[0.04] text-xs font-semibold text-slate-200 hover:text-white lg:hidden"
                  aria-label={t("filterLabel")}
                  onClick={() => setMobileOpen(true)}
                >
                  <SettingsSliders className="size-3.5 text-ring" />
                  Filters
                  {activeCount > 0 && (
                    <Badge className="ml-0.5 h-4 min-w-4 rounded-full px-1 font-mono text-[10px] bg-primary text-white font-bold">
                      {activeCount}
                    </Badge>
                  )}
                </Button>

                <ToggleGroup
                  variant="outline"
                  size="sm"
                  value={[filters.view]}
                  onValueChange={(v) => {
                    if (v.length > 0) setFilter("view", v[0] as ViewMode);
                  }}
                  aria-label={t("filterLabel")}
                  className="rounded-xl border border-white/12 bg-white/[0.04] p-0.5 sm:flex"
                >
                  <ToggleGroupItem value="grid" aria-label={t("viewGrid")} className="rounded-lg data-[state=on]:bg-white/15 data-[state=on]:text-ring">
                    <GridSquare className="size-3.5" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="list" aria-label={t("viewList")} className="rounded-lg data-[state=on]:bg-white/15 data-[state=on]:text-ring">
                    <ListViewIcon className="size-3.5" />
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
            </div>
          </div>

          {filters.themes.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                {t("activeThemes")}
              </span>
              {filters.themes.map((t) => (
                <Badge
                  key={t}
                  variant="secondary"
                  className="cursor-pointer gap-1 rounded-lg px-2.5 py-1 text-xs font-medium border border-ring/40 bg-ring/15 text-ring transition-colors hover:bg-destructive/20 hover:text-destructive hover:border-destructive/40"
                  onClick={() => toggleTheme(t)}
                >
                  {t} <Cross className="size-3" />
                </Badge>
              ))}
            </div>
          )}

          {pageItems.length === 0 ? (
            <Empty className="rounded-2xl border border-dashed border-ring/40 bg-white/[0.02] py-20 shadow-xl backdrop-blur-2xl">
              <EmptyMedia variant="icon">
                <Inbox className="size-4 text-ring" />
              </EmptyMedia>
              <EmptyHeader>
                <EmptyTitle className="text-heading-16 text-white font-bold">
                  {t("noResultsTitle")}
                </EmptyTitle>
                <EmptyDescription className="text-slate-300">
                  {t("noResultsDesc")}
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button variant="outline" size="sm" className="rounded-xl border-white/12 text-slate-200" onClick={reset}>
                  <Cross className="size-3.5" />
                  {t("clearFilters")}
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <div
              className={
                filters.view === "grid"
                  ? "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
                  : "space-y-3"
              }
            >
              {pageItems.map((ps) => (
                <PsCard
                  key={ps.ps_number}
                  ps={ps}
                  query={filters.q}
                  variant={filters.view}
                />
              ))}
            </div>
          )}

          {pageCount > 1 && (
            <Pagination className="py-6">
              <PaginationContent>
                {filters.page > 1 && (
                  <PaginationItem>
                    <PaginationLink
                      href={`/${locale}${urlFor({ page: filters.page - 1 })}`}
                      aria-label={t("prevPage")}
                      className="rounded-xl border border-white/12 bg-white/[0.04] text-slate-200"
                      onClick={(e) => {
                        e.preventDefault();
                        goToPage(filters.page - 1);
                      }}
                    >
                      <ChevronLeft className="size-4" />
                    </PaginationLink>
                  </PaginationItem>
                )}
                {Array.from({ length: pageCount }, (_, i) => i + 1)
                  .filter(
                    (p) =>
                      p === 1 ||
                      p === pageCount ||
                      Math.abs(p - filters.page) <= 1,
                  )
                  .reduce<number[]>((acc, p) => {
                    if (acc.length && p - acc[acc.length - 1] > 1) {
                      acc.push(-1);
                    }
                    acc.push(p);
                    return acc;
                  }, [])
                  .map((p, i) =>
                    p === -1 ? (
                      <PaginationItem key={`gap-${i}`}>
                        <span className="px-2 text-xs font-mono text-slate-400">…</span>
                      </PaginationItem>
                    ) : (
                      <PaginationItem key={p}>
                        <PaginationLink
                          href={`/${locale}${urlFor({ page: p })}`}
                          isActive={p === filters.page}
                          className="rounded-xl font-mono text-xs border border-white/12"
                          onClick={(e) => {
                            e.preventDefault();
                            goToPage(p);
                          }}
                        >
                          {p}
                        </PaginationLink>
                      </PaginationItem>
                    ),
                  )}
                {filters.page < pageCount && (
                  <PaginationItem>
                    <PaginationLink
                      href={`/${locale}${urlFor({ page: filters.page + 1 })}`}
                      aria-label={t("nextPage")}
                      className="rounded-xl border border-white/12 bg-white/[0.04] text-slate-200"
                      onClick={(e) => {
                        e.preventDefault();
                        goToPage(filters.page + 1);
                      }}
                    >
                      <ChevronRight className="size-4" />
                    </PaginationLink>
                  </PaginationItem>
                )}
              </PaginationContent>
            </Pagination>
          )}
          <p className="pb-4 text-center font-mono text-[11px] text-slate-400">
            {t("pageInfo", { shown: Math.min(PAGE_SIZE, Math.max(0, total - (filters.page - 1) * PAGE_SIZE)), total })}
          </p>
        </div>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="w-[90vw] max-w-sm border-l border-white/12 bg-slate-950/95 p-0 backdrop-blur-2xl flex flex-col h-full overflow-hidden">
          <SheetHeader className="p-4 border-b border-white/10 shrink-0">
            <SheetTitle className="font-semibold text-base text-foreground flex items-center justify-between">
              <span>{t("filterLabel")}</span>
            </SheetTitle>
            <SheetDescription className="text-xs text-slate-400">
              {t("filterDesc")}
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
            <FilterControls
              filters={{ ...filters, org: validOrg }}
              activeCount={activeCount}
              setFilter={setFilter}
              toggleTheme={toggleTheme}
              onReset={() => {
                reset();
                setMobileOpen(false);
              }}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

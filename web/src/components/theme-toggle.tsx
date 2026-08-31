"use client";

import { ThemeSwitchDark, ThemeSwitchLight } from "@/components/icons/geist";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMounted } from "@/hooks/use-local-storage";

export function ThemeToggle() {
  const { setTheme } = useTheme();
  const mounted = useMounted();
  const t = useTranslations("header");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex size-9 items-center justify-center rounded-xl border border-border/80 bg-card/80 text-foreground shadow-2xs backdrop-blur-md transition-all hover:bg-accent hover:text-accent-foreground">
        {mounted ? (
          <>
            <ThemeSwitchLight className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90 text-amber-500" />
            <ThemeSwitchDark className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0 text-cyan-400" />
          </>
        ) : (
          <ThemeSwitchLight className="size-4" />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-32 border border-border bg-popover text-popover-foreground shadow-2xl rounded-xl p-1 z-50">
        <DropdownMenuItem onClick={() => setTheme("light")} className="cursor-pointer text-xs font-semibold rounded-lg">
          {t("themeLight")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")} className="cursor-pointer text-xs font-semibold rounded-lg">
          {t("themeDark")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")} className="cursor-pointer text-xs font-semibold rounded-lg">
          {t("themeSystem")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

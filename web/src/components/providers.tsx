"use client";

import { ThemeProvider } from "next-themes";
import { type ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { NotesProvider } from "@/hooks/use-notes";
import { RecentSearchesProvider } from "@/hooks/use-recent-searches";
import { ShortlistProvider } from "@/hooks/use-shortlist";

// Suppress React 19 / Next.js 16 development warning for next-themes script injection
if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  const origError = console.error;
  console.error = (...args: unknown[]) => {
    if (
      typeof args[0] === "string" &&
      args[0].includes("Encountered a script tag")
    ) {
      return;
    }
    origError.apply(console, args);
  };
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <TooltipProvider>
        <ShortlistProvider>
          <NotesProvider>
            <RecentSearchesProvider>{children}</RecentSearchesProvider>
          </NotesProvider>
        </ShortlistProvider>
      </TooltipProvider>
      <Toaster position="bottom-center" richColors />
    </ThemeProvider>
  );
}

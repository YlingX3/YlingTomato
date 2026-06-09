"use client";

import { Moon, Settings2, Sun } from "lucide-react";
import Link from "next/link";
import { BrandIcon } from "@/components/brand-icon";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { type Translation } from "@/lib/i18n";

type HeaderProps = {
  copy: Translation;
  onOpenSettings: () => void;
};

export function Header({ copy, onOpenSettings }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
      <Link
        className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        href="/"
      >
        <BrandIcon className="shrink-0 shadow-sm" />
        <span className="flex flex-col">
          <span className="text-base font-semibold">Tomato Flow</span>
          <span className="text-xs text-muted-foreground">{copy.appSubtitle}</span>
        </span>
      </Link>

      <div className="flex items-center gap-2">
        <Button
          aria-label={copy.settings}
          title={copy.settings}
          onClick={onOpenSettings}
          type="button"
          variant="ghost"
          size="icon"
        >
          <Settings2 aria-hidden="true" className="h-5 w-5" />
        </Button>
        <Button
          aria-label={isDark ? copy.switchToLight : copy.switchToDark}
          title={isDark ? copy.switchToLight : copy.switchToDark}
          type="button"
          variant="outline"
          size="icon"
          onClick={toggleTheme}
        >
          {isDark ? (
            <Sun aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Moon aria-hidden="true" className="h-5 w-5" />
          )}
        </Button>
      </div>
    </header>
  );
}

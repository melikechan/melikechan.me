"use client";

import { useTheme } from "next-themes";
import { useEffect, useSyncExternalStore } from "react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const THEME_ICONS: Record<string, string> = {
  light: "light_mode",
  dark: "dark_mode",
  system: "computer",
};

const emptySubscribe = () => () => {};

export function ThemeSwitcher() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const { theme, resolvedTheme, setTheme } = useTheme();

  // Browsers only match favicons to the system theme, so add one for the chosen theme.
  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>(
      'link[rel="icon"][href*="/icon-"]',
    );
    if (!icon || !resolvedTheme) return;
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    link.href = icon.href.replace(/icon-\w+/, `icon-${resolvedTheme}`);
    document.head.append(link);
    return () => link.remove();
  }, [resolvedTheme]);

  const icon = mounted
    ? (THEME_ICONS[theme ?? "system"] ?? "computer")
    : "computer";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Open theme menu" asChild>
        <Button
          variant="ghost"
          className="text-center"
          size="sm"
          suppressHydrationWarning
        >
          <span
            aria-hidden
            className="material-symbols-outlined text-muted-foreground"
          >
            {icon}
          </span>
        </Button>
      </DropdownMenuTrigger>
      {mounted && (
        <DropdownMenuContent className="w-content" align="start">
          <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
            {Object.entries(THEME_ICONS).map(([value, iconName]) => (
              <DropdownMenuRadioItem
                key={value}
                className="flex items-center gap-2"
                value={value}
              >
                <span
                  aria-hidden
                  className="material-symbols-outlined text-muted-foreground"
                >
                  {iconName}
                </span>
                <span className="capitalize">{value}</span>
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );
}

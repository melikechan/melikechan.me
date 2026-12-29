import { ThemeSwitcher } from "@melikechan/ui";
import { siteConfig } from "@/config/site";

export function Navbar() {
  return (
    <nav className="sticky inset-x-0 top-0 h-20 z-50 flex items-center justify-between px-4 py-4 bg-background border-b-2">
      <a
        href={siteConfig.siteUrl}
        aria-label="melikechan.me"
        className="flex size-12 items-center justify-center text-4xl leading-none"
      >
        {/* \uFE0E keeps the star a text glyph instead of an emoji. */}
        <span
          aria-hidden
          className="bg-linear-to-r from-primary to-primary-alt bg-clip-text text-transparent forced-colors:text-[LinkText]"
        >
          {"✴\uFE0E"}
        </span>
      </a>

      <ThemeSwitcher />
    </nav>
  );
}

import { siteConfig } from "@/config/site";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-12 text-center text-balance text-sm text-muted-foreground">
      made with love 🤍 by {siteConfig.name} | 2024 – {currentYear}
    </footer>
  );
}

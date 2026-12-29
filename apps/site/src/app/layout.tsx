import localFont from "next/font/local";
import { Lexend } from "next/font/google";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { ThemeProvider } from "next-themes";
import { getThemeIcons, IconFont } from "@melikechan/ui";

import { siteConfig } from "@/config/site";

import "@/app/globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lexend",
});

const monaspaceNeon = localFont({
  src: "./fonts/MonaspaceNeon-Var.woff2",
  display: "swap",
  variable: "--font-monaspace",
  weight: "200 800",
  adjustFontFallback: false,
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteConfig.name,
  description: siteConfig.description,
  keywords: [siteConfig.name, siteConfig.fullName],
  authors: [{ name: siteConfig.fullName, url: siteConfig.siteUrl }],
  creator: siteConfig.fullName,
  publisher: siteConfig.fullName,
  referrer: "origin-when-cross-origin",
  openGraph: {
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    canonical: "/",
  },
  icons: { icon: getThemeIcons() },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${lexend.variable} ${monaspaceNeon.variable}`}
      suppressHydrationWarning
    >
      <head>
        <IconFont />
      </head>
      <body className="bg-background text-foreground font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex flex-col min-h-svh px-4 py-6 sm:px-6">
            {children}
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

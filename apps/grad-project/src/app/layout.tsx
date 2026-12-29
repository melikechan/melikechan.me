import { Lexend } from "next/font/google";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { getThemeIcons, IconFont } from "@melikechan/ui";
import { Navbar } from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/site";
import "@/app/globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lexend",
});

export const metadata: Metadata = {
  // With the path included, because Next.js leaves basePath out of the social card URL.
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  authors: siteConfig.authors.map((name) => ({ name })),
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "melikechan",
    locale: "en_US",
    type: "article",
    authors: [...siteConfig.authors],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: getThemeIcons(new URL(siteConfig.siteUrl).origin) },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={lexend.className} suppressHydrationWarning>
      <head>
        <IconFont />
      </head>
      <body className="bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="flex flex-col min-h-screen w-full px-4 sm:px-6 lg:px-8">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

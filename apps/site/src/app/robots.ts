import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const aiTrainingCrawlers = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
  "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/vercel/",
      },
      {
        userAgent: aiTrainingCrawlers,
        disallow: "/",
      },
    ],
    sitemap: new URL("/sitemap.xml", siteConfig.siteUrl).toString(),
  };
}

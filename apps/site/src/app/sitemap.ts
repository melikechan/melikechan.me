import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import zones from "../../../../zones.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (pathname: string) =>
    new URL(pathname, siteConfig.siteUrl).toString();

  return [
    {
      url: url("/"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: url(zones["grad-project"].basePath),
      changeFrequency: "never",
      priority: 0.8,
    },
  ];
}

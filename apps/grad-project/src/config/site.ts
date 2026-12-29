import zones from "../../../../zones.json";

const { basePath } = zones["grad-project"];
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteConfig = {
  url: new URL(basePath, siteUrl).toString(),
  basePath,
  description:
    "An accessibility-focused approach to generating objective, visual descriptions of art pieces using fine-tuned Vision-Language Models.",
  title: "Summarization of Art Pieces Using Vision-Language Models",
  siteUrl,
  authors: ["Mustafa Taner Turan", "Melike Vurucu", "Bülent Tuğrul"],
};

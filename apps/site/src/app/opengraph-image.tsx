import { createSocialCard, socialCardSize } from "@melikechan/ui/social-card";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} - ${siteConfig.fullName}`;
export const size = socialCardSize;
export const contentType = "image/png";

export default function Image() {
  return createSocialCard(siteConfig.fullName, siteConfig.siteUrl);
}

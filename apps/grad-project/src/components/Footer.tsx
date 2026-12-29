import { ExternalLink } from "@/components/ExternalLink";
import { siteConfig } from "@/config/site";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="flex justify-center items-center py-4 w-full px-4 bg-background border-t">
      <p className="text-center text-xs text-muted-foreground">
        Project page design by{" "}
        <ExternalLink href={siteConfig.siteUrl}>Melike Vurucu</ExternalLink>{" "}
        in {year}. Inspired by{" "}
        <ExternalLink href="https://github.com/eliahuhorwitz/Academic-project-page-template">
          Academic Project Page Template
        </ExternalLink>{" "}
        and{" "}
        <ExternalLink href="https://cvpr.thecvf.com/Conferences/2025/AcceptedPapers">
          CVPR 2025
        </ExternalLink>{" "}
        project pages.
      </p>
    </footer>
  );
}

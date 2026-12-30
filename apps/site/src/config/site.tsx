import { SiGithub, SiOrcid } from "@icons-pack/react-simple-icons";
import Linkedin from "@/icons/linkedin.svg";
import { env } from "@/env";

export interface Work {
  title: string;
  description: string;
  href: string;
}

export const siteConfig = {
  name: "melikechan",
  fullName: "Melike Vurucu",
  siteUrl: env.NEXT_PUBLIC_SITE_URL,
  description: "melikechan's personal website.",
  quote: (
    <>
      Just a <em>computer science</em> student interested in software systems,
      robotics, psychology, sociology, and art.
    </>
  ),
  links: {
    linkedin: {
      title: "LinkedIn",
      href: "https://www.linkedin.com/in/melikechan",
      icon: Linkedin,
    },
    github: {
      title: "GitHub",
      href: "https://github.com/melikechan",
      icon: SiGithub,
    },
    orcid: {
      title: "ORCID",
      href: "https://orcid.org/0009-0002-6359-9519",
      icon: SiOrcid,
    },
  },
  research: [] as Work[],
  projects: [
    {
      title: "jubilee",
      description: "jubilee, judger of the ubilo.",
      href: "https://github.com/ubilo-platform/judger",
    },
    {
      title: "Testcase Generator (WIP)",
      description:
        "A testcase generator that takes JSON input and generates testcases.",
      href: "https://github.com/melikechan/object-to-tc",
    },
  ],
};

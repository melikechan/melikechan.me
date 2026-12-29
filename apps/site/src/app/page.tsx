import type { ReactNode } from "react";
import {
  Button,
  Card,
  CardDescription,
  CardTitle,
  ThemeSwitcher,
} from "@melikechan/ui";
import { TypographyLink } from "@melikechan/ui/typography";
import ShootingStars from "@/components/ShootingStars";
import { siteConfig, type Work } from "@/config/site";

const { name, fullName, quote, links, research, projects } = siteConfig;

const newTab = (label: string) => ({
  target: "_blank",
  rel: "noopener noreferrer",
  "aria-label": `${label} (opens in a new tab)`,
});

function WorkCards({ works }: { works: Work[] }) {
  return works.map(({ title, description, href }) => (
    <Card
      key={href}
      className="flex-row flex-wrap items-center justify-between gap-3 sm:gap-4 w-full p-4 sm:px-6 rounded-lg shadow-md"
    >
      <div className="flex flex-col gap-2 min-w-0 grow basis-32 wrap-anywhere">
        <CardTitle className="text-lg sm:text-xl font-bold">
          <h3>{title}</h3>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </div>
      <Button
        variant="gradient_x"
        asChild
        className="shrink-0 ml-auto tap max-sm:px-3 max-sm:text-sm"
      >
        <a href={href} {...newTab(`View Project: ${title}`)}>
          View Project
        </a>
      </Button>
    </Card>
  ));
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section id={title.toLowerCase()} className="flex flex-col gap-4">
      <h2 className="flex items-center gap-4 mb-2 text-2xl font-bold before:h-0.5 before:flex-1 before:bg-linear-to-r before:from-transparent before:to-primary after:h-0.5 after:flex-1 after:bg-linear-to-r after:from-primary-alt after:to-transparent">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <main className="grow flex flex-col gap-12 pt-14 sm:pt-20 [@media(max-height:30rem)]:pt-12 w-full max-w-3xl mx-auto motion-safe:animate-fade-in">
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex [&>button]:size-11">
        <ShootingStars />
        <ThemeSwitcher />
      </div>
      <header className="flex flex-col items-center text-center">
        <h1
          aria-label={`${name}, ${fullName}`}
          className="flex flex-col items-center min-[360px]:flex-row min-[360px]:flex-wrap min-[360px]:justify-center gap-x-[0.3em] text-[min(2.25rem,11vw)] min-[360px]:text-[clamp(1.125rem,6vw,2.75rem)] leading-tight font-bold bg-clip-text text-transparent forced-colors:text-[CanvasText] bg-linear-to-r from-primary to-primary-alt"
        >
          <span>{name}</span>
          {/* \uFE0E keeps the star a text glyph instead of an emoji. */}
          <span className="inline-block cursor-default text-foreground transition-transform hover:scale-125 motion-safe:animate-[spin_3s_ease-in-out]">
            {"✴\uFE0E"}
          </span>
          <span>{fullName}</span>
        </h1>
        <p className="mt-4 text-balance text-base sm:text-lg text-muted-foreground">
          <q>{quote}</q>
        </p>
        <div className="mt-6 flex gap-4 sm:gap-6">
          {Object.values(links).map(({ title, href, icon: Icon }) => (
            <Button
              key={href}
              variant="gradient_x"
              size="icon"
              className="tap text-primary-foreground h-10 w-12 sm:h-12 sm:w-14 [&_svg]:w-6 [&_svg]:h-6 sm:[&_svg]:w-7 sm:[&_svg]:h-7"
              asChild
            >
              <a href={href} title={title} {...newTab(title)}>
                <Icon />
              </a>
            </Button>
          ))}
        </div>
      </header>

      <div className="flex flex-col gap-12">
        <Section title="Projects">
          <WorkCards works={projects} />
          <p className="text-center">
            <TypographyLink
              href={links.github.href}
              className="tap"
              {...newTab(`All projects on ${links.github.title}`)}
            >
              All projects on {links.github.title}
            </TypographyLink>
          </p>
        </Section>

        <Section title="Research">
          <WorkCards works={research} />
          {research.length === 0 && (
            <p className="text-center text-balance text-muted-foreground">
              Unfortunately, there are still no research projects. 😔 Check back
              later.
            </p>
          )}
        </Section>

        <Section title="Contact">
          <div className="flex flex-col gap-4 text-center text-balance">
            <p>Want to get to know me or just chat?</p>
            <ul className="flex flex-col gap-2 w-fit self-center pl-5 text-left list-['✴︎_'] marker:text-primary">
              <li>You can meet me IRL.</li>
              <li>You can reach me through someone who knows me.</li>
              <li>
                You can send me an InMail on{" "}
                <TypographyLink
                  href={links.linkedin.href}
                  className="tap"
                  {...newTab(links.linkedin.title)}
                >
                  {links.linkedin.title}
                </TypographyLink>
                .
              </li>
            </ul>
            <p>
              I&apos;m busy with my own stuff nowadays, so I might be slow to
              respond, and I might not be able to reply to every message.
            </p>
            <p className="text-sm text-muted-foreground">
              <strong>Note for recruiters:</strong> Message me on LinkedIn to
              ask for my CV or talk about opportunities.
            </p>
          </div>
        </Section>
      </div>
    </main>
  );
}

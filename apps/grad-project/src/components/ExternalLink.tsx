import type { ReactNode } from "react";
import { cn } from "@melikechan/ui/utils";

interface ExternalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export function ExternalLink({ href, className, children }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "text-primary font-bold underline underline-offset-2 hover:text-primary-alt transition-colors",
        className,
      )}
    >
      {children}
    </a>
  );
}

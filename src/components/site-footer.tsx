import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navItems, site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border">
      <div className="container-page py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-[10px] border border-border bg-surface-2 text-[13px] font-semibold">
                VV
              </span>
              <span className="text-[0.95rem] font-medium tracking-tight">
                {site.name}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              AI Engineer building practical machine learning, NLP and
              multi-agent systems.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
              >
                <GithubIcon className="size-4" />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
              >
                <LinkedinIcon className="size-4" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Send an email"
                className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
              >
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-soft transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
              Elsewhere
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-soft transition-colors hover:text-accent"
                >
                  GitHub <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-soft transition-colors hover:text-accent"
                >
                  LinkedIn <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-1.5 text-ink-soft transition-colors hover:text-accent"
                >
                  Email <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-soft transition-colors hover:text-accent"
                >
                  Resume <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em]">
            {site.location} · Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}

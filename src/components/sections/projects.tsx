import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ProjectCard } from "@/components/project-card";
import { GithubIcon } from "@/components/brand-icons";
import { projects, site } from "@/lib/site";

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="absolute inset-x-0 top-0 hairline" aria-hidden="true" />
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              index="03"
              label="Projects"
              title={
                <span id="projects-title">
                  Selected <em className="italic text-accent">work.</em>
                </span>
              }
              description="Three systems built end to end — a multi-agent planner, an ML-powered web application and an LLM-based NLU workbench."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={site.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-4 py-2.5 text-[0.8rem] font-medium transition-colors hover:border-foreground/25 hover:bg-surface-2"
            >
              <GithubIcon className="size-4" />
              All repositories
              <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 space-y-16 md:mt-16 md:space-y-24">
          {projects.map((project, index) => (
            <div key={project.slug}>
              {index > 0 && (
                <div className="mb-16 h-px w-full bg-border/70 md:mb-24" aria-hidden="true" />
              )}
              <ProjectCard project={project} reverse={index % 2 === 1} />
            </div>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-col items-start justify-between gap-5 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center md:mt-24 md:p-8">
            <div>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
                More experiments
              </p>
              <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">
                Additional notebooks, prototypes and coursework live on my
                GitHub alongside the featured projects.
              </p>
            </div>
            <Link
              href="/#contact"
              className="group inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-foreground px-5 text-[0.8rem] font-medium text-background transition-opacity hover:opacity-90"
            >
              Get in touch
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

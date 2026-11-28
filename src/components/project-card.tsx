import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { ProjectVisual } from "@/components/project-visual";
import { GithubIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";
import type { Project } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  reverse,
}: {
  project: Project;
  reverse?: boolean;
}) {
  const isLive = Boolean(project.demo);

  return (
    <Reveal as="article" className="group/project">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div
          className={cn(
            "lg:col-span-7",
            reverse ? "lg:order-2" : "lg:order-1",
          )}
        >
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.name} project details`}
            className={cn(
              "relative block overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-lift",
              isLive && "ring-1 ring-accent/20",
            )}
          >
            <div className="aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-[4/3]">
              <ProjectVisual visual={project.visual} />
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-foreground/5" />
            {isLive && (
              <span className="absolute right-4 top-14 inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-background/85 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-accent backdrop-blur-sm">
                <span className="size-1.5 animate-pulse rounded-full bg-accent" />
                Live demo
              </span>
            )}
          </Link>
        </div>

        <div
          className={cn(
            "lg:col-span-5",
            reverse ? "lg:order-1" : "lg:order-2",
          )}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.62rem] tracking-[0.16em] text-accent">
              {project.index}
            </span>
            <span className="h-px w-6 bg-border" aria-hidden="true" />
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
              {project.category}
            </span>
          </div>

          <h3 className="mt-4 font-serif text-[clamp(1.9rem,3.4vw,2.5rem)] leading-[1.06] tracking-[-0.02em]">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-accent"
            >
              {project.name}
            </Link>
          </h3>

          <p className="mt-3 text-[0.95rem] leading-[1.7] text-muted-foreground">
            {project.summary}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3 border-y border-border py-4">
            {project.highlights.map((item) => (
              <div key={item.label}>
                <p className="font-serif text-lg leading-none text-foreground">
                  {item.value}
                </p>
                <p className="mt-1.5 font-mono text-[0.52rem] uppercase leading-tight tracking-[0.12em] text-muted-foreground">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href={`/projects/${project.slug}`}
              className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
            >
              <span className="link-underline">View project details</span>
              <ArrowRight className="size-4 text-accent transition-transform duration-300 group-hover/link:translate-x-0.5" />
            </Link>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent"
              >
                <ExternalLink className="size-[15px]" />
                <span className="link-underline">Live demo</span>
              </a>
            )}

            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <GithubIcon className="size-[15px]" />
              GitHub
              <ArrowUpRight className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
} from "lucide-react";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { GithubIcon } from "@/components/brand-icons";
import { projects, site } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${site.name}`,
      description: project.summary,
      type: "article",
      url: `/projects/${project.slug}`,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `${project.name} — ${site.name}`,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="pt-28 md:pt-36">
      <div className="container-page">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 text-[0.8rem] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
          All projects
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[0.62rem] tracking-[0.16em] text-accent">
                {project.index}
              </span>
              <span className="h-px w-6 bg-border" aria-hidden="true" />
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
                {project.category}
              </span>
              <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted-foreground">
                {project.year}
              </span>
            </div>

            <h1 className="mt-5 font-serif text-[clamp(2.6rem,6.5vw,4.6rem)] leading-[0.98] tracking-[-0.025em]">
              {project.name}
              <span className="text-accent">.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-[1.05rem] leading-[1.65] text-ink-soft sm:text-[1.15rem]">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:justify-end">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
              >
                <ExternalLink className="size-4" />
                Live demo
              </a>
            )}
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-surface-2/60 px-5 text-sm font-medium transition-colors hover:border-foreground/25 hover:bg-surface-2"
            >
              <GithubIcon className="size-4" />
              GitHub
              <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 border-y border-border py-5 sm:grid-cols-4">
          {project.details.map((detail) => (
            <div key={detail.label}>
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground">
                {detail.label}
              </p>
              <p className="mt-1.5 text-[0.85rem] font-medium text-foreground">
                {detail.value}
              </p>
            </div>
          ))}
        </div>

        <Reveal className="mt-8">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/9]">
            <ProjectVisual visual={project.visual} />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                Overview
              </h2>
              <p className="mt-4 text-[1.05rem] leading-[1.8] text-ink-soft">
                {project.summary}
              </p>
            </Reveal>

            <Reveal>
              <div className="mt-10">
                <h2 className="font-serif text-2xl tracking-tight">
                  The problem
                </h2>
                <p className="mt-3 text-[0.95rem] leading-[1.8] text-muted-foreground">
                  {project.problem}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-9">
                <h2 className="font-serif text-2xl tracking-tight">
                  The solution
                </h2>
                <p className="mt-3 text-[0.95rem] leading-[1.8] text-muted-foreground">
                  {project.solution}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-10">
                <h2 className="font-serif text-2xl tracking-tight">
                  How it works
                </h2>
                <ol className="mt-5 space-y-0">
                  {project.architecture.map((step, index) => (
                    <li
                      key={step}
                      className="group flex gap-4 border-b border-border py-4 last:border-0"
                    >
                      <span className="mt-0.5 font-mono text-[0.62rem] tracking-[0.12em] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.92rem] leading-relaxed text-ink-soft">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-10">
                <h2 className="font-serif text-2xl tracking-tight">
                  Key features
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-border bg-surface">
                        <Check className="size-2.5 text-accent" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
                <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted-foreground">
                  Tech stack
                </h2>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 space-y-3 border-t border-border pt-5">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between text-[0.85rem] text-ink-soft transition-colors hover:text-foreground"
                  >
                    <span className="flex items-center gap-2">
                      <GithubIcon className="size-4" /> Source code
                    </span>
                    <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between text-[0.85rem] text-ink-soft transition-colors hover:text-foreground"
                    >
                      <span className="flex items-center gap-2">
                        <ExternalLink className="size-4" /> Live application
                      </span>
                      <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-border bg-surface p-6">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted-foreground">
                  At a glance
                </p>
                <dl className="mt-3 space-y-3">
                  {project.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-[0.78rem] text-muted-foreground">
                        {item.label}
                      </dt>
                      <dd className="font-serif text-lg leading-none">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </aside>
        </div>

        <Reveal className="mt-16 md:mt-24">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 transition-all hover:border-foreground/20 hover:shadow-soft sm:flex-row sm:items-center md:p-8"
          >
            <div>
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">
                Next project
              </p>
              <p className="mt-2 font-serif text-2xl tracking-tight transition-colors group-hover:text-accent">
                {nextProject.name}
              </p>
            </div>
            <span className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 group-hover:border-accent/40 group-hover:text-accent">
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}

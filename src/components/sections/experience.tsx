import { Briefcase, Check } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { experience } from "@/lib/site";

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="absolute inset-x-0 top-0 hairline" aria-hidden="true" />
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading
                index="04"
                label="Experience"
                title={
                  <span id="experience-title">
                    Where I&apos;ve <em className="italic text-accent">worked.</em>
                  </span>
                }
                description="Hands-on exposure to real datasets and the practical work behind data-driven systems."
              />
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <div className="relative pl-6 sm:pl-8">
                <span
                  className="absolute left-0 top-2 h-[calc(100%-0.5rem)] w-px bg-border"
                  aria-hidden="true"
                />
                <span
                  className="absolute -left-[5px] top-2 size-[11px] rounded-full border-2 border-background bg-accent"
                  aria-hidden="true"
                />

                <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
                  <div className="flex flex-col gap-4 border-b border-border p-6 sm:flex-row sm:items-start sm:justify-between sm:p-7">
                    <div className="flex items-start gap-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-surface-2 text-accent">
                        <Briefcase className="size-[18px]" strokeWidth={1.6} />
                      </span>
                      <div>
                        <h3 className="text-[1.05rem] font-medium tracking-tight">
                          {experience.role}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {experience.company}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted-foreground">
                        Internship
                      </span>
                      <span className="rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted-foreground">
                        {experience.location}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <p className="max-w-2xl text-[0.92rem] leading-[1.75] text-ink-soft">
                      {experience.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {experience.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-1 grid size-4 shrink-0 place-items-center rounded-full border border-border bg-surface-2">
                            <Check className="size-2.5 text-accent" strokeWidth={3} />
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-5">
                      {experience.stack.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

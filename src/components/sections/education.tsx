import { Award, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { certifications, education } from "@/lib/site";

export function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="absolute inset-x-0 top-0 hairline" aria-hidden="true" />
      <div className="container-page">
        <Reveal>
          <SectionHeading
            index="05"
            label="Education"
            title={
              <span id="education-title">
                Education &amp; <em className="italic text-accent">credentials.</em>
              </span>
            }
            description="A computer engineering foundation, extended by focused study in generative AI and Java."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <Reveal delay={0.06} className="lg:col-span-7 lg:h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8">
              <div
                className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/8 blur-3xl"
                aria-hidden="true"
              />
              <div className="flex items-start justify-between gap-6">
                <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface-2 text-accent">
                  <GraduationCap className="size-5" strokeWidth={1.6} />
                </span>
                <div className="text-right">
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground">
                    Graduating
                  </p>
                  <p className="font-serif text-2xl leading-none">
                    {education.graduation}
                  </p>
                </div>
              </div>

              <h3 className="mt-6 max-w-md text-[1.25rem] font-medium leading-snug tracking-tight">
                {education.degree}
              </h3>
              <p className="mt-1.5 text-[0.95rem] text-ink-soft">
                {education.field}
              </p>

              <p className="mt-4 max-w-md text-[0.85rem] leading-relaxed text-muted-foreground">
                {education.note}
              </p>

              <div className="mt-auto flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-accent" />
                  {education.university}
                </p>
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground">
                  Class of {education.graduation}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="mb-3 flex items-center justify-between px-1">
                <h3 className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                  Certifications
                </h3>
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground/70">
                  {certifications.length} credentials
                </span>
              </div>
            </Reveal>

            <Stagger className="space-y-3">
              {certifications.map((cert) => (
                <StaggerItem key={cert.title}>
                  <div className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-all duration-300 hover:border-foreground/20 hover:shadow-soft">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border bg-surface-2 text-accent transition-colors group-hover:border-accent/30">
                      <Award className="size-4" strokeWidth={1.6} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[0.88rem] font-medium">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted-foreground">
                        {cert.issuer} · {cert.kind}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.2}>
              <div className="mt-3 rounded-xl border border-dashed border-border/90 p-4">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground">
                  Continuous learning
                </p>
                <p className="mt-2 text-[0.83rem] leading-relaxed text-ink-soft">
                  Currently deepening my work in LLM application design, agent
                  orchestration and model evaluation.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

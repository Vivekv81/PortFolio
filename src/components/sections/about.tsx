import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { about } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                index="01"
                label="About"
                title={
                  <span id="about-title">
                    A little about{" "}
                    <em className="italic text-accent">me.</em>
                  </span>
                }
              />
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-8 text-[1.2rem] leading-[1.6] tracking-[-0.01em] text-foreground sm:text-[1.32rem]">
                {about.intro}
              </p>
            </Reveal>

            <div className="mt-5 space-y-5">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={0.12 + index * 0.06}>
                  <p className="max-w-2xl text-[0.95rem] leading-[1.8] text-muted-foreground">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.24}>
              <a
                href="#contact"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <span className="link-underline">Let&apos;s work together</span>
                <ArrowUpRight className="size-4 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.16}>
              <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-1 shadow-soft">
                <div className="rounded-[calc(1rem-2px)] bg-surface-2/50 p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                      Profile
                    </span>
                    <span className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted-foreground">
                      <span className="size-1.5 rounded-full bg-accent" />
                      Available
                    </span>
                  </div>

                  <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-7">
                    {about.facts.map((fact) => (
                      <div key={fact.label}>
                        <dt className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted-foreground">
                          {fact.label}
                        </dt>
                        <dd className="mt-2 text-[0.88rem] font-medium leading-snug text-foreground">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-7 border-t border-border pt-5">
                    <p className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted-foreground">
                      Approach
                    </p>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                      Start from the problem, prototype quickly, evaluate
                      honestly, then refine the system around real usage.
                    </p>
                  </div>
                </div>
                <div
                  className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-accent/10 blur-2xl"
                  aria-hidden="true"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

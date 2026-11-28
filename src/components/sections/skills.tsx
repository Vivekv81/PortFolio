import {
  BarChart3,
  BrainCircuit,
  Code2,
  Terminal,
  Workflow,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { skillGroups } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons = [Code2, BrainCircuit, BarChart3, Workflow, Terminal];

const spans = [
  "lg:col-span-2",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-6",
];

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="absolute inset-x-0 top-0 hairline" aria-hidden="true" />
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              index="02"
              label="Skills"
              title={
                <span id="skills-title">
                  Tools I use to{" "}
                  <em className="italic text-accent">build.</em>
                </span>
              }
              description="A working toolkit across the AI stack — from data preparation and model evaluation to the interfaces that make systems usable."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xs font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground md:text-right">
              Every tool listed is grounded in hands-on project work.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, index) => {
            const Icon = icons[index] ?? Code2;
            return (
              <StaggerItem
                key={group.title}
                className={cn("h-full", spans[index])}
              >
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-soft">
                  <div
                    className="pointer-events-none absolute -right-12 -top-12 size-28 rounded-full bg-accent/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between">
                    <span className="grid size-9 place-items-center rounded-[10px] border border-border bg-surface-2 text-accent">
                      <Icon className="size-4" strokeWidth={1.6} />
                    </span>
                    <span className="font-mono text-[0.58rem] tracking-[0.16em] text-muted-foreground/60">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[0.95rem] font-medium tracking-tight">
                    {group.title}
                  </h3>
                  <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
                    {group.caption}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="tag transition-colors duration-200 hover:border-accent/40 hover:text-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

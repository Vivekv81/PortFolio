import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { contact, site } from "@/lib/site";

const channels = [
  {
    label: "LinkedIn",
    value: "in/vivek-visave",
    href: site.socials.linkedin,
    icon: LinkedinIcon,
  },
  {
    label: "GitHub",
    value: "vivekv81",
    href: site.socials.github,
    icon: GithubIcon,
  },
  {
    label: "Location",
    value: site.location,
    href: undefined,
    icon: MapPin,
  },
];

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="absolute inset-x-0 top-0 hairline" aria-hidden="true" />
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-soft">
            <div className="grid-bg absolute inset-0 opacity-50" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -left-24 top-0 size-[420px] rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)] blur-2xl"
              aria-hidden="true"
            />
            <div className="relative grid gap-10 p-6 sm:p-9 lg:grid-cols-12 lg:gap-12 lg:p-12">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-accent">
                    06
                  </span>
                  <span className="h-px w-8 bg-accent/50" aria-hidden="true" />
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
                    Contact
                  </span>
                </div>

                <h2
                  id="contact-title"
                  className="mt-5 font-serif text-[clamp(2rem,4.4vw,3.1rem)] leading-[1.04] tracking-[-0.02em]"
                >
                  Have an interesting opportunity or{" "}
                  <em className="italic text-accent">project</em> in mind?
                </h2>

                <p className="mt-4 max-w-md text-[0.95rem] leading-[1.75] text-muted-foreground">
                  {contact.supporting}
                </p>

                <a
                  href={`mailto:${site.email}`}
                  className="group mt-8 flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-2/70 p-4 transition-colors hover:border-accent/40 hover:bg-surface-2"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-surface text-accent">
                      <Mail className="size-4" strokeWidth={1.7} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground">
                        Email
                      </span>
                      <span className="mt-0.5 block truncate text-[0.9rem] font-medium">
                        {site.email}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {channels.map((channel) => {
                    const Icon = channel.icon;
                    const content = (
                      <>
                        <span className="flex min-w-0 items-center gap-2.5">
                          <Icon className="size-[15px] shrink-0 text-muted-foreground" />
                          <span className="truncate text-[0.83rem] text-ink-soft">
                            {channel.value}
                          </span>
                        </span>
                        {channel.href && (
                          <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                        )}
                      </>
                    );

                    const className =
                      "group flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-2/50 px-4 py-3 transition-colors hover:border-foreground/20 hover:bg-surface-2";

                    return channel.href ? (
                      <a
                        key={channel.label}
                        href={channel.href}
                        target={channel.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          channel.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className={className}
                        aria-label={`${channel.label}: ${channel.value}`}
                      >
                        {content}
                      </a>
                    ) : (
                      <div key={channel.label} className={className}>
                        {content}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={site.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-4 py-2.5 text-[0.8rem] font-medium transition-colors hover:border-foreground/25 hover:bg-surface-2"
                  >
                    <Download className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground" />
                    Download Resume
                    <ArrowUpRight className="size-3 text-muted-foreground/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <span className="inline-flex items-center gap-2 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-accent" />
                    Maharashtra, India · IST
                  </span>
                </div>

                <div className="mt-8 rounded-xl border border-dashed border-border/80 p-4">
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground">
                    Good fit for
                  </p>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-soft">
                    AI Engineer, ML Engineer, Generative AI Engineer and
                    Software Engineer roles — plus applied AI research or
                    product collaborations.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

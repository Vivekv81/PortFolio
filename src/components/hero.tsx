import Link from "next/link";
import { ArrowDownRight, ArrowRight, Download, MapPin, Sparkles } from "lucide-react";
import { NeuralCanvas } from "@/components/neural-canvas";
import { Portrait } from "@/components/portrait";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40"
    >
      <div
        className="grid-bg absolute inset-0 opacity-70 [mask-image:radial-gradient(120%_100%_at_50%_0%,black,transparent_78%)]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-20 top-0 h-[520px] w-[560px] opacity-80 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)] lg:right-0 lg:h-[680px] lg:w-[760px]"
        aria-hidden="true"
      >
        <NeuralCanvas />
      </div>
      <div
        className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)] blur-2xl"
        aria-hidden="true"
      />
      <div className="noise" aria-hidden="true" />

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div
              className="animate-in-up flex flex-wrap items-center gap-3"
              style={{ animationDelay: "0.02s" }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/70 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-soft shadow-soft">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                </span>
                {site.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
                <MapPin className="size-3" /> {site.location}
              </span>
            </div>

            <p
              className="animate-in-up mt-8 font-mono text-[0.68rem] uppercase tracking-[0.28em] text-accent delay-1"
              style={{ animationDelay: "0.08s" }}
            >
              AI Engineer
            </p>

            <h1
              id="hero-title"
              className="animate-in-up mt-3 font-serif text-[clamp(3.4rem,9vw,6.4rem)] leading-[0.92] tracking-[-0.025em] delay-1"
              style={{ animationDelay: "0.12s" }}
            >
              Vivek Visave<span className="text-accent">.</span>
            </h1>

            <p
              className="animate-in-up mt-7 max-w-xl text-balance text-[1.35rem] font-normal leading-[1.35] tracking-[-0.01em] text-ink-soft sm:text-[1.55rem] delay-2"
              style={{ animationDelay: "0.18s" }}
            >
              Building{" "}
              <em className="font-serif italic text-foreground">intelligent systems</em>{" "}
              that turn complex problems into useful products.
            </p>

            <p
              className="animate-in-up mt-5 max-w-xl text-[0.95rem] leading-[1.75] text-muted-foreground delay-3"
              style={{ animationDelay: "0.24s" }}
            >
              {site.supporting}
            </p>

            <div
              className="animate-in-up mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center delay-3"
              style={{ animationDelay: "0.3s" }}
            >
              <Link
                href="#projects"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
              >
                Explore My Projects
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-surface-2/60 px-5 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-surface-2"
              >
                <Download className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                Download Resume
              </a>
              <Link
                href="#contact"
                className="group inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Let&apos;s Connect
                <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>
            </div>

            <div
              className="animate-in-up mt-10 flex items-center gap-5 delay-4"
              style={{ animationDelay: "0.36s" }}
            >
              <div className="flex items-center gap-2">
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="grid size-9 place-items-center rounded-full border border-border bg-surface-2/50 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-foreground/25 hover:text-foreground"
                >
                  <GithubIcon className="size-[15px]" />
                </a>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="grid size-9 place-items-center rounded-full border border-border bg-surface-2/50 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-foreground/25 hover:text-foreground"
                >
                  <LinkedinIcon className="size-[15px]" />
                </a>
              </div>
              <span className="h-4 w-px bg-border" />
              <a
                href={`mailto:${site.email}`}
                className="link-underline text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {site.email}
              </a>
            </div>
          </div>

          <div className="relative lg:col-span-5 lg:pl-6">
            <div
              className="animate-in-up relative mx-auto max-w-[340px] sm:max-w-[380px] lg:max-w-none"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="relative rounded-[1.6rem] border border-border bg-surface-2/60 p-2.5 shadow-lift backdrop-blur-sm">
                <Portrait />
              </div>

              <div className="absolute -left-3 top-10 hidden rounded-xl border border-border bg-surface-2/90 px-3.5 py-2.5 shadow-soft backdrop-blur-sm sm:block lg:-left-8">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-3.5 text-accent" />
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                    Focus
                  </span>
                </div>
                <p className="mt-1 text-[0.8rem] font-medium">Multi-agent AI</p>
              </div>

              <div className="absolute -bottom-5 right-3 rounded-xl border border-border bg-surface-2/90 px-3.5 py-2.5 shadow-soft backdrop-blur-sm sm:right-4 lg:-right-5">
                <div className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-accent" />
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                    Building
                  </span>
                </div>
                <p className="mt-1 text-[0.8rem] font-medium">LLM applications</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-border pt-5 lg:mt-24">
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
            Applied AI · NLP · Machine Learning
          </span>
          <a
            href="#about"
            className="group hidden items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground sm:flex"
          >
            Scroll
            <span className="grid size-6 place-items-center rounded-full border border-border transition-colors group-hover:border-foreground/30">
              <ArrowDownRight className="size-3 rotate-45" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

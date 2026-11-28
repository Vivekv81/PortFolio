import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-24">
      <div
        className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(80%_70%_at_50%_40%,black,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-accent">
            404 — Not found
          </p>
          <p
            className="mt-6 font-serif text-[clamp(5rem,18vw,10rem)] leading-none tracking-[-0.04em] text-foreground/90"
            aria-hidden="true"
          >
            4<span className="text-accent">0</span>4
          </p>
          <h1 className="mt-4 font-serif text-3xl tracking-tight">
            This page drifted off the map.
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            The link may be broken or the page may have moved. Let&apos;s get you
            back to something useful.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              Back home
            </Link>
            <Link
              href="/#projects"
              className="group inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface-2/60 px-5 text-sm font-medium transition-colors hover:border-foreground/25 hover:bg-surface-2"
            >
              View projects
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

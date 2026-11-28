import Image from "next/image";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Portrait({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-[4/5] w-full overflow-hidden rounded-[1.4rem] border border-border bg-surface",
        className,
      )}
    >
      {site.photo ? (
        <Image
          src={site.photo}
          alt={`Portrait of ${site.name}`}
          fill
          priority
          sizes="(min-width: 1024px) 380px, 80vw"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0">
          <div className="grid-bg absolute inset-0 opacity-80" aria-hidden="true" />
          <div
            className="absolute inset-0 bg-[radial-gradient(120%_90%_at_70%_0%,var(--accent-soft),transparent_60%)]"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />

          <span className="absolute left-4 top-4 size-4 border-l border-t border-foreground/20" />
          <span className="absolute right-4 top-4 size-4 border-r border-t border-foreground/20" />
          <span className="absolute bottom-4 left-4 size-4 border-b border-l border-foreground/20" />
          <span className="absolute bottom-4 right-4 size-4 border-b border-r border-foreground/20" />

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-sans text-[4.5rem] font-light leading-none tracking-[0.14em] text-foreground/75 sm:text-[5rem]">
              VV
            </span>
            <span className="mt-4 h-px w-10 bg-foreground/15" aria-hidden="true" />
            <span className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.28em] text-muted-foreground">
              Portrait reserved
            </span>
          </div>

          <div className="absolute inset-x-4 bottom-5 flex items-center gap-2 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground/80">
            <span className="size-1.5 rounded-full bg-accent animate-pulse-soft" />
            <span>{site.location}</span>
          </div>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[1.4rem] ring-1 ring-inset ring-foreground/5" />
    </div>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  index,
  label,
  title,
  description,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3",
          align === "center" && "justify-center",
        )}
      >
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-accent">
          {index}
        </span>
        <span className="h-px w-8 bg-accent/50" aria-hidden="true" />
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
          {label}
        </span>
      </div>
      <h2 className="mt-5 font-serif text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[1.05] tracking-[-0.02em]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-[0.95rem] leading-[1.75] text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}

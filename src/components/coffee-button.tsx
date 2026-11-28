"use client";

import * as React from "react";
import { Coffee } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function CoffeeButton({ className }: { className?: string }) {
  const [active, setActive] = React.useState(false);

  return (
    <div className="relative flex items-center">
      <a
        href={site.coffee}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Buy me a coffee"
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        className={cn(
          "group grid size-9 place-items-center rounded-full border border-border bg-surface-2/40 text-ink-soft",
          "transition-[color,border-color,background-color,transform] duration-300",
          "hover:-translate-y-0.5 hover:border-brand/50 hover:bg-brand-soft hover:text-brand",
          className,
        )}
      >
        <Coffee
          className="size-[16px] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
          strokeWidth={1.6}
        />
      </a>
      <span
        role="tooltip"
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-1/2 top-full z-10 mt-2.5 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-ink-soft shadow-soft",
          "transition-[opacity,transform] duration-200 ease-out",
          active
            ? "translate-y-0 opacity-100"
            : "-translate-y-1 opacity-0",
        )}
      >
        Buy me a coffee
      </span>
    </div>
  );
}

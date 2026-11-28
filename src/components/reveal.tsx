"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li" | "article";
};

const TAGS = {
  div: "div",
  section: "section",
  li: "li",
  article: "article",
} as const;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useReveal<T extends HTMLElement>(delay: number) {
  const ref = React.useRef<T | null>(null);

  React.useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (prefersReducedMotion()) return;
    if (typeof IntersectionObserver === "undefined") return;

    const rect = node.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.92;
    if (inView) return;

    node.dataset.reveal = "hidden";
    node.style.transitionDelay = `${delay}s`;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.dataset.reveal = "shown";
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [delay]);

  return ref;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y,
  as = "div",
}: RevealProps) {
  const ref = useReveal<HTMLElement>(delay);
  const Tag = TAGS[as];

  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", className)}
      style={y !== undefined ? { ["--reveal-y" as string]: `${y}px` } : undefined}
    >
      {children}
    </Tag>
  );
}

export function Stagger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("stagger", className)}>{children}</div>;
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useReveal<HTMLDivElement>(0);
  return (
    <div ref={ref} className={cn("reveal", className)}>
      {children}
    </div>
  );
}

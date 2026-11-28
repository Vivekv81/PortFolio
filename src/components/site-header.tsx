"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { navItems, site } from "@/lib/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { ThemeToggle } from "@/components/theme-toggle";
import { CoffeeButton } from "@/components/coffee-button";
import { VvMonogram } from "@/components/vv-monogram";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { cn } from "@/lib/utils";

const SECTION_IDS = navItems.map((item) => item.id);
const TOP_OFFSET = 96;
const SCROLL_DELTA = 8;

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const active = useActiveSection(SECTION_IDS);
  const lastY = React.useRef(0);
  const frame = React.useRef(0);
  const dialogRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    lastY.current = window.scrollY;

    const update = () => {
      frame.current = 0;
      const y = window.scrollY;
      const delta = y - lastY.current;

      setScrolled(y > 12);

      if (Math.abs(delta) < SCROLL_DELTA) return;

      if (y <= TOP_OFFSET) setHidden(false);
      else if (delta > 0) setHidden(true);
      else setHidden(false);

      lastY.current = y;
    };

    const onScroll = () => {
      if (frame.current) return;
      frame.current = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  React.useEffect(() => {
    if (!open) return;
    setHidden(false);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    const focusTimer = window.setTimeout(() => dialogRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isHidden = hidden && !open;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to content
      </a>

      <header
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-50 will-change-[translate,opacity]",
          "transition-[translate,opacity,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isHidden
            ? "pointer-events-none -translate-y-full opacity-0"
            : "translate-y-0 opacity-100",
          scrolled || open
            ? "glass border-b border-border"
            : "border-b border-transparent",
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
          <Link
            href="/"
            aria-label={`${site.name} — home`}
            className="group -ml-0.5 flex items-center rounded-full py-1.5 pr-2"
          >
            <VvMonogram className="h-9 w-auto md:h-[2.4rem]" />
          </Link>

          <div className="flex items-center gap-2">
            <CoffeeButton />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="group grid size-9 place-items-center rounded-full border border-border bg-surface-2/40 text-foreground transition-[color,border-color,background-color] duration-300 hover:border-brand/50 hover:bg-brand-soft hover:text-brand"
            >
              {open ? (
                <X className="size-[17px]" strokeWidth={1.7} />
              ) : (
                <Menu className="size-[17px]" strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-background outline-none"
          >
            <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="noise" aria-hidden="true" />

            <div className="relative flex min-h-full flex-col px-6 pb-12 pt-24 md:px-10 md:pt-28">
              <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.4fr_0.9fr] lg:gap-16 lg:pt-6">
                <div>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground">
                    Navigate
                  </p>
                  <nav aria-label="Site" className="mt-5 flex flex-col">
                    {navItems.map((item, index) => {
                      const isActive = pathname === "/" && active === item.id;
                      return (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.06 + index * 0.035,
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <Link
                            href={item.href}
                            onClick={() => setOpen(false)}
                            aria-current={isActive ? "true" : undefined}
                            className="group flex items-baseline justify-between gap-6 border-b border-border py-3.5 md:py-4"
                          >
                            <span
                              className={cn(
                                "font-serif text-[2rem] leading-none tracking-tight transition-colors duration-300 md:text-[2.5rem]",
                                isActive
                                  ? "text-brand"
                                  : "text-foreground group-hover:text-brand",
                              )}
                            >
                              {item.label}
                            </span>
                            <span className="flex items-center gap-3 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">
                              {isActive && (
                                <span className="size-1.5 rounded-full bg-brand" />
                              )}
                              0{index + 1}
                            </span>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </nav>
                </div>

                <div className="flex flex-col gap-8 lg:pt-10">
                  <div>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground">
                      Elsewhere
                    </p>
                    <div className="mt-4 flex flex-col gap-2.5">
                      <a
                        href={site.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-12 items-center justify-between rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
                      >
                        <span className="flex items-center gap-2">
                          <Download className="size-4" /> Download Resume
                        </span>
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                      <div className="grid grid-cols-2 gap-2.5">
                        <a
                          href={site.socials.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-11 items-center justify-center gap-2 rounded-full border border-border text-sm text-ink-soft transition-colors hover:border-brand/40 hover:text-brand"
                        >
                          <GithubIcon className="size-4" /> GitHub
                        </a>
                        <a
                          href={site.socials.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-11 items-center justify-center gap-2 rounded-full border border-border text-sm text-ink-soft transition-colors hover:border-brand/40 hover:text-brand"
                        >
                          <LinkedinIcon className="size-4" /> LinkedIn
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto flex flex-col gap-3 border-t border-border pt-6">
                    <a
                      href={`mailto:${site.email}`}
                      className="link-underline inline-flex w-fit items-center gap-1.5 text-sm text-ink-soft"
                    >
                      {site.email}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">
                      {site.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

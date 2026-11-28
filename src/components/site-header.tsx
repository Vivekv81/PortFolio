"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { navItems, site } from "@/lib/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { ThemeToggle } from "@/components/theme-toggle";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { cn } from "@/lib/utils";

const SECTION_IDS = navItems.map((item) => item.id);

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const active = useActiveSection(SECTION_IDS);
  const isHome = pathname === "/";

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || open
            ? "glass border-b border-border"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
          <Link
            href="/"
            className="group flex items-center gap-2.5"
            aria-label={`${site.name} — home`}
          >
            <span className="relative grid size-9 place-items-center overflow-hidden rounded-[10px] border border-border bg-surface-2 text-[13px] font-semibold tracking-tight shadow-soft">
              <span className="relative z-10">VV</span>
              <span className="absolute inset-0 bg-gradient-to-br from-accent/12 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[0.92rem] font-medium tracking-tight">
                {site.name}
              </span>
              <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
                {site.role}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {navItems.map((item) => {
              const isActive = isHome && active === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-3 py-2 text-[0.82rem] transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-px h-px bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden h-9 items-center gap-2 rounded-full bg-foreground px-4 text-[0.8rem] font-medium text-background transition-all hover:opacity-90 sm:flex"
            >
              <Download className="size-[14px] transition-transform duration-300 group-hover:translate-y-0.5" />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-9 place-items-center rounded-full border border-border bg-surface-2/50 text-foreground transition-colors hover:bg-surface-2 lg:hidden"
            >
              {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-background lg:hidden"
          >
            <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative flex h-full flex-col overflow-y-auto px-6 pb-10 pt-24">
              <nav aria-label="Mobile" className="flex flex-col">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + index * 0.04, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline justify-between border-b border-border py-4"
                    >
                      <span className="font-serif text-3xl tracking-tight">
                        {item.label}
                      </span>
                      <span className="font-mono text-[0.65rem] text-muted-foreground">
                        0{index + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-foreground text-sm font-medium text-background"
                >
                  <Download className="size-4" /> Download Resume
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={site.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center justify-center gap-2 rounded-full border border-border text-sm text-ink-soft"
                  >
                    <GithubIcon className="size-4" /> GitHub
                  </a>
                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center justify-center gap-2 rounded-full border border-border text-sm text-ink-soft"
                  >
                    <LinkedinIcon className="size-4" /> LinkedIn
                  </a>
                </div>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 inline-flex items-center gap-1.5 self-center text-sm text-muted-foreground"
                >
                  {site.email}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>

              <div className="mt-auto pt-8 text-center font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                {site.location}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

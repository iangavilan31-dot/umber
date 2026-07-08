"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui";

const LINKS = [
  { href: "#why", label: "Why it matters" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "Pricing & FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled || open
          ? "border-b border-line bg-canvas/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container>
        <nav aria-label="Main" className="flex h-16 items-center justify-between">
          <a href="#top" className="flex items-baseline gap-1.5 text-[1.0625rem] font-semibold tracking-[-0.01em]">
            Umber
            <span className="font-normal text-ink-2">Studio</span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.9063rem] text-ink-2 transition-colors duration-150 hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#book"
              className="inline-flex h-10 items-center rounded-full bg-ink px-5 text-[0.875rem] font-medium text-canvas transition-[transform,background-color] duration-150 hover:bg-white active:scale-[0.97]"
            >
              Book a call
            </a>
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink md:hidden"
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-200 ${
                  open ? "translate-y-[5.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-px w-full bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-200 ${
                  open ? "-translate-y-[5.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>
      </Container>

      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-canvas/95 backdrop-blur-md md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-[1rem] text-ink-2 hover:bg-surface-2 hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-ink px-5 font-medium text-canvas"
            >
              Book a call
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

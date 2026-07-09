"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#inspect", label: "Approach" },
  { href: "#faq", label: "FAQ" },
];

/* The bar reads the page under it: over the paper it is ink on a quiet blur; over a
   dark band (any section marked data-nav-theme="dark") it flips to paper on void so
   the immersive scene stays immersive. Open mobile menu forces the light treatment. */

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const darks = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"]'));
    const probe = 38; // vertical midpoint of the 76px bar
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setOverDark(
        darks.some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= probe && r.bottom >= probe;
        })
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const dark = overDark && !open;
  const bar = open
    ? "border-b border-line bg-canvas/95 backdrop-blur-md"
    : dark
      ? "border-b border-[rgba(244,240,231,0.14)] bg-void/90 backdrop-blur-md"
      : scrolled
        ? "border-b border-line bg-canvas/92 backdrop-blur-md"
        : "border-b border-transparent bg-transparent";
  const linkCls = dark
    ? "text-[#d8d2c4] hover:text-[#f4f0e7]"
    : "text-ink-2 hover:text-ink";
  const ctaCls = dark
    ? "bg-canvas text-ink hover:bg-white"
    : "bg-ink text-canvas hover:bg-accent";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${bar}`}
    >
      <Container>
        <nav aria-label="Main" className="flex h-[4.75rem] items-center justify-between">
          <a href="#top" className="flex items-baseline gap-2">
            <span
              className={`font-display text-[1.5rem] leading-none tracking-[-0.01em] transition-colors duration-300 ${dark ? "text-[#f4f0e7]" : "text-ink"}`}
            >
              Umber
            </span>
            <span className={`label transition-colors duration-300 ${dark ? "text-[#b9b1a0]" : "text-ink-3"}`}>
              Studio
            </span>
          </a>

          <div className="hidden items-center gap-9 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-[0.9375rem] transition-colors duration-300 ${linkCls}`}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#book"
              className={`inline-flex h-10 items-center rounded-full px-5 text-[0.875rem] font-medium transition-[transform,background-color,color] duration-300 active:scale-[0.98] ${ctaCls}`}
            >
              Get your free homepage concept
            </a>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 md:hidden ${
              dark ? "border-[rgba(244,240,231,0.3)] text-[#f4f0e7]" : "border-line-2 text-ink"
            }`}
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-200 ${open ? "translate-y-[5.5px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-1/2 h-px w-full bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-200 ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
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
                className="rounded-lg px-3 py-3 text-[1rem] text-ink-2 hover:bg-surface-1 hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex h-12 items-center justify-center rounded-full bg-ink px-5 font-medium text-canvas"
            >
              Get your free homepage concept
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

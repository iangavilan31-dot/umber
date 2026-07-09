"use client";

import { useEffect, useState } from "react";

/*
  Mobile-only sticky offer (DNA phone-first pacing budget). Appears once the reader
  crosses into Act II (the Statement pivot, #point) and hides whenever an ask is
  already on screen (#book or the footer) — one primary CTA per viewport, always.
  Pure fixed-position CSS transition; nothing here animates on repeat.
*/

export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const statement = document.getElementById("point");
    const book = document.getElementById("book");
    const footer = document.querySelector("footer");

    const onScroll = () => {
      if (!statement) return;
      const pastPivot = statement.getBoundingClientRect().top < window.innerHeight * 0.5;
      const askOnScreen = [book, footer].some((el) => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top < window.innerHeight && r.bottom > 0;
      });
      setShow(pastPivot && !askOnScreen);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 md:hidden transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[120%] opacity-0"
      }`}
    >
      {/* Soft scrim so the pill never sits raw on top of content */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-10 bottom-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--canvas)_92%,black)] via-canvas/60 to-transparent"
      />
      <div className="relative px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-1">
        <a
          href="#book"
          tabIndex={show ? 0 : -1}
          className="flex h-12 items-center justify-center rounded-full bg-ink px-6 text-[0.9375rem] font-medium text-canvas shadow-[var(--shadow-soft)] active:scale-[0.98]"
        >
          Get your free homepage concept
        </a>
      </div>
    </div>
  );
}

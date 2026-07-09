"use client";

import { useState } from "react";
import { Container, Section, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/motion";

const CONTACT_EMAIL = "hello@umberstudio.com";

export function Booking() {
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const site = String(data.get("website") ?? "");
    const subject = encodeURIComponent(`Website call — ${name}`);
    const body = encodeURIComponent(
      `Hi Umber Studio,\n\nI'd like to book a 20-minute call.\n\nName: ${name}\nEmail: ${email}\nWebsite: ${site}\n`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <Section id="book" ariaLabel="Book a consultation" className="border-t border-line">
      <Container>
        <div className="card-edge relative grid gap-12 rounded-[var(--radius-frame)] p-8 md:p-12 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="flex flex-col items-start gap-6">
            <Eyebrow>Book a consultation</Eyebrow>
            <h2 className="font-display max-w-[16ch] text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.04] tracking-[-0.015em] [text-wrap:balance]">
              Twenty minutes. An honest read. A <span className="font-display-italic">free</span> concept.
            </h2>
            <ul className="flex flex-col gap-3 text-[0.9688rem] leading-relaxed text-ink-2">
              <li className="flex gap-3">
                <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                We look at your current website together — no prep needed on your side.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                You get a straight answer on what's working and what's costing you.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                If it fits, we'll build you a free homepage concept — no obligation, keep it either way.
              </li>
            </ul>
            <p className="text-[0.875rem] text-ink-3">
              No pressure, no scripts, no follow-up barrage. If we're not the right fit, we'll say so.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            {sent ? (
              <div className="flex h-full min-h-[300px] flex-col items-start justify-center gap-3 rounded-[var(--radius-card)] border border-line bg-canvas p-8">
                <p className="text-[1.25rem] font-semibold tracking-[-0.01em]">Almost there —</p>
                <p className="text-[0.9375rem] leading-relaxed text-ink-2">
                  your email app should have opened with everything filled in. Just hit send, and
                  we'll reply within one business day.
                </p>
                <p className="text-[0.875rem] text-ink-2">
                  Didn't open? Write to us directly at{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-accent-bright underline-offset-4 hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-2 text-[0.8438rem] text-ink-2 underline-offset-4 hover:text-ink hover:underline"
                >
                  Back to the form
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex h-full flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-canvas p-8">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="book-name" className="text-[0.8438rem] font-medium text-ink-2">
                    Your name
                  </label>
                  <input
                    id="book-name"
                    name="name"
                    required
                    autoComplete="name"
                    className="h-12 rounded-[var(--radius-control)] border border-line-2 bg-surface-1 px-4 text-[0.9375rem] text-ink placeholder:text-ink-3 focus:border-accent/60"
                    placeholder="Sam Carter"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="book-email" className="text-[0.8438rem] font-medium text-ink-2">
                    Email
                  </label>
                  <input
                    id="book-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="h-12 rounded-[var(--radius-control)] border border-line-2 bg-surface-1 px-4 text-[0.9375rem] text-ink placeholder:text-ink-3 focus:border-accent/60"
                    placeholder="sam@yourbusiness.com"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="book-website" className="text-[0.8438rem] font-medium text-ink-2">
                    Your website <span className="font-normal text-ink-2">(if you have one)</span>
                  </label>
                  <input
                    id="book-website"
                    name="website"
                    autoComplete="url"
                    className="h-12 rounded-[var(--radius-control)] border border-line-2 bg-surface-1 px-4 text-[0.9375rem] text-ink placeholder:text-ink-3 focus:border-accent/60"
                    placeholder="yourbusiness.com"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-[0.9375rem] font-medium text-canvas transition-[transform,background-color] duration-150 hover:bg-accent active:scale-[0.97]"
                >
                  Request my call
                </button>
                <p className="text-center text-[0.8125rem] text-ink-3">
                  Three fields — we reply within one business day. Or email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink-2 underline-offset-4 hover:text-ink hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

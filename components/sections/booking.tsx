"use client";

import { useEffect, useState } from "react";
import { Container, Section, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/motion";

/*
  The ask. Three fields, the offer verbatim, and "what happens next" spelled out so
  the unknown is zero. Submissions go to a real inbox via FormSubmit's NATIVE form
  POST — a top-level navigation, so no CORS and no fetch to be blocked (their AJAX
  endpoint sits behind a Cloudflare challenge that rejects preflights; verified
  2026-07-08). `_next` returns the visitor to /?sent=1#book, which this component
  reads as the success state. The visible mailto is the always-available fallback.
  (Swap CONTACT_EMAIL to the studio domain inbox once it exists — DECISIONS D-009.)
*/

const CONTACT_EMAIL = "iangavilan31@gmail.com";
const FORM_ACTION = `https://formsubmit.co/${CONTACT_EMAIL}`;

const NEXT_STEPS = [
  ["We reply within one business day", "A person, not an autoresponder — usually much sooner."],
  ["You get a free homepage concept", "Built for your business, usually within a week. Keep it either way."],
  ["A 20-minute call, only if you like it", "An honest read on your current site. No pressure, no scripts."],
] as const;

type Status = "idle" | "sent";

export function Booking() {
  const [status, setStatus] = useState<Status>("idle");
  // Controlled so the POSTed value is provably the ABSOLUTE url — FormSubmit
  // resolves a relative `_next` against its own origin (audit catch, S07 R2).
  const [nextUrl, setNextUrl] = useState("/?sent=1#book");

  useEffect(() => {
    setNextUrl(`${window.location.origin}/?sent=1#book`);
    const params = new URLSearchParams(window.location.search);
    if (params.get("sent") === "1") {
      setStatus("sent");
      window.history.replaceState(null, "", `${window.location.pathname}#book`);
    }
  }, []);

  return (
    <Section id="book" ariaLabel="Get your free homepage concept" className="border-t border-line">
      <Container>
        <div className="card-edge relative grid gap-12 rounded-[var(--radius-frame)] p-8 md:p-12 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="flex flex-col items-start gap-8">
            <Eyebrow>The offer</Eyebrow>
            <h2 className="font-display max-w-[16ch] text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.04] tracking-[-0.015em] [text-wrap:balance]">
              A <span className="font-display-italic">free</span> homepage concept for your
              business — no obligation.
            </h2>

            {/* What happens next — the unknown, removed */}
            <ol className="flex flex-col gap-5">
              {NEXT_STEPS.map(([step, note], i) => (
                <li key={step} className="grid grid-cols-[2rem_1fr] items-baseline gap-3">
                  <span className="tnum label">{`0${i + 1}`}</span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[1rem] font-medium text-ink">{step}</span>
                    <span className="text-[0.9063rem] leading-relaxed text-ink-2">{note}</span>
                  </span>
                </li>
              ))}
            </ol>

            <p className="border-t border-line pt-5 text-[0.9063rem] leading-relaxed text-ink-2">
              You’ll work directly with <span className="font-medium text-ink">Ian Gavilan</span> —
              the person who designs and builds every Umber site, start to finish.
            </p>
            <p className="text-[0.875rem] text-ink-3">
              No follow-up barrage. If we’re not the right fit, we’ll say so.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div aria-live="polite">
              {status === "sent" ? (
                <div className="flex h-full min-h-[300px] flex-col items-start justify-center gap-3 rounded-[var(--radius-card)] border border-line bg-canvas p-8">
                  <p className="text-[1.25rem] font-semibold tracking-[-0.01em]">Got it —</p>
                  <p className="text-[0.9375rem] leading-relaxed text-ink-2">
                    your request is in. A person will reply within one business day, and your
                    free concept follows within the week.
                  </p>
                  <p className="text-[0.875rem] text-ink-2">
                    Anything to add meanwhile? Write to{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-accent-bright underline-offset-4 hover:underline">
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                </div>
              ) : (
                <form
                  action={FORM_ACTION}
                  method="POST"
                  className="flex h-full flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-canvas p-8"
                >
                  {/* FormSubmit config — native POST, no CORS involved */}
                  <input type="hidden" name="_next" value={nextUrl} readOnly />
                  <input type="hidden" name="_subject" value="Free homepage concept request" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="book-name" className="text-[0.8438rem] font-medium text-ink-2">
                      Your name
                    </label>
                    <input
                      id="book-name"
                      name="name"
                      required
                      autoComplete="name"
                      className="h-12 rounded-[var(--radius-control)] border border-line-2 bg-surface-1 px-4 text-[0.9375rem] text-ink placeholder:text-ink-3/60 focus:border-accent/60"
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
                      className="h-12 rounded-[var(--radius-control)] border border-line-2 bg-surface-1 px-4 text-[0.9375rem] text-ink placeholder:text-ink-3/60 focus:border-accent/60"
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
                      className="h-12 rounded-[var(--radius-control)] border border-line-2 bg-surface-1 px-4 text-[0.9375rem] text-ink placeholder:text-ink-3/60 focus:border-accent/60"
                      placeholder="yourbusiness.com"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-[0.9375rem] font-medium text-canvas transition-[transform,background-color] duration-150 hover:bg-accent active:scale-[0.97]"
                  >
                    Get my free concept
                  </button>
                  <p className="text-center text-[0.875rem] leading-relaxed text-ink-2">
                    Projects start at <span className="tnum font-medium text-ink">$500</span> — and
                    you approve a fixed, written quote before any work begins. No meters, no
                    surprises.
                  </p>
                  <p className="text-center text-[0.8125rem] text-ink-3">
                    Three fields — a person replies within one business day.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

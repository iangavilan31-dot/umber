"use client";

import { useState } from "react";
import { Container, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion";

const FAQS = [
  [
    "What does a website cost?",
    "Every project is quoted flat, in writing, before we start — no meters running, no surprises. Projects start at $500, and the homepage concept that starts every project is free. Tell us what you need on the call and you'll leave with a real number, not a range.",
  ],
  [
    "Why is the concept free?",
    "Because we're a new studio earning our first local clients, and a finished concept is a better argument than any pitch. You see real work for your business before spending anything — and we earn trust we can't yet borrow from a long client list. If you keep the concept and walk away, that's a fair outcome.",
  ],
  [
    "How long does it take?",
    "Your free homepage concept lands within a week of the call. Most full sites go live in three to six weeks — we'll give you a real date, not a vibe, before we begin.",
  ],
  [
    "Do I own the website?",
    "Yes. All of it — the design, the code, the domain, the content. There's no proprietary platform, no lock-in contract, and no hostage-taking. If you ever leave, everything comes with you.",
  ],
  [
    "What happens on the call?",
    "Twenty minutes. We look at your current site together and give you an honest read on what's working and what isn't. If it makes sense, we'll offer to build you a free homepage concept — no obligation. If it doesn't, you'll still leave knowing exactly where your site stands.",
  ],
  [
    "We already have a website. Is that a problem?",
    "Not at all — that's the work we're built for. We keep what's working, fix what's costing you, and you compare the two before deciding anything.",
  ],
  [
    "Do you use AI?",
    "We use automation to speed up research — spotting slow pages, broken links, missing basics — so your review is thorough instead of expensive. But every recommendation is checked by a real developer, and every design decision and line of code on your site is made by a person. Nothing you ship is auto-generated.",
  ],
  [
    "What if I don't like the concept?",
    "Then it cost you nothing — the concept is free and there's no obligation attached. We'd rather earn the project than pressure you into it.",
  ],
] as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" ariaLabel="Frequently asked questions">
      <Container className="grid items-start gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="lg:sticky lg:top-28">
          <SectionHeading
            eyebrow="Questions"
            title="Straight answers to the real questions."
            tag="If a question isn't here, ask us on the call — you'll get the same straight answer."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex flex-col overflow-hidden rounded-2xl border border-line">
            {FAQS.map(([q, a], i) => {
              const isOpen = open === i;
              return (
                <div key={q} className={i > 0 ? "border-t border-line" : ""}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className={`flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[1rem] font-medium transition-colors duration-150 hover:bg-surface-2 ${
                        isOpen ? "bg-surface-1" : ""
                      }`}
                    >
                      {q}
                      <svg
                        aria-hidden
                        viewBox="0 0 24 24"
                        className={`h-4 w-4 shrink-0 text-ink-2 transition-transform duration-200 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className="grid transition-[grid-template-rows] duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="bg-surface-1 px-6 pb-6 text-[0.9375rem] leading-relaxed text-ink-2">
                        {a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

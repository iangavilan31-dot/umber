"use client";

import { useCallback, useRef, useState } from "react";
import { Container, Section, Eyebrow, DemoTag } from "@/components/ui";
import { Reveal } from "@/components/motion";

type Device = "desktop" | "tablet" | "phone";

const WRAPPER: Record<Device, string> = {
  desktop: "max-w-[880px]",
  tablet: "max-w-[480px]",
  phone: "max-w-[300px]",
};
const ASPECT: Record<Device, string> = {
  desktop: "aspect-[16/10]",
  tablet: "aspect-[4/5]",
  phone: "aspect-[9/16]",
};
/* Rest position = a deliberate 50/50 split. Both mocks are composed so the seam
   lands in whitespace at 50% (banner segments, right-weighted after-hero, 4-cell
   strip) — the first impression is a comparison, never a mid-word clip. */
const DEFAULT_POS: Record<Device, number> = { desktop: 50, tablet: 50, phone: 50 };

/* Mock roots scale with the frame via container-query units; all inner sizes are em. */
const MOCK_FONT = { fontSize: "clamp(7px, 1.9cqw, 17px)" };

function BeforeDental() {
  return (
    <div aria-hidden style={MOCK_FONT} className="flex h-full w-full flex-col overflow-hidden bg-[#efe9dc] font-serif text-[#3b3b3b]">
      <div className="flex items-center justify-between gap-[1em] bg-[#ffe9a8] px-[1em] py-[0.35em] text-[0.62em] font-bold text-[#8a2f2f]">
        <span className="whitespace-nowrap">*** NOTICE: We have MOVED! ***</span>
        <span className="hidden whitespace-nowrap sm:inline">New address: 4420 Cedar Ave Suite 12B — update your bookmarks!!</span>
      </div>
      <div className="flex items-center justify-between border-b-[0.3em] border-[#7a9a7a] bg-[#f7f3e8] px-[1.2em] py-[0.7em]">
        <span className="text-[0.95em] font-bold tracking-wide text-[#4a6a4a]">CEDAR DENTAL CLINIC</span>
        <span className="text-[0.62em] underline">Home | Services | About | Contact | FAQ | Forms | Links</span>
      </div>
      <div className="grid flex-1 grid-cols-[1.6fr_1fr] gap-[1em] p-[1.2em]">
        <div className="flex flex-col gap-[0.7em]">
          <span className="text-[1.05em] font-bold italic">Welcome to our practice!</span>
          <span className="text-[0.72em] leading-relaxed">
            Cedar Dental Clinic has been serving families since 1994. We offer cleanings, fillings,
            crowns, bridges, extractions, root canals, dentures, and much more. Our friendly staff
            looks forward to seeing you. Please download and print your patient forms before
            arriving. Office hours vary by season, please call.
          </span>
          <span className="text-[0.72em] leading-relaxed text-[#666]">
            We accept most insurance plans, please call our office to verify your coverage before
            your appointment. Parking is available in the rear lot. Se habla espanol. For emergencies
            after hours, please call the answering service...
          </span>
          <div className="mt-auto flex items-center gap-[0.6em]">
            <span className="border border-[#4a6a4a] bg-[#dcd4bd] px-[0.8em] py-[0.4em] text-[0.68em] font-bold">
              Click Here For Directions
            </span>
            <span className="text-[0.62em] underline">Download Patient Forms (.doc)</span>
          </div>
        </div>
        <div className="flex flex-col gap-[0.8em]">
          <div className="border border-[#bbb] bg-[#dedede] p-[0.7em]">
            <span className="text-[0.68em] font-bold">Office Hours</span>
            <div className="mt-[0.4em] flex flex-col gap-[0.25em] text-[0.6em] text-[#555]">
              <span>Mon–Thu: 8am to 4pm</span>
              <span>Fri: by appointment</span>
              <span>Sat/Sun: CLOSED</span>
            </div>
          </div>
          <div className="flex-1 border border-[#bbb] bg-[#d3ddd3] p-[0.7em]">
            <span className="text-[0.68em] font-bold">News &amp; Updates</span>
            <div className="mt-[0.4em] flex flex-col gap-[0.3em] text-[0.6em] leading-snug text-[#555]">
              <span>• Now offering teeth whitening</span>
              <span>• Dr. Miller joins our team</span>
              <span>• Holiday hours posted</span>
            </div>
          </div>
          <span className="text-center text-[0.55em] text-[#777]">You are visitor #004,182</span>
        </div>
      </div>
      <div className="bg-[#4a6a4a] px-[1em] py-[0.45em] text-center text-[0.55em] text-white/85">
        © 2013 Cedar Dental Clinic · Site by WebMasterPro · Best viewed at 1024×768 in Internet Explorer
      </div>
    </div>
  );
}

function AfterDental() {
  return (
    <div aria-hidden style={MOCK_FONT} className="flex h-full w-full flex-col overflow-hidden bg-white text-[#17211b]">
      <div className="flex items-center justify-between px-[1.4em] py-[0.9em]">
        <span className="text-[0.9em] font-semibold tracking-tight">Cedar Dental</span>
        <div className="flex items-center gap-[1em]">
          <span className="text-[0.7em] text-[#5c6b61]">Services · Team · Insurance · Contact</span>
          <span className="rounded-full bg-[#17211b] px-[1em] py-[0.45em] text-[0.7em] font-semibold text-white">
            Book a visit
          </span>
        </div>
      </div>
      {/* Right-weighted hero: at the 50% rest position the divider sits in the gutter,
          so the whole text block reads clean; the visual lives under the before-slice. */}
      <div className="grid flex-1 grid-cols-2 items-center gap-[1.4em] bg-[radial-gradient(60%_80%_at_50%_0%,#eef5f0_0%,#ffffff_70%)] px-[1.4em]">
        <div aria-hidden className="relative h-[76%] overflow-hidden rounded-[0.6em]">
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(160deg,#e2efe7 0%,#bcd8c6 45%,#7fa88c00 45%,#8db99b 100%)" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(60% 50% at 65% 25%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 70%)" }}
          />
        </div>
        <div className="flex flex-col items-start gap-[0.7em] pr-[0.4em] text-left">
          <span className="rounded-full bg-[#e4efe8] px-[0.9em] py-[0.35em] text-[0.62em] font-medium text-[#2e7d5b]">
            Same-week appointments
          </span>
          <span className="max-w-[14ch] text-[1.7em] font-semibold leading-[1.08] tracking-[-0.02em]">
            Gentle dentistry, easy scheduling.
          </span>
          <span className="max-w-[30ch] text-[0.72em] leading-relaxed text-[#5c6b61]">
            Most insurance accepted — coverage checked before you sit down.
          </span>
          <div className="mt-[0.2em] flex items-center gap-[0.8em]">
            <span className="rounded-full bg-[#2e7d5b] px-[1.2em] py-[0.55em] text-[0.72em] font-semibold text-white">
              Book online
            </span>
            <span className="text-[0.72em] font-medium text-[#2e7d5b]">(555) 014-2200</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-px border-t border-[#e6ebe7] bg-[#e6ebe7]">
        {["Cleanings", "Implants", "Whitening", "Kids welcome"].map((s) => (
          <div key={s} className="bg-[#f6f8f6] px-[0.6em] py-[0.8em] text-center text-[0.66em] font-medium text-[#33423a]">
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Transformation() {
  const [device, setDevice] = useState<Device>("desktop");
  const [pos, setPos] = useState(DEFAULT_POS.desktop);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(97, Math.max(3, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging.current) updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
    if (e.key === "Home") setPos(0);
    if (e.key === "End") setPos(100);
  };

  return (
    <Section id="transformation" ariaLabel="Interactive website transformation" className="bg-surface-1">
      <Container className="flex flex-col gap-12">
        {/* Asymmetric lead: claim left, context + device toggle right */}
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-6">
              <Eyebrow>Drag to compare</Eyebrow>
              <h2 className="font-display max-w-[16ch] text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02]">
                The same business. A{" "}
                <span className="font-display-italic">different</span> first impression.
              </h2>
            </div>
            <div className="flex flex-col gap-5 md:items-end">
              <p className="max-w-[38ch] text-[0.9375rem] leading-relaxed text-ink-2 md:text-right">
                A fictional concept showing the kind of transformation we design. Drag the
                handle, or try it at tablet and phone size.
              </p>
              <div role="group" aria-label="Preview device" className="flex w-fit rounded-full border border-line bg-canvas p-1">
                {(["desktop", "tablet", "phone"] as Device[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={device === d}
                    onClick={() => {
                      setDevice(d);
                      setPos(DEFAULT_POS[d]);
                    }}
                    className={`rounded-full px-4 py-1.5 text-[0.8438rem] font-medium capitalize transition-colors duration-150 ${
                      device === d ? "bg-surface-3 text-ink" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="flex w-full flex-col items-center gap-6">
          <div className={`relative w-full transition-[max-width] duration-300 ${WRAPPER[device]}`}>
            <div className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap">
              <DemoTag>Concept — fictional business</DemoTag>
            </div>
            <div
              ref={frameRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              className={`card-edge relative w-full touch-none select-none overflow-hidden rounded-[20px] [container-type:inline-size] ${ASPECT[device]}`}
              style={{ cursor: "ew-resize" }}
            >
              {/* After (base) */}
              <div className="absolute inset-0">
                <AfterDental />
              </div>
              {/* Before (clipped overlay) */}
              <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                <BeforeDental />
              </div>

              {/* Labels — pinned to vertical mid-edges, clear of both mock header and footer */}
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-white/90 shadow-sm backdrop-blur-sm">
                Before
              </span>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-white/90 shadow-sm backdrop-blur-sm">
                After
              </span>

              {/* Divider + handle */}
              <div
                aria-hidden
                className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(33,29,24,0.15)]"
                style={{ left: `${pos}%` }}
              />
              <div
                role="slider"
                tabIndex={0}
                aria-label="Comparison position between before and after"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(pos)}
                onKeyDown={onKeyDown}
                className="absolute top-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-canvas/90 shadow-[0_2px_12px_rgba(0,0,0,0.4)] backdrop-blur transition-transform duration-150 hover:scale-105"
                style={{ left: `${pos}%` }}
              >
                <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 text-ink" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

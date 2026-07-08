"use client";

import { useCallback, useRef, useState } from "react";
import { Container, Section, SectionHeading, DemoTag } from "@/components/ui";
import { Reveal } from "@/components/motion";

type Device = "desktop" | "tablet" | "phone";

const FRAMES: Record<Device, string> = {
  desktop: "w-full max-w-[880px] aspect-[16/10]",
  tablet: "w-full max-w-[480px] aspect-[4/5]",
  phone: "w-full max-w-[300px] aspect-[9/16]",
};

function BeforeDental() {
  return (
    <div aria-hidden className="flex h-full w-full flex-col overflow-hidden bg-[#efe9dc] font-serif text-[#3b3b3b]">
      <div className="flex items-center justify-between border-b-4 border-[#7a9a7a] bg-[#f7f3e8] px-4 py-2.5">
        <span className="text-[11px] font-bold tracking-wide text-[#4a6a4a]">CEDAR DENTAL CLINIC</span>
        <span className="text-[8px] underline">Home | Services | About | Contact | FAQ | Forms</span>
      </div>
      <div className="grid flex-1 grid-cols-[1fr_120px] gap-3 p-4">
        <div className="flex flex-col gap-2">
          <span className="text-[12px] font-bold italic">Welcome to our practice!</span>
          <span className="text-[8px] leading-relaxed">
            Cedar Dental Clinic has been serving families since 1994. We offer cleanings, fillings,
            crowns, bridges, extractions, and much more. Our friendly staff looks forward to seeing
            you. Please download and print your patient forms before arriving. Office hours vary by
            season, please call.
          </span>
          <span className="text-[8px] leading-relaxed text-[#666]">
            NOTICE: We have moved! Our new address is 4420 Cedar Ave Suite 12B. Parking available in
            rear. We accept most insurance, please call to verify...
          </span>
          <span className="mt-1 w-fit border border-[#4a6a4a] bg-[#dcd4bd] px-2 py-1 text-[8px] font-bold">
            Click Here For Directions
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="h-16 border border-[#bbb] bg-[#dedede]" />
          <div className="h-16 border border-[#bbb] bg-[#d3ddd3]" />
          <span className="text-center text-[7px] text-[#777]">Best viewed at 1024×768</span>
        </div>
      </div>
      <div className="bg-[#4a6a4a] px-4 py-1.5 text-center text-[7px] text-white/85">
        © 2013 Cedar Dental Clinic · Site by WebMasterPro
      </div>
    </div>
  );
}

function AfterDental() {
  return (
    <div aria-hidden className="flex h-full w-full flex-col overflow-hidden bg-white text-[#17211b]">
      <div className="flex items-center justify-between px-5 py-3">
        <span className="text-[11px] font-semibold tracking-tight">Cedar Dental</span>
        <div className="flex items-center gap-3">
          <span className="hidden text-[8.5px] text-[#5c6b61] sm:block">Services · Team · Insurance</span>
          <span className="rounded-full bg-[#17211b] px-3 py-1.5 text-[8.5px] font-semibold text-white">
            Book a visit
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-2.5 px-5">
        <span className="max-w-[15ch] text-[17px] font-semibold leading-[1.12] tracking-[-0.02em]">
          Gentle dentistry, easy scheduling.
        </span>
        <span className="max-w-[30ch] text-[9px] leading-relaxed text-[#5c6b61]">
          Same-week appointments. Most insurance accepted — we check it for you before you sit down.
        </span>
        <div className="mt-1 flex items-center gap-2">
          <span className="rounded-full bg-[#2e7d5b] px-3 py-1.5 text-[8.5px] font-semibold text-white">
            Book online
          </span>
          <span className="text-[8.5px] font-medium text-[#2e7d5b]">or call (555) 014-2200</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-px border-t border-[#e6ebe7] bg-[#e6ebe7]">
        {["Cleanings & exams", "Implants & crowns", "Kids welcome"].map((s) => (
          <div key={s} className="bg-[#f6f8f6] px-3 py-2.5 text-[8px] font-medium text-[#33423a]">
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Transformation() {
  const [device, setDevice] = useState<Device>("desktop");
  const [pos, setPos] = useState(55);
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
    if (e.key === "ArrowLeft") setPos((p) => Math.max(3, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(97, p + 4));
    if (e.key === "Home") setPos(3);
    if (e.key === "End") setPos(97);
  };

  return (
    <Section id="transformation" ariaLabel="Interactive website transformation" className="bg-surface-1/40">
      <Container className="flex flex-col items-center gap-12">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Drag to compare"
            title="From dated to modern — the same business"
            tag="A fictional concept showing the kind of transformation we design. Drag the handle, or try it at tablet and phone size."
          />
        </Reveal>

        <Reveal className="flex w-full flex-col items-center gap-6">
          <div role="group" aria-label="Preview device" className="flex rounded-full border border-line bg-canvas p-1">
            {(["desktop", "tablet", "phone"] as Device[]).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={device === d}
                onClick={() => setDevice(d)}
                className={`rounded-full px-4 py-1.5 text-[0.8438rem] font-medium capitalize transition-colors duration-150 ${
                  device === d ? "bg-surface-3 text-ink" : "text-ink-2 hover:text-ink"
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="relative">
            <div className="absolute -top-3 left-1/2 z-20 -translate-x-1/2">
              <DemoTag>Concept — fictional business</DemoTag>
            </div>
            <div
              ref={frameRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              className={`card-edge relative touch-none select-none overflow-hidden rounded-[20px] transition-[max-width] duration-300 ${FRAMES[device]}`}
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

              {/* Labels */}
              <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-white/90 backdrop-blur-sm">
                Before
              </span>
              <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-white/90 backdrop-blur-sm">
                After
              </span>

              {/* Divider + handle */}
              <div
                aria-hidden
                className="absolute inset-y-0 w-px bg-white/70"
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

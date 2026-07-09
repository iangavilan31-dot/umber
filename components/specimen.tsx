import type { ReactNode } from "react";

/* Shared primitives for the bespoke CSS "site specimens" (Projects rail + Work index).
   Every specimen scales with its container via cqw so one mock works as a thumbnail or
   a near-full-bleed panel. */

export const POSTER = "relative flex h-full w-full flex-col overflow-hidden [container-type:inline-size]";
export const POSTER_FONT = { fontSize: "clamp(8px, 2.9cqw, 15px)" } as const;
/* Larger panels (the concept rail) — slightly tighter ratio so type stays elegant big. */
export const PANEL_FONT = { fontSize: "clamp(9px, 2.4cqw, 19px)" } as const;

/** A tiny neutral browser bar so each poster reads as a real screenshot, not a graphic. */
export function MiniChrome({ url, dark = false }: { url: string; dark?: boolean }) {
  return (
    <div
      className={`flex items-center gap-[0.6em] px-[0.9em] py-[0.55em] ${
        dark ? "bg-black/30" : "bg-black/5"
      }`}
    >
      <span className="flex gap-[0.35em]">
        <span className={`h-[0.5em] w-[0.5em] rounded-full ${dark ? "bg-white/25" : "bg-black/20"}`} />
        <span className={`h-[0.5em] w-[0.5em] rounded-full ${dark ? "bg-white/25" : "bg-black/20"}`} />
        <span className={`h-[0.5em] w-[0.5em] rounded-full ${dark ? "bg-white/25" : "bg-black/20"}`} />
      </span>
      <span
        className={`flex-1 truncate rounded-[0.4em] px-[0.7em] py-[0.25em] text-[0.6em] ${
          dark ? "bg-white/10 text-white/80" : "bg-black/5 text-black/70"
        }`}
      >
        {url}
      </span>
    </div>
  );
}

export function Specimen({
  url,
  dark,
  children,
  font = POSTER_FONT,
}: {
  url: string;
  dark?: boolean;
  children: ReactNode;
  font?: { fontSize: string };
}) {
  return (
    <div aria-hidden style={font} className={POSTER}>
      <MiniChrome url={url} dark={dark} />
      {children}
    </div>
  );
}

/** Minimal phone presentation — dark bezel, percentage radii so it holds at any width.
    The one floating element of a stage (it carries the single soft shadow). */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden
      className="bg-[#17140f] p-[3.2%] shadow-[var(--shadow-soft)]"
      style={{ borderRadius: "14% / 6.6%" }}
    >
      <div className="overflow-hidden [container-type:inline-size]" style={{ borderRadius: "11% / 5.2%" }}>
        <div className="aspect-[9/19]" style={{ fontSize: "clamp(5px, 6.5cqw, 13px)" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Desktop browser + phone in one composed stage — the "complete experience" frame
    used by the showcase and the concept rail. Phone overlaps the browser's lower
    right corner; the browser keeps a hairline, the phone keeps the shadow. */
export function Stage({
  url,
  dark,
  desktop,
  phone,
  font = PANEL_FONT,
}: {
  url: string;
  dark?: boolean;
  desktop: ReactNode;
  phone: ReactNode;
  font?: { fontSize: string };
}) {
  return (
    <div className="relative">
      <div className="mb-0 mr-0 overflow-hidden rounded-[var(--radius-frame)] border border-line bg-white sm:mb-[6%] sm:mr-[10%]">
        <div className="aspect-[16/10]">
          <Specimen url={url} dark={dark} font={font}>
            {desktop}
          </Specimen>
        </div>
      </div>
      {/* Phone at ~3/4 of the browser's height, tucked into its lower-right corner */}
      <div className="absolute bottom-0 right-0 hidden w-[17%] sm:block">
        <PhoneFrame>{phone}</PhoneFrame>
      </div>
    </div>
  );
}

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
          dark ? "bg-white/10 text-white/55" : "bg-black/5 text-black/45"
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

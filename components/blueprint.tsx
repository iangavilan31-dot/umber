"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Ctx = { on: boolean; toggle: () => void; set: (v: boolean) => void };
const BlueprintCtx = createContext<Ctx>({ on: false, toggle: () => {}, set: () => {} });

export function useBlueprint() {
  return useContext(BlueprintCtx);
}

/**
 * Blueprint Mode — flips the whole page from the customer view into the studio's
 * technical view: a 12-column grid, spacing ticks, and annotations naming the
 * craft decisions (hierarchy, contrast ratios, CTA logic, information
 * architecture). It's the site demonstrating design thinking, not describing it.
 *
 * The mode is a CSS state driven by `data-blueprint` on <html>, so annotations
 * live inertly in the DOM (no layout shift) and only draw when the mode is on.
 */
export function BlueprintProvider({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (on) root.dataset.blueprint = "on";
    else delete root.dataset.blueprint;
  }, [on]);

  const toggle = useCallback(() => setOn((v) => !v), []);
  const set = useCallback((v: boolean) => setOn(v), []);

  // Keyboard shortcut: "B" toggles, "Esc" exits — but never while typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing =
        t &&
        (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "b" || e.key === "B") {
        e.preventDefault();
        toggle();
      } else if (e.key === "Escape" && on) {
        setOn(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle, on]);

  return (
    <BlueprintCtx.Provider value={{ on, toggle, set }}>
      {children}

      {/* 12-column grid + margins — the drafting overlay. */}
      <div className="bp-grid" aria-hidden>
        <div className="bp-grid__cols">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="bp-grid__col" />
          ))}
        </div>
      </div>

      {/* Floating legend so the mode reads as intentional, never broken. */}
      <div
        aria-hidden={!on}
        className={`fixed bottom-4 left-4 z-50 max-w-[260px] transition-[opacity,transform] duration-300 ${
          on ? "opacity-100 translate-y-0" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <div className="card rounded-lg p-3.5 shadow-[var(--shadow-soft)]">
          <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-blueprint">
            <span aria-hidden className="h-2 w-2 rounded-[2px] bg-blueprint" />
            Blueprint view
          </p>
          <p className="mt-1.5 text-[0.75rem] leading-relaxed text-ink-2">
            The same page, annotated — grid, spacing, hierarchy, contrast and the
            reasoning behind each decision. Press{" "}
            <kbd className="rounded border border-line-2 px-1 font-sans text-[0.6875rem]">B</kbd>{" "}
            to switch back.
          </p>
        </div>
      </div>
    </BlueprintCtx.Provider>
  );
}

/** The nav control — customer / blueprint segmented toggle. */
export function BlueprintToggle({ className = "" }: { className?: string }) {
  const { on, set } = useBlueprint();
  return (
    <div
      role="group"
      aria-label="View mode"
      className={`inline-flex items-center rounded-full border border-line-2 bg-canvas/70 p-0.5 text-[0.75rem] font-medium backdrop-blur ${className}`}
    >
      <button
        type="button"
        aria-pressed={!on}
        onClick={() => set(false)}
        className={`rounded-full px-2.5 py-1 transition-colors duration-150 ${
          on ? "text-ink-2 hover:text-ink" : "bg-ink text-canvas"
        }`}
      >
        Customer
      </button>
      <button
        type="button"
        aria-pressed={on}
        onClick={() => set(true)}
        className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-colors duration-150 ${
          on ? "bg-blueprint text-white" : "text-ink-2 hover:text-ink"
        }`}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3h18v18H3zM3 9h18M9 9v12M15 3v6" />
        </svg>
        Blueprint
      </button>
    </div>
  );
}

/**
 * A positioned technical annotation. Sits inertly in the DOM and only draws in
 * blueprint mode (via the `.bp-annot` CSS state). Place inside a
 * `position: relative` ancestor and position with `className`.
 */
export function Annotation({
  label,
  detail,
  className = "",
  align = "left",
}: {
  label: string;
  detail?: string;
  className?: string;
  align?: "left" | "right" | "center";
}) {
  const alignCls =
    align === "right" ? "items-end text-right" : align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <span aria-hidden className={`bp-annot absolute z-30 flex flex-col gap-1 ${alignCls} ${className}`}>
      <span className="bp-label whitespace-nowrap font-medium">{label}</span>
      {detail ? (
        <span className="bp-label max-w-[22ch] whitespace-normal text-ink-2" style={{ color: "var(--ink-2)" }}>
          {detail}
        </span>
      ) : null}
    </span>
  );
}

/** A dimension line with a measurement label — for spacing/width callouts. */
export function Dimension({
  value,
  orientation = "horizontal",
  className = "",
}: {
  value: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`bp-annot absolute z-30 flex items-center justify-center ${
        orientation === "vertical" ? "flex-col" : "flex-row"
      } ${className}`}
    >
      <span
        className={
          orientation === "vertical"
            ? "bp-tick h-full w-0 border-l"
            : "bp-tick h-0 w-full border-t"
        }
      />
      <span className="bp-label absolute font-medium">{value}</span>
    </span>
  );
}

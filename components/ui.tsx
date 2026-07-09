import type { ReactNode, ComponentPropsWithoutRef } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[1200px] px-6 md:px-8 ${className}`}>{children}</div>;
}

/** Section with editorial vertical rhythm. `size` varies the breathing room so the
    page is never an even stack of equal blocks. */
export function Section({
  id,
  children,
  className = "",
  ariaLabel,
  size = "normal",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  size?: "tight" | "normal" | "airy";
}) {
  const pad = size === "airy" ? "py-32 md:py-52" : size === "tight" ? "py-16 md:py-24" : "py-24 md:py-36";
  return (
    <section id={id} aria-label={ariaLabel} className={`scroll-mt-24 ${pad} ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="label flex items-center gap-3">
      <span aria-hidden className="h-px w-7 bg-ink-3/55" />
      {children}
    </p>
  );
}

/** Editorial section lead. Asymmetric by default: label + oversized serif title on the
    left, optional standfirst held to a readable measure. */
export function SectionHeading({
  eyebrow,
  title,
  tag,
  align = "left",
  index,
}: {
  eyebrow: string;
  title: ReactNode;
  tag?: ReactNode;
  align?: "left" | "center";
  index?: string;
}) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col gap-6 ${alignCls}`}>
      <div className={`flex w-full items-baseline gap-4 ${align === "center" ? "justify-center" : "justify-between"}`}>
        <Eyebrow>{eyebrow}</Eyebrow>
        {index ? <span className="tnum label text-ink-3/70">{index}</span> : null}
      </div>
      <h2 className="font-display max-w-[18ch] text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02]">
        {title}
      </h2>
      {tag ? (
        <p className={`max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-2 ${align === "center" ? "mx-auto" : ""}`}>
          {tag}
        </p>
      ) : null}
    </div>
  );
}

type ButtonProps = ComponentPropsWithoutRef<"a"> & { variant?: "pill" | "ghost" };

export function CtaLink({ variant = "pill", className = "", children, ...rest }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 h-12 text-[0.9375rem] font-medium transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.98] select-none";
  const styles =
    variant === "pill"
      ? "bg-ink text-canvas hover:bg-accent"
      : "border border-line-2 text-ink hover:border-ink/35 hover:bg-surface-1";
  return (
    <a className={`${base} ${styles} ${className}`} {...rest}>
      {children}
    </a>
  );
}

export function Chip({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "accent" }) {
  const cls =
    tone === "accent"
      ? "border-accent/30 bg-accent/10 text-accent"
      : "border-line bg-canvas/60 text-ink-2";
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-[0.8125rem] font-medium ${cls}`}>
      {children}
    </span>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`card rounded-[var(--radius-card)] transition-colors duration-150 ${className}`}>
      {children}
    </div>
  );
}

export function DemoTag({ children = "Concept demonstration" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas/85 px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.07em] text-ink-2 backdrop-blur">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}

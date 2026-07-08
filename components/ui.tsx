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

export function Section({
  id,
  children,
  className = "",
  ariaLabel,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <section id={id} aria-label={ariaLabel} className={`scroll-mt-20 py-24 md:py-28 ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-ink-2">
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  tag,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  tag?: string;
  align?: "left" | "center";
}) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col gap-4 ${alignCls}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="max-w-[24ch] text-[clamp(1.9rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
        {title}
      </h2>
      {tag ? <p className="max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-2">{tag}</p> : null}
    </div>
  );
}

type ButtonProps = ComponentPropsWithoutRef<"a"> & { variant?: "pill" | "ghost" };

/** Primary CTA = white pill on dark (the Raycast/Resend convention). Ghost = hairline. */
export function CtaLink({ variant = "pill", className = "", children, ...rest }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 h-12 text-[0.9375rem] font-medium transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.97] select-none";
  const styles =
    variant === "pill"
      ? "bg-ink text-canvas hover:bg-white"
      : "border border-line-2 text-ink hover:border-white/25 hover:bg-surface-2";
  return (
    <a className={`${base} ${styles} ${className}`} {...rest}>
      {children}
    </a>
  );
}

export function Chip({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "accent" }) {
  const cls =
    tone === "accent"
      ? "border-accent/30 bg-accent/10 text-accent-bright"
      : "border-line bg-surface-1 text-ink-2";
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
    <div className={`card-edge rounded-2xl transition-colors duration-150 ${className}`}>
      {children}
    </div>
  );
}

/** Small always-visible honesty label for anything illustrative. */
export function DemoTag({ children = "Concept demonstration" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas/80 px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-ink-2 backdrop-blur">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}

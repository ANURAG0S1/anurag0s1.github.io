import { useEffect, useRef, useState, type ElementType, type ReactNode, type Ref } from "react";
import { cn } from "@/lib/utils";

/**
 * Fades and lifts its children in the first time they scroll into view.
 * Plain CSS transition plus an IntersectionObserver (see .reveal in app.css),
 * so no animation library ships with the page.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article";
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as as "div";
  return (
    <Tag
      ref={ref as Ref<HTMLDivElement>}
      data-shown={shown ? "" : undefined}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={cn("reveal", className)}
    >
      {children}
    </Tag>
  );
}

export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-24 bg-gray-50 py-[clamp(7rem,13vh,11rem)] dark:bg-[#121212]", className)}
    >
      <div className="mx-auto w-full max-w-6xl px-6">{children}</div>
    </section>
  );
}

/** Big section title followed by a rule that fills the rest of the row. */
export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <Reveal className="flex items-end gap-[clamp(1.25rem,3vw,3rem)]">
      <h2
        id={id}
        className="text-[clamp(3.5rem,7vw,8.25rem)] leading-[0.9] font-semibold tracking-[-0.07em] whitespace-nowrap text-ink dark:text-white"
      >
        {children}
      </h2>
      <span aria-hidden="true" className="mb-[0.12em] h-0.75 min-w-0 flex-1 rounded-full bg-gray-900/35 dark:bg-white/35" />
    </Reveal>
  );
}

export function SubHeading({ children, as: Tag = "h3" }: { children: ReactNode; as?: ElementType }) {
  return (
    <Tag className="text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[0.95] font-semibold tracking-[-0.065em] text-ink dark:text-white">
      {children}
    </Tag>
  );
}

export function Lede({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "max-w-3xl text-[clamp(1.0625rem,1.3vw,1.25rem)] leading-[1.75] font-medium text-gray-500 dark:text-gray-400",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function Chip({ children, icon, className }: { children: ReactNode; icon?: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-[0.9375rem] font-semibold whitespace-nowrap text-ink shadow-[0_2px_6px_rgb(25_25_25/0.08)] ring-1 ring-ink/15 transition-all duration-200 ring-inset hover:-translate-y-0.5 hover:bg-gray-100 dark:bg-[#2a2a2a]/80 dark:text-white dark:ring-0 dark:hover:bg-[#333]",
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

/** Small tag used for stack names inside cards. */
export function Tag({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-gray-700 dark:bg-white/10 dark:text-gray-200">
      {icon}
      {children}
    </span>
  );
}

export const cardClass =
  "rounded-2xl bg-white shadow-[0_10px_30px_rgb(25_25_25/0.08)] ring-1 ring-ink/15 ring-inset transition-all duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgb(25_25_25/0.1)] dark:bg-[#1c1c1c] dark:shadow-none dark:ring-white/5";

export const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-transparent bg-ink px-6 py-3.5 text-base font-semibold text-white transition hover:opacity-80 dark:bg-white dark:text-ink";

export const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-ink ring-2 ring-ink/15 transition ring-inset hover:bg-gray-100 dark:bg-transparent dark:text-white dark:ring-white/20 dark:hover:bg-white/10";

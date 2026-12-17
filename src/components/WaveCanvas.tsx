import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  /** Number of lines drawn across the canvas. */
  lines?: number;
  /** Tilt in radians; 0 draws horizontal lines. */
  angle?: number;
  /** Line colour for the light and dark themes (any CSS colour). */
  light?: string;
  dark?: string;
};

/**
 * A field of thin wavy lines that drift slowly. Pauses when off screen or in a
 * hidden tab, and draws one still frame when the user prefers reduced motion.
 */
export function WaveCanvas({
  className,
  lines = 34,
  angle = 0,
  light = "rgba(71, 85, 105, 0.22)",
  dark = "rgba(255, 255, 255, 0.16)",
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let start = performance.now();
    // The drift starts once the page has loaded and the browser is idle, so the
    // animation never competes with the first paint. A still frame shows until then.
    let started = false;
    let idle = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = isDark ? dark : light;
      ctx.lineWidth = 1;

      // Lines are laid out in a rotated frame big enough to cover the canvas.
      const diag = Math.hypot(width, height);
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(angle);
      const gap = diag / lines;
      const step = 12;
      for (let i = 0; i <= lines; i++) {
        const y0 = -diag / 2 + i * gap;
        const phase = i * 0.42;
        ctx.beginPath();
        for (let x = -diag / 2; x <= diag / 2 + step; x += step) {
          const u = x / diag;
          const y =
            y0 +
            Math.sin(u * 6.2 + t * 0.00035 + phase) * gap * 0.9 +
            Math.sin(u * 13.1 - t * 0.00022 + phase * 1.7) * gap * 0.35;
          if (x === -diag / 2) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    const loop = (now: number) => {
      draw(now - start);
      if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const play = () => {
      cancelAnimationFrame(frame);
      if (reduced || !started) {
        draw(0);
        return;
      }
      frame = requestAnimationFrame(loop);
    };

    resize();
    play();

    const begin = () => {
      started = true;
      start = performance.now();
      play();
    };
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(begin, { timeout: 3000 });
      else idle = globalThis.setTimeout(begin, 1500) as unknown as number;
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced || !started) draw(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) play();
    });
    io.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden) {
        start = performance.now() - 1;
        play();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Redraw the still frame when the theme class changes.
    const mo = new MutationObserver(() => {
      if (reduced || !started) draw(0);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", schedule);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      else globalThis.clearTimeout(idle);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [lines, angle, light, dark]);

  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none block size-full", className)} />;
}

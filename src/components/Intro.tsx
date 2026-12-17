import { useEffect, useState } from "react";
import { site } from "@/data/site";

const TYPE_MS = 55;
const HOLD_MS = 350;
const FADE_MS = 500;

type Phase = "typing" | "fading" | "gone";

/**
 * Short opening screen that types the name, then fades away.
 *
 * The typing is pure CSS: each letter appears after its own delay, so it plays
 * from the prerendered HTML before any JavaScript loads. JavaScript only fades
 * the screen out once the name is done. Reduced motion skips it entirely.
 */
export function Intro() {
  const letters = Array.from(site.name);
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("gone");
      return;
    }
    // The CSS typing started at first paint, close to navigation start, so wait
    // only for whatever part of it is still left.
    const total = letters.length * TYPE_MS + HOLD_MS;
    const toFade = window.setTimeout(() => setPhase("fading"), Math.max(0, total - performance.now()));
    return () => window.clearTimeout(toFade);
  }, [letters.length]);

  useEffect(() => {
    if (phase !== "fading") return;
    const toGone = window.setTimeout(() => setPhase("gone"), FADE_MS);
    return () => window.clearTimeout(toGone);
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] grid place-items-center bg-white transition-opacity duration-500 ease-out motion-reduce:hidden dark:bg-black ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <p className="text-[clamp(2rem,5vw,4rem)] font-semibold tracking-[-0.06em] text-gray-400 dark:text-gray-500">
        {letters.map((ch, i) => (
          <span key={i} className="animate-intro-letter" style={{ animationDelay: `${i * TYPE_MS}ms` }}>
            {ch}
          </span>
        ))}
        <span className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] animate-caret bg-gray-400 dark:bg-gray-500" />
      </p>
    </div>
  );
}

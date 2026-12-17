import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/data/site";

const TYPE_MS = 55;
const HOLD_MS = 350;

/** Short opening screen that types the name, then fades away. Skipped for reduced motion. */
export function Intro() {
  const name = site.name;
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (done) return;
    if (count < name.length) {
      const t = window.setTimeout(() => setCount((c) => c + 1), TYPE_MS);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setDone(true), HOLD_MS);
    return () => window.clearTimeout(t);
  }, [count, done, name.length]);

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          key="intro"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed inset-0 z-[100] grid place-items-center bg-white dark:bg-black"
        >
          <p className="text-[clamp(2rem,5vw,4rem)] font-semibold tracking-[-0.06em] text-gray-400 dark:text-gray-500">
            {name.slice(0, count)}
            <span className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] animate-caret bg-gray-400 dark:bg-gray-500" />
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { nav } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";
import { RollText } from "./ui/RollText";

const ids = nav.map((n) => n.id);

/** Sub-sections under Experience; each gets its own dot. */
const subDots: Partial<Record<(typeof nav)[number]["id"], number>> = { experience: 3 };

export function Navbar() {
  const active = useActiveSection(ids);
  const { theme, toggle } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-3rem)] -translate-x-1/2 md:w-max">
      <nav
        aria-label="Primary"
        className="relative flex h-14 items-center justify-between gap-1 rounded-full bg-white/80 p-2 shadow-[0_8px_30px_rgb(25_25_25/0.08)] ring-1 ring-ink/10 backdrop-blur-xl md:justify-center dark:bg-[#1c1c1c]/80 dark:ring-white/10"
      >
        <a
          href="#home"
          className="flex h-10 items-center rounded-full px-4 text-sm font-semibold tracking-tight md:hidden"
        >
          Anurag
        </a>

        <ul className="hidden items-center md:flex">
          {nav.map((item) => {
            const isActive = active === item.id;
            const dots = subDots[item.id] ?? 1;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative flex flex-col items-center px-4 pt-1 pb-2.5 text-sm font-semibold transition-colors",
                    isActive ? "text-ink dark:text-white" : "text-gray-500 hover:text-ink dark:text-gray-400 dark:hover:text-white",
                  )}
                >
                  <RollText>{item.label}</RollText>
                  <span className="absolute bottom-1 flex gap-1" aria-hidden="true">
                    {Array.from({ length: dots }, (_, i) => (
                      <span
                        key={i}
                        className={cn(
                          "size-1 rounded-full transition-colors duration-300",
                          isActive ? "bg-ink dark:bg-white" : "bg-gray-300 dark:bg-white/20",
                        )}
                      />
                    ))}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <span className="mx-1 hidden h-6 w-px bg-ink/15 md:block dark:bg-white/15" aria-hidden="true" />

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggle}
            aria-label={mounted && theme === "dark" ? "Switch to light theme" : mounted ? "Switch to dark theme" : "Switch theme"}
            className="grid size-10 place-items-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-ink dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {/* Icons follow the theme class with CSS, so the prerendered HTML is right in both themes. */}
            <Sun aria-hidden="true" className="hidden size-[18px] dark:block" />
            <Moon aria-hidden="true" className="size-[18px] dark:hidden" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full text-ink transition hover:bg-gray-100 md:hidden dark:text-white dark:hover:bg-white/10"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        hidden={!open}
        className="mt-2 rounded-3xl bg-white/95 p-2 shadow-[0_10px_30px_rgb(25_25_25/0.1)] ring-1 ring-ink/10 backdrop-blur-xl md:hidden dark:bg-[#1c1c1c]/95 dark:ring-white/10"
      >
        <ul>
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold",
                  active === item.id
                    ? "bg-gray-100 text-ink dark:bg-white/10 dark:text-white"
                    : "text-gray-500 dark:text-gray-400",
                )}
              >
                {item.label}
                {active === item.id ? <span className="size-1.5 rounded-full bg-ink dark:bg-white" /> : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

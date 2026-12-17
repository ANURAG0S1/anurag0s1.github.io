import type { ReactNode } from "react";
import { ArrowDown, Mail } from "lucide-react";
import { motion } from "motion/react";
import { siGithub } from "simple-icons";
import { site } from "@/data/site";
import { WaveCanvas } from "./WaveCanvas";
import { BrandIcon, LinkedInIcon } from "./ui/icons";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const firstName = site.name.split(" ")[0] ?? site.name;

  return (
    <section
      id="home"
      className="relative h-dvh min-h-[560px] overflow-hidden border-b border-ink bg-white dark:border-white/20 dark:bg-black"
    >
      <WaveCanvas className="absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(255_255_255/0.85)_0%,rgb(255_255_255/0)_60%)] dark:bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.8)_0%,rgb(0_0_0/0)_60%)]"
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.1 }}
          className="mb-5 text-base font-medium text-gray-500 md:text-lg dark:text-gray-400"
        >
          {site.title}
        </motion.p>

        <h1 className="text-ink [text-shadow:0_1px_14px_rgb(255_255_255/0.9)] dark:text-white dark:[text-shadow:0_2px_18px_rgb(0_0_0/0.95)]">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
            className="block text-[clamp(2.75rem,5.2vw,5.75rem)] leading-[0.92] font-semibold tracking-[-0.065em]"
          >
            Hi, I&apos;m
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.32 }}
            className="mt-[clamp(0.375rem,0.7vw,0.875rem)] block text-[clamp(5.25rem,12vw,13rem)] leading-[0.82] font-semibold tracking-[-0.09em]"
          >
            {firstName}!
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.5 }}
          className="mt-8 max-w-2xl text-base leading-relaxed text-gray-600 [text-shadow:0_1px_10px_rgb(255_255_255/0.9)] md:text-lg dark:text-gray-300 dark:[text-shadow:0_1px_10px_rgb(0_0_0/0.9)]"
        >
          {site.hero.lede}
        </motion.p>
      </div>

      <ul className="absolute bottom-8 left-6 z-10 hidden flex-col gap-3 sm:flex md:left-10" aria-label="Social links">
        <SocialIcon href={site.social.linkedin} label="LinkedIn">
          <LinkedInIcon className="size-[18px]" />
        </SocialIcon>
        <SocialIcon href={site.social.github} label="GitHub">
          <BrandIcon icon={siGithub} className="size-[18px]" />
        </SocialIcon>
        <SocialIcon href={`mailto:${site.email}`} label="Email">
          <Mail className="size-[18px]" />
        </SocialIcon>
      </ul>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 z-10 grid size-11 -translate-x-1/2 place-items-center rounded-full text-gray-500 ring-1 ring-ink/15 transition hover:text-ink dark:text-gray-400 dark:ring-white/20 dark:hover:text-white"
      >
        <ArrowDown className="size-5 motion-safe:animate-bounce" />
      </a>
    </section>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <li>
      <a
        href={href}
        aria-label={label}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="grid size-10 place-items-center rounded-full bg-white text-gray-600 shadow-[0_2px_6px_rgb(25_25_25/0.08)] ring-1 ring-ink/10 transition hover:-translate-y-0.5 hover:text-ink dark:bg-[#1c1c1c] dark:text-gray-300 dark:ring-white/10 dark:hover:text-white"
      >
        {children}
      </a>
    </li>
  );
}

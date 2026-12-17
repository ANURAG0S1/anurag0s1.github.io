import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUp, Briefcase, Mail, MapPin, Phone } from "lucide-react";
import { siGithub, siX } from "simple-icons";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { BrandIcon, LinkedInIcon } from "./ui/icons";
import { Lede, Reveal, Section, SectionHeading, primaryButton } from "./ui/primitives";

const inputClass =
  "w-full rounded-xl border-0 bg-white px-4 py-3.5 text-[clamp(1.0625rem,1.2vw,1.1875rem)] font-medium text-ink ring-1 ring-ink/15 transition outline-none ring-inset placeholder:text-gray-400 focus:ring-2 focus:ring-ink dark:bg-[#1c1c1c] dark:text-white dark:ring-white/10 dark:focus:ring-white";

const labelClass = "mb-2 block text-base font-semibold text-ink dark:text-white";

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title" className="pb-[clamp(8rem,15vh,13rem)]">
      <SectionHeading id="contact-title">Contact</SectionHeading>

      <Reveal className="mt-8">
        <Lede>
          Hiring for a frontend or full-stack role, or have a performance or SEO problem worth solving? Send me a note and
          I&apos;ll get back to you.
        </Lede>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
        <Reveal>
          <div className="flex items-center gap-5">
            <span
              aria-hidden="true"
              className="grid size-20 shrink-0 place-items-center rounded-full bg-ink text-2xl font-semibold tracking-[-0.06em] text-white dark:bg-white dark:text-ink"
            >
              AK
            </span>
            <div>
              <p className="text-[clamp(1.75rem,2.4vw,2.25rem)] leading-tight font-semibold tracking-[-0.04em] text-ink dark:text-white">
                {site.name}
              </p>
              <p className="mt-1 flex items-center gap-2 text-lg font-medium text-gray-500 dark:text-gray-400">
                <Briefcase className="size-4" aria-hidden="true" />
                {site.title}
              </p>
            </div>
          </div>

          <p className="mt-10 text-lg font-semibold text-ink dark:text-white">Useful links:</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            <li>
              <Pill href={site.social.linkedin} className="bg-[#0a66c2] text-white">
                <LinkedInIcon className="size-4" />
                LinkedIn
              </Pill>
            </li>
            <li>
              <Pill href={site.social.github} className="bg-ink text-white dark:bg-white dark:text-ink">
                <BrandIcon icon={siGithub} className="size-4" />
                GitHub
              </Pill>
            </li>
            <li>
              <Pill href={site.social.x} className="bg-black text-white ring-1 ring-white/10 dark:bg-white dark:text-black">
                <BrandIcon icon={siX} className="size-3.5" />
                X
              </Pill>
            </li>
          </ul>
          <ul className="mt-3 flex flex-wrap gap-3">
            <li>
              <Pill
                href={`mailto:${site.email}`}
                className="bg-white text-ink ring-1 ring-ink/15 ring-inset dark:bg-[#2a2a2a] dark:text-white dark:ring-0"
              >
                <Mail className="size-4" aria-hidden="true" />
                {site.email}
              </Pill>
            </li>
            <li>
              <Pill
                href={site.phoneHref}
                className="bg-white text-ink ring-1 ring-ink/15 ring-inset dark:bg-[#2a2a2a] dark:text-white dark:ring-0"
              >
                <Phone className="size-4" aria-hidden="true" />
                {site.phone}
              </Pill>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <MessageForm />
        </Reveal>
      </div>
    </Section>
  );
}

function Pill({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.9375rem] font-semibold shadow-[0_2px_6px_rgb(25_25_25/0.08)] transition hover:-translate-y-0.5 hover:opacity-90",
        className,
      )}
    >
      {children}
    </a>
  );
}

/** There is no backend: the form opens the visitor's mail app with the message filled in. */
function MessageForm() {
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const name = [value("firstName"), value("lastName")].filter(Boolean).join(" ");
    const from = value("email");
    const message = value("message");
    if (!name || !from || !message) {
      setError("Please fill in every field.");
      return;
    }
    setError(null);
    const subject = encodeURIComponent(`Hello from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${from}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl bg-gray-100/70 p-[clamp(1.5rem,2.5vw,2rem)] dark:bg-white/[0.03]">
      <h3 className="text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.1] font-semibold tracking-[-0.04em] text-ink dark:text-white">
        Send me a message
      </h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={labelClass}>
            First Name
          </label>
          <input id="firstName" name="firstName" autoComplete="given-name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="lastName" className={labelClass}>
            Last Name
          </label>
          <input id="lastName" name="lastName" autoComplete="family-name" className={inputClass} />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} />
      </div>
      <div className="mt-5">
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea id="message" name="message" rows={5} required className={cn(inputClass, "resize-y")} />
      </div>
      {error ? (
        <p role="alert" className="mt-4 text-base font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
      <button type="submit" className={cn(primaryButton, "mt-6 w-full sm:w-auto")}>
        Send
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
    </form>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink bg-white dark:border-white/20 dark:bg-ink">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="text-3xl font-semibold tracking-[-0.05em] text-ink dark:text-white">{site.name}</p>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-gray-500 dark:text-gray-400">{site.hero.lede}</p>
        </div>

        <nav aria-label="Footer">
          <p className="text-lg font-semibold text-ink dark:text-white">Navigation</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-flex items-center gap-2 text-base font-medium text-gray-500 transition hover:text-ink dark:text-gray-400 dark:hover:text-white"
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-lg font-semibold text-ink dark:text-white">Contact</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 inline-flex items-center gap-2 text-base font-medium text-gray-500 hover:text-ink dark:text-gray-400 dark:hover:text-white"
          >
            <Mail className="size-4" aria-hidden="true" />
            {site.email}
          </a>
          <p className="mt-5 text-base font-semibold text-ink dark:text-white">Follow me</p>
          <div className="mt-3 flex gap-3">
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid size-10 place-items-center rounded-full bg-gray-100 text-gray-600 transition hover:text-ink dark:bg-white/10 dark:text-gray-300 dark:hover:text-white"
            >
              <LinkedInIcon className="size-4" />
            </a>
            <a
              href={site.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid size-10 place-items-center rounded-full bg-gray-100 text-gray-600 transition hover:text-ink dark:bg-white/10 dark:text-gray-300 dark:hover:text-white"
            >
              <BrandIcon icon={siGithub} className="size-4" />
            </a>
            <a
              href={site.social.x}
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="grid size-10 place-items-center rounded-full bg-gray-100 text-gray-600 transition hover:text-ink dark:bg-white/10 dark:text-gray-300 dark:hover:text-white"
            >
              <BrandIcon icon={siX} className="size-3.5" />
            </a>
          </div>
          <p className="mt-5 inline-flex items-center gap-2 text-base font-medium text-gray-500 dark:text-gray-400">
            <MapPin className="size-4" aria-hidden="true" />
            {site.location}
          </p>
        </div>
      </div>

      <div className="border-t border-ink/10 dark:border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm font-medium text-gray-500 dark:text-gray-400">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <a href="#home" className="inline-flex items-center gap-1.5 hover:text-ink dark:hover:text-white">
            Back to top
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

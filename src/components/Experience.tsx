import { ArrowRightLeft, Briefcase, Building2, CalendarDays, Gauge, Plug, Rocket, Server, Monitor, Wrench, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { experience, metrics, principles, site, skillGroups } from "@/data/site";
import { brandFor } from "@/data/brands";
import { cn } from "@/lib/utils";
import { WaveCanvas } from "./WaveCanvas";
import { BrandIcon } from "./ui/icons";
import { Lede, Reveal, Section, SectionHeading, SubHeading, Tag, cardClass } from "./ui/primitives";

const principleIcons: Record<string, LucideIcon> = {
  Migrate: ArrowRightLeft,
  Measure: Gauge,
  Integrate: Plug,
  Unblock: Rocket,
};

const groupIcons: Record<string, LucideIcon> = {
  Frontend: Monitor,
  Backend: Server,
  "APIs & product": Plug,
  Engineering: Wrench,
};

export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHeading id="experience-title">Experience</SectionHeading>

      <Reveal className="mt-8">
        <Lede>
          {site.years} years shipping production web at Trainman, Adani Digital Labs and now Cleartrip. Here is how I work,
          what I work with, and where I&apos;ve done it.
        </Lede>
      </Reveal>

      {/* How I work */}
      <div className="mt-[clamp(3rem,6vw,5rem)] grid gap-6 lg:grid-cols-[1fr_minmax(0,26rem)]">
        <ul className="grid gap-5">
          {principles.map((p, i) => {
            const Icon = principleIcons[p.name] ?? Rocket;
            return (
              <Reveal as="li" key={p.id} delay={0.06 * i}>
                <article className={cn("group flex items-start gap-4 p-[clamp(1.5rem,2.5vw,2rem)]", cardClass)}>
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gray-100 text-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-white dark:bg-white/10 dark:text-white dark:group-hover:bg-white dark:group-hover:text-ink">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.1] font-semibold tracking-[-0.04em] text-ink dark:text-white">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-lg leading-snug font-semibold text-gray-700 dark:text-gray-200">{p.title}</p>
                    <p className="mt-2 text-base leading-relaxed text-gray-500 dark:text-gray-400">{p.body}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-2xl bg-ink p-8 text-white shadow-[0_20px_50px_rgb(25_25_25/0.18)] dark:bg-[#1c1c1c]">
            <WaveCanvas
              className="absolute inset-0 opacity-70"
              lines={22}
              angle={-0.5}
              light="rgba(255,255,255,0.12)"
              dark="rgba(255,255,255,0.1)"
            />
            <p className="relative text-sm font-medium text-white/60">By the numbers</p>
            <dl className="relative mt-6 grid gap-7">
              {metrics.map((m) => (
                <div key={m.label}>
                  <dt className="sr-only">{m.label}</dt>
                  <dd className="text-[clamp(2.5rem,3.6vw,3.25rem)] leading-none font-semibold tracking-[-0.06em]">{m.value}</dd>
                  <dd className="mt-2 text-base font-semibold">{m.label}</dd>
                  <dd className="text-sm text-white/60">{m.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      <TechStack />
      <CareerJourney />
    </Section>
  );
}

function TechStack() {
  return (
    <div id="tech-stack" className="mt-[clamp(6rem,12vw,10rem)] scroll-mt-24">
      <Reveal>
        <SubHeading>Tech Stack</SubHeading>
        <Lede className="mt-6">The languages, frameworks and tools I&apos;ve shipped with in production.</Lede>
      </Reveal>

      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {skillGroups.map((g, i) => {
          const Icon = groupIcons[g.name] ?? Wrench;
          return (
            <Reveal as="li" key={g.name} delay={0.06 * (i % 2)}>
              <article className={cn("group relative h-full overflow-hidden p-[clamp(1.5rem,2.5vw,2rem)]", cardClass)}>
                <div className="flex items-center gap-3">
                  <Icon className="size-7 text-ink dark:text-white" aria-hidden="true" />
                  <h4 className="text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.1] font-semibold tracking-[-0.04em] text-ink dark:text-white">
                    {g.name}
                  </h4>
                </div>
                <ul className="relative z-10 mt-6 flex flex-wrap gap-2">
                  {g.items.map((item) => {
                    const brand = brandFor(item);
                    return (
                      <li key={item}>
                        <Tag icon={brand ? <BrandIcon icon={brand} className="size-3.5" /> : undefined}>{item}</Tag>
                      </li>
                    );
                  })}
                </ul>
                <Icon
                  aria-hidden="true"
                  strokeWidth={1}
                  className="pointer-events-none absolute -right-6 -bottom-6 size-40 text-gray-900/[0.05] transition-transform duration-700 group-hover:-rotate-6 dark:text-white/[0.05]"
                />
              </article>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}

function CareerJourney() {
  return (
    <div id="career" className="mt-[clamp(6rem,12vw,10rem)] scroll-mt-24">
      <Reveal>
        <SubHeading>Career journey</SubHeading>
        <Lede className="mt-6">From a white-label train booking plugin to SEO systems at Cleartrip.</Lede>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
        <ol className="relative space-y-12 border-l-2 border-gray-200 pl-8 dark:border-white/10">
          {experience.map((role, i) => {
            const current = i === 0;
            return (
              <Reveal as="li" key={role.id} className="relative">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1 -left-[2.6875rem] size-5 rounded-full ring-2 ring-ink dark:ring-white",
                    current ? "bg-gray-50 dark:bg-[#121212]" : "bg-ink dark:bg-white",
                  )}
                />
                <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-base font-medium text-gray-500 dark:text-gray-400">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="size-4" aria-hidden="true" />
                    {role.dates}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="size-4" aria-hidden="true" />
                    {role.location}
                  </span>
                </p>
                <h4 className="mt-3 flex items-center gap-3 text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.1] font-semibold tracking-[-0.04em] text-ink dark:text-white">
                  <Briefcase className="size-6 shrink-0" aria-hidden="true" />
                  {role.role}
                </h4>
                <p className="mt-2 flex items-center gap-3 text-lg font-semibold text-gray-600 dark:text-gray-300">
                  <Building2 className="size-5 shrink-0" aria-hidden="true" />
                  {role.company}
                </p>
                <p className="mt-4 text-[1.0625rem] leading-[1.7] text-gray-600 dark:text-gray-300">{role.summary}</p>
                <ul className="mt-4 space-y-2">
                  {role.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-base leading-relaxed text-gray-500 dark:text-gray-400">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gray-400 dark:bg-gray-500" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {role.stack.map((s) => {
                    const brand = brandFor(s);
                    return (
                      <li key={s}>
                        <Tag icon={brand ? <BrandIcon icon={brand} className="size-3.5" /> : undefined}>{s}</Tag>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            );
          })}
        </ol>

        <div aria-hidden="true" className="relative hidden min-h-[32rem] lg:block">
          <div className="sticky top-28 h-[min(70vh,40rem)] overflow-hidden rounded-2xl">
            <WaveCanvas
              lines={40}
              angle={-0.62}
              light="rgba(100, 116, 139, 0.28)"
              dark="rgba(255, 255, 255, 0.14)"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

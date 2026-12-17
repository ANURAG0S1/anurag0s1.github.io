import { Award, FileText, Folder, Gauge, GraduationCap, Layers, Monitor, Server } from "lucide-react";
import { credentials, education, site } from "@/data/site";
import { Chip, Reveal, Section, SectionHeading, primaryButton, secondaryButton } from "./ui/primitives";

const roles = [
  { label: "Full Stack", icon: Layers },
  { label: "Frontend", icon: Monitor },
  { label: "Backend", icon: Server },
  { label: "SEO & Performance", icon: Gauge },
];

const timeline = [
  {
    icon: GraduationCap,
    title: education.degree,
    org: `${education.school} · ${education.place}`,
    meta: `${education.year} · GPA ${education.gpa}`,
  },
  ...credentials.map((c) => ({
    icon: Award,
    title: c.name,
    org: c.org,
    meta: c.year,
  })),
];

export function About() {
  const [first, ...rest] = site.name.split(" ");

  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeading id="about-title">About me</SectionHeading>

      <div className="mt-[clamp(3rem,6vw,5.5rem)] grid gap-[clamp(2.5rem,5vw,5rem)] md:grid-cols-[18rem_1fr]">
        <Reveal className="mx-auto w-full max-w-72 md:mx-0">
          <Monogram />
        </Reveal>

        <div>
          <Reveal>
            <p className="text-[clamp(2.5rem,4.2vw,3.75rem)] leading-none font-semibold tracking-[-0.06em] text-gray-400 dark:text-gray-500">
              {first}
            </p>
            <p className="mt-1 text-[clamp(3.75rem,7vw,6.25rem)] leading-[0.9] font-semibold tracking-[-0.07em] text-ink dark:text-white">
              {rest.join(" ")}
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-8 flex flex-wrap gap-3">
            {roles.map(({ label, icon: Icon }) => (
              <Chip key={label} icon={<Icon className="size-4" aria-hidden="true" />}>
                {label}
              </Chip>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-8 space-y-5">
            <p className="text-[clamp(1.25rem,1.6vw,1.5rem)] leading-snug font-semibold tracking-tight text-ink dark:text-white">
              {site.about.heading}
            </p>
            {site.about.paragraphs.map((p) => (
              <p key={p} className="text-[clamp(1.0625rem,1.25vw,1.1875rem)] leading-[1.75] text-gray-500 dark:text-gray-400">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-12">
            <h3 className="text-[clamp(1.75rem,2.4vw,2.25rem)] font-semibold tracking-[-0.04em] text-ink dark:text-white">
              Education
            </h3>
            <ol className="mt-6 space-y-6 border-l-2 border-gray-200 pl-6 dark:border-white/10">
              {timeline.map(({ icon: Icon, title, org, meta }, i) => (
                <Reveal as="li" key={title} delay={0.08 * i} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1 -left-[2.0625rem] grid size-4 place-items-center rounded-full bg-gray-50 ring-2 ring-ink dark:bg-[#121212] dark:ring-white"
                  >
                    <span className="size-1.5 rounded-full bg-ink dark:bg-white" />
                  </span>
                  <p className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                    <Icon className="size-4" aria-hidden="true" />
                    {meta}
                  </p>
                  <p className="mt-1 text-lg font-semibold tracking-tight text-ink dark:text-white">{title}</p>
                  <p className="text-base text-gray-500 dark:text-gray-400">{org}</p>
                </Reveal>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1} className="mt-12 flex flex-wrap gap-4">
            <a href={site.resumePath} download className={primaryButton}>
              <FileText className="size-5" aria-hidden="true" />
              Download CV
            </a>
            <a href="#projects" className={secondaryButton}>
              <Folder className="size-5" aria-hidden="true" />
              View projects
            </a>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/** Initials card in place of a photo. */
function Monogram() {
  return (
    <div className="relative aspect-[288/355] overflow-hidden rounded-2xl bg-ink shadow-[0_20px_50px_rgb(25_25_25/0.18)] ring-1 ring-ink/10 dark:bg-[#1c1c1c] dark:ring-white/10">
      <svg aria-hidden="true" className="absolute inset-0 size-full opacity-40" viewBox="0 0 288 355" preserveAspectRatio="none">
        {Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${30 + i * 24} C 72 ${10 + i * 24}, 144 ${58 + i * 24}, 288 ${22 + i * 24}`}
            fill="none"
            stroke="white"
            strokeOpacity={0.25}
            strokeWidth="1"
          />
        ))}
      </svg>
      <div className="relative flex h-full flex-col justify-between p-6 text-white">
        <span className="text-sm font-medium text-white/60">{site.location}</span>
        <span className="text-[7.5rem] leading-[0.8] font-semibold tracking-[-0.09em]">AK</span>
        <span className="text-sm font-medium text-white/60">
          {site.current.role} · {site.current.company}
        </span>
      </div>
    </div>
  );
}

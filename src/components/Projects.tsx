import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { projects, type Project } from "@/data/site";
import { brandFor } from "@/data/brands";
import { cn } from "@/lib/utils";
import { Cover } from "./ProjectCover";
import { BrandIcon } from "./ui/icons";
import { Lede, Reveal, Section, SectionHeading, Tag, cardClass, secondaryButton } from "./ui/primitives";

const INITIAL = 4;

export function Projects() {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? projects : projects.slice(0, INITIAL);
  const hasMore = projects.length > INITIAL;

  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeading id="projects-title">Projects</SectionHeading>

      <Reveal className="mt-8">
        <Lede>
          Production work from Trainman, Adani Digital Labs and Cleartrip: migrations, white-label platforms, SSR and the
          internal tools that let other teams ship.
        </Lede>
      </Reveal>

      <div className="relative mt-12">
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {shown.map((p, i) => (
            <Reveal as="li" key={p.id} delay={0.06 * (i % 2)}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </ul>

        {hasMore && !expanded ? (
          <div className="relative -mt-40 flex h-40 items-end justify-center bg-linear-to-b from-gray-50/0 via-gray-50/90 to-gray-50 pb-2 dark:from-[#121212]/0 dark:via-[#121212]/90 dark:to-[#121212]">
            <button type="button" onClick={() => setExpanded(true)} className={secondaryButton}>
              Show more
              <ChevronDown className="size-5" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={cn("flex h-full flex-col overflow-hidden", cardClass)}>
      <Cover project={project} className="aspect-[16/7]" />
      <div className="flex flex-1 flex-col p-[clamp(1.5rem,2.5vw,2rem)]">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{project.context}</p>
        <h3 className="mt-2 mb-5 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.02] font-semibold tracking-tighter text-ink dark:text-white">
          {project.name}
        </h3>
        <p className="text-[1.0625rem] leading-[1.7] text-gray-600 dark:text-gray-300">{project.problem}</p>
        <p className="mt-3 text-[1.0625rem] leading-[1.7] text-gray-600 dark:text-gray-300">{project.solution}</p>

        <ul className="mt-5 space-y-1.5">
          {project.impact.map((line) => (
            <li key={line} className="flex gap-3 text-base font-semibold text-ink dark:text-white">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink dark:bg-white" />
              {line}
            </li>
          ))}
        </ul>

        <details className="group/notes mt-5">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-ink dark:text-gray-400 dark:hover:text-white [&::-webkit-details-marker]:hidden">
            Engineering notes
            <ChevronDown className="size-4 transition-transform group-open/notes:rotate-180" aria-hidden="true" />
          </summary>
          <p className="mt-3 text-base leading-relaxed text-gray-500 dark:text-gray-400">{project.engineering}</p>
        </details>

        <div className="mt-auto pt-6">
          <TagScroller items={project.stack} />
        </div>
      </div>
    </article>
  );
}

/** One row of tags that scrolls sideways, with arrow buttons when it overflows. */
function TagScroller({ items }: { items: string[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setEdges({
        start: el.scrollLeft <= 1,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const scrollBy = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * 160, behavior: "smooth" });
  const arrow =
    "grid size-8 shrink-0 place-items-center rounded-full bg-white text-ink ring-1 ring-ink/15 transition disabled:pointer-events-none disabled:opacity-0 dark:bg-[#2a2a2a] dark:text-white dark:ring-white/10";

  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Scroll tags left" onClick={() => scrollBy(-1)} disabled={edges.start} className={arrow}>
        <ChevronLeft className="size-4" />
      </button>
      <ul ref={ref} className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto">
        {items.map((item) => {
          const brand = brandFor(item);
          return (
            <li key={item}>
              <Tag icon={brand ? <BrandIcon icon={brand} className="size-3.5" /> : undefined}>{item}</Tag>
            </li>
          );
        })}
      </ul>
      <button type="button" aria-label="Scroll tags right" onClick={() => scrollBy(1)} disabled={edges.end} className={arrow}>
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
}

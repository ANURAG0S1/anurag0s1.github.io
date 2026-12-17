import { site } from "../data/site";
import { Magnetic } from "@/components/beui/magnetic";
import { Marquee } from "@/components/beui/marquee";
import { TextReveal } from "@/components/beui/text-reveal";
import { CtaLink } from "./CtaLink";

export function Hero() {
  const { hero } = site;
  const initials = hero.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="wrap hero-layout">
        <div className="hero-avatar" aria-hidden="true">
          <span>{initials}</span>
        </div>
        <div className="hero-copy">
          <p className="hero-badge">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 1.5l2.6 2.1 3.3-.4 1 3.2 3 1.5-.9 3.2 1.4 3-2.7 2 .1 3.4-3.3.6-1.7 2.9-3.1-1.3-3.1 1.3-1.7-2.9-3.3-.6.1-3.4-2.7-2 1.4-3-.9-3.2 3-1.5 1-3.2 3.3.4z"
              />
              <path fill="var(--bg)" d="M10.6 15.6l-3.2-3.2 1.4-1.4 1.8 1.8 4.6-4.6 1.4 1.4z" />
            </svg>
            Verified {site.title}
          </p>
          <h1 id="hero-heading" aria-label={hero.name}>
            <TextReveal text={hero.name} split="char" stagger={0.035} delay={0.1} />
          </h1>
          <p className="hero-listeners">
            <strong>{site.years} years</strong> in production · {site.location}
          </p>
        </div>
      </div>

      <div className="wrap hero-bar">
        <Magnetic strength={0.3}>
          <a href="#work" className="play-btn" aria-label="Play: view selected work">
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <path fill="currentColor" d="M8 5.5v13l11-6.5z" />
            </svg>
          </a>
        </Magnetic>
        <CtaLink href={site.social.linkedin} target="_blank" rel="noreferrer" variant="outline">
          Follow
        </CtaLink>
        <CtaLink href="#contact" variant="ghost">
          Let’s talk
        </CtaLink>
        <span className="hero-eyebrow">{hero.eyebrow}</span>
      </div>

      <div className="wrap hero-about">
        <p className="hero-statement">
          {hero.statement[0]} <em>{hero.statement[1]}</em>
        </p>
        <p className="hero-lede">{hero.lede}</p>
        <div className="hero-stack" role="group" aria-label="Stack">
          <Marquee speed={32} gap="8px" className="max-w-full">
            {hero.stack.map((item) => (
              <span
                key={item}
                className="inline-block rounded-full bg-muted px-3 py-1.5 text-[0.85rem] font-medium text-foreground"
              >
                {item}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}

import { site } from "../data/site";
import { Reveal } from "./Reveal";
import { CtaLink } from "./CtaLink";

export function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-heading">
      <div className="wrap">
        <div className="contact-card">
          <Reveal>
            <p className="eyebrow">Bookings open</p>
            <h2 id="contact-heading" className="contact-title">
              Have a product that needs to perform?
            </h2>
            <p className="contact-lede">
              I am most useful on production web systems: migrations, SEO surfaces, and integrations that have to
              hold SLA.
            </p>
          </Reveal>
          <div className="contact-actions">
            <CtaLink
              href={`mailto:${site.email}`}
              size="lg"
              wrapperClassName="max-[600px]:w-full"
              className="max-[600px]:w-full max-[600px]:text-[0.92rem]"
            >
              {site.email}
            </CtaLink>
            <CtaLink
              href={site.resumePath}
              download
              size="lg"
              variant="outline"
              wrapperClassName="max-[600px]:w-full"
              className="max-[600px]:w-full"
            >
              Download resume
            </CtaLink>
          </div>
          <ul className="contact-links">
            <li>
              <a href={site.social.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.social.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.phoneHref}>{site.phone}</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>
          ℗ {new Date().getFullYear()} {site.name}
        </p>
        <p>
          {site.location} · {site.title}
        </p>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}

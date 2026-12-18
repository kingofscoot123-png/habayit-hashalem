"use client";

import { AccentLead } from "@/components/AccentLead";
import { HighlightCopy } from "@/components/HighlightCopy";
import { content } from "@/content";

export function About() {
  return (
    <section id="who" className="about-section mishpacha-canvas px-5 py-16 sm:px-6 lg:px-16 lg:py-[100px]">
      <div className="about-layout">
        <div className="about-portrait" data-reveal>
          <div className="about-portrait__frame">
            <picture>
              <source srcSet="/images/michael.webp" type="image/webp" />
              <img
                src={content.who.portrait}
                alt={content.who.portraitAlt}
                width={720}
                height={720}
                decoding="async"
                loading="lazy"
              />
            </picture>
          </div>
        </div>

        <div className="card-glass content-shield about-lux-card rounded-2xl border-t-4 border-[#82152B] bg-white/95 p-6 shadow-2xl shadow-[#82152B]/15 backdrop-blur-md md:p-8">
          <div data-reveal>
            <p className="about-badge about-badge--lux mb-3">{content.who.title}</p>
            <h2 className="section-title-rule text-h2 about-lux-name">
              <AccentLead text={content.who.name} />
            </h2>
            <div className="about-creds-primary" aria-label="הסמכות ראשיות">
              {content.who.primaryCreds.map((cred) => (
                <span key={cred} className="about-cred font-bold text-[#82152B]">
                  {cred}
                </span>
              ))}
            </div>
            <p className="about-copy-soft about-copy-lux mt-4 text-lead">
              <HighlightCopy text={content.who.role} />
            </p>
            <p className="about-copy-soft about-copy-lux mt-2 text-body">
              <HighlightCopy text={content.who.years} />
            </p>
          </div>

          <div className="mt-8 space-y-6 about-copy-stack" data-reveal>
            {content.who.paragraphs.map((p) => (
              <p key={p} className="about-copy-soft about-copy-lux text-body">
                <HighlightCopy text={p} />
              </p>
            ))}
          </div>

          <div className="mt-6" data-reveal>
            <a href="#credentials" className="quote-more btn-burgundy inline-flex">
              {content.credentials.more}
            </a>
          </div>

          <div className="clinic-card mt-10 rounded-2xl px-6 py-5" data-reveal>
            <p className="text-caption tracking-widest text-ink-soft">כתובת הקליניקה</p>
            <a
              href={content.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="clinic-address mt-2 inline-block text-lead font-extrabold text-[#82152B] transition hover:text-[#C5A059]"
            >
              {content.address}
            </a>
            <a href={content.phoneHref} className="mt-3 block text-body text-burgundy">
              {content.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

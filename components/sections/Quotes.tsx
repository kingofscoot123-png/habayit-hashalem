"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AccentLead } from "@/components/AccentLead";
import { QuoteStars } from "@/components/QuoteStars";
import { content } from "@/content";

type Quote = { punch: string; quote: string; name: string; group: string };

function QuoteCard({ punch, quote, name, group }: Quote) {
  return (
    <figure className="card-glass quote-card quote-card--uniform quote-card--google quote-card--authored card-lift rounded-2xl border-t-4 border-[#82152B] bg-white/95 p-6 shadow-2xl shadow-[#82152B]/15 backdrop-blur-md md:p-8">
      <figcaption className="quote-card__who quote-card__who--top">
        <span className="quote-card__name">{name}</span>
      </figcaption>
      <div className="quote-card__meta">
        <QuoteStars />
        <a
          href={content.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="quote-card__google"
        >
          {content.quotes.googleBadge}
        </a>
      </div>
      <p className="quote-card__group">{group}</p>
      <p className="quote-card__punch">"{punch}"</p>
      <blockquote className="quote-card__text">{quote}</blockquote>
    </figure>
  );
}

export function Quotes() {
  const all = useMemo<Quote[]>(
    () =>
      content.quotes.groups.flatMap((group) =>
        group.items.map((item) => ({ ...item, group: group.title })),
      ),
    [],
  );
  const [index, setIndex] = useState(0);
  const [per, setPer] = useState(1);
  const [modal, setModal] = useState(false);
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setPer(mq.matches ? 3 : 1);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModal(false);
    };
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.documentElement.classList.add("quote-reader-open");
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      document.documentElement.classList.remove("quote-reader-open");
      document.removeEventListener("keydown", onKey);
    };
  }, [modal]);

  const max = Math.max(1, all.length - per + 1);
  const page = ((index % max) + max) % max;
  const visible = all.slice(page, page + per);

  return (
    <section id="quotes" className="site-section site-section--band-b mishpacha-canvas px-5 py-16 sm:px-6 lg:px-16 lg:py-[100px]">
      <div
        className="card-glass content-shield mx-auto mb-10 max-w-3xl rounded-2xl border-t-4 border-[#82152B] bg-white/95 p-6 text-center shadow-2xl shadow-[#82152B]/15 backdrop-blur-md md:p-8"
        data-reveal
      >
        <h2 className="section-title-rule text-h2">
          <AccentLead text={content.quotes.title} />
        </h2>
        <p className="quotes-hint mt-3">{content.quotes.hint}</p>
      </div>

      <div className="quote-carousel mx-auto max-w-6xl">
        <div className="quote-carousel__row">
          {visible.map((item) => (
            <QuoteCard key={`${item.name}-${item.punch}`} {...item} />
          ))}
        </div>
        <div className="quote-carousel__nav">
          <button type="button" className="quote-carousel__btn" aria-label="הקודם" onClick={() => setIndex((v) => v - 1)}>
            ←
          </button>
          <div className="quote-carousel__dots">
            {Array.from({ length: max }, (_, i) => (
              <button
                key={i}
                type="button"
                className={`swipe-dot ${i === page ? "is-on" : ""}`}
                aria-label={`המלצה ${i + 1}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button type="button" className="quote-carousel__btn" aria-label="הבא" onClick={() => setIndex((v) => v + 1)}>
            →
          </button>
        </div>
        <div className="quote-actions mt-8">
          <button type="button" className="quote-more btn-burgundy" onClick={() => setModal(true)}>
            {content.quotes.more}
          </button>
          <a
            href={content.reviewHref}
            target="_blank"
            rel="noopener noreferrer"
            className="quote-review-btn"
          >
            {content.quotes.leaveReview}
          </a>
        </div>
      </div>

      {modal && portalReady
        ? createPortal(
            <div className="method-modal is-on quote-reader" role="dialog" aria-modal="true" aria-label={content.quotes.more}>
              <button type="button" className="method-modal__backdrop" aria-label={content.quotes.modalClose} onClick={() => setModal(false)} />
              <div className="quote-modal quote-modal--reader">
                <div className="quote-modal__head">
                  <h3>{content.quotes.more}</h3>
                  <button
                    type="button"
                    className="quote-modal__close"
                    aria-label={content.quotes.modalClose}
                    onClick={() => setModal(false)}
                  >
                    ×
                  </button>
                </div>
                <div className="quote-modal__list">
                  {content.quotes.groups.map((group) => (
                    <div key={group.title} className="quote-modal__group">
                      <h4 className="quote-modal__group-title">{group.title}</h4>
                      {group.items.map((item) => (
                        <figure
                          key={`${group.title}-${item.name}-${item.punch}`}
                          className="quote-card quote-card--google quote-card--authored rounded-2xl border-t-4 border-[#82152B] bg-white p-5 shadow-xl md:p-6"
                        >
                          <figcaption className="quote-card__who quote-card__who--top">
                            <span className="quote-card__name">{item.name}</span>
                          </figcaption>
                          <div className="quote-card__meta">
                            <QuoteStars />
                            <a
                              href={content.reviewHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="quote-card__google"
                            >
                              {content.quotes.googleBadge}
                            </a>
                          </div>
                          <p className="quote-card__punch">"{item.punch}"</p>
                          <blockquote className="quote-card__text">{item.quote}</blockquote>
                        </figure>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="quote-modal__foot">
                  <a
                    href={content.reviewHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="quote-review-btn"
                  >
                    {content.quotes.leaveReview}
                  </a>
                  <button type="button" className="btn-ghost rounded-2xl px-5 py-2.5 text-base font-semibold" onClick={() => setModal(false)}>
                    {content.quotes.modalClose}
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}

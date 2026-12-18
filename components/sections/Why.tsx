"use client";

import { useEffect, useRef, useState } from "react";
import { AccentLead } from "@/components/AccentLead";
import { content } from "@/content";

/**
 * למה לבחור — desktop grid; mobile horizontal snap carousel
 * so steps read across (not a long vertical megillah).
 */
export function Why() {
  const items = content.why.items;
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      const cards = [...track.querySelectorAll<HTMLElement>(".why-grid-card")];
      if (cards.length === 0) return;
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const center = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(center - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setActive(best);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelectorAll<HTMLElement>(".why-grid-card")[i];
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <section
      id="why"
      className="why-radar why-radar--grid mishpacha-canvas overflow-visible px-5 py-12 sm:px-6 lg:px-16 lg:py-[100px]"
    >
      <div
        className="card-glass content-shield why-radar__head mx-auto mb-8 max-w-3xl rounded-2xl border-t-4 border-[#82152B] bg-white p-6 text-center shadow-2xl shadow-[#82152B]/15 md:p-8"
        data-reveal
      >
        <h2 className="section-title-rule text-h2">
          <AccentLead text={content.why.title} />
        </h2>
        <p className="mt-3 text-caption text-ink-soft">
          <span className="copy-accent font-semibold text-[#C5A059]">{content.why.core}</span>
        </p>
      </div>

      <div
        ref={trackRef}
        className="why-grid-cards why-grid-track mx-auto max-w-6xl"
        data-stagger
      >
        {items.map((item, i) => (
          <article
            key={item.title}
            className="why-grid-card card-glass rounded-2xl border-t-4 border-[#82152B] bg-white p-5 shadow-xl md:p-6"
          >
            <span className="why-grid-card__n">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="why-grid-card__title">
              <span className="why-depth__emoji" aria-hidden="true">
                {item.emoji}
              </span>
              {item.title}
            </h3>
            <p className="why-grid-card__body">{item.body}</p>
          </article>
        ))}
      </div>

      <div className="why-grid-dots md:hidden" role="tablist" aria-label="למה לבחור בקליניקה">
        {items.map((item, i) => (
          <button
            key={item.title}
            type="button"
            className={`why-grid-dot ${active === i ? "is-on" : ""}`}
            aria-label={`סיבה ${i + 1}`}
            aria-selected={active === i}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}

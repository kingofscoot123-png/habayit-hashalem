"use client";

import { useEffect, useRef, useState } from "react";
import { AccentLead } from "@/components/AccentLead";
import { content } from "@/content";

const POST_TONES = ["burgundy", "gold", "sage", "copper", "wine", "bronze"] as const;

export function Posts() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const items = content.posts.items;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      const cards = [...track.querySelectorAll<HTMLElement>(".posts-lux__card")];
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
    const card = track.querySelectorAll<HTMLElement>(".posts-lux__card")[i];
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <section id="posts" className="posts-lux mishpacha-canvas px-5 py-12 sm:px-6 lg:px-16 lg:py-16">
      <div className="posts-lux__head mx-auto mb-7 max-w-2xl text-center" data-reveal>
        <h2 className="section-title-rule text-h2">
          <AccentLead text={content.posts.title} />
        </h2>
        <span className="posts-lux__rule" aria-hidden="true" />
        <p className="posts-lux__hint">{content.posts.hint}</p>
      </div>

      <div
        ref={trackRef}
        className="posts-lux__grid posts-lux__track mx-auto max-w-5xl gap-4 md:grid md:grid-cols-2 lg:grid-cols-3"
        data-stagger
      >
        {items.map((item, i) => (
          <article
            key={item.title}
            className={`posts-lux__card posts-lux__card--tone-${POST_TONES[i % POST_TONES.length]}`}
            data-reveal
          >
            <p className="posts-lux__eyebrow">טיפול רגשי</p>
            <h3 className="posts-lux__title">{item.title}</h3>
            <p className="posts-lux__body">{item.body}</p>
          </article>
        ))}
      </div>

      <div className="posts-lux__dots md:hidden" role="tablist" aria-label="פוסטים מהקהילה">
        {items.map((item, i) => (
          <button
            key={item.title}
            type="button"
            className={`posts-lux__dot ${active === i ? "is-on" : ""}`}
            aria-label={`פוסט ${i + 1}`}
            aria-selected={active === i}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}

"use client";

import { AccentLead } from "@/components/AccentLead";
import { content } from "@/content";

/**
 * למה לבחור — static card grid (no sticky pin).
 * Pin/scrub stays only on "במה אני מטפל".
 */
export function Why() {
  const items = content.why.items;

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

      <div className="why-grid-cards mx-auto max-w-6xl" data-stagger>
        {items.map((item, i) => (
          <article key={item.title} className="why-grid-card card-glass rounded-2xl border-t-4 border-[#82152B] bg-white p-5 shadow-xl md:p-6">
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
    </section>
  );
}

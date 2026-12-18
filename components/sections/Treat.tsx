import { AccentLead } from "@/components/AccentLead";
import { content } from "@/content";

const flow = ["now", "how", "result"] as const;

/**
 * במה אני מטפל — stacked cards, full copy in flow.
 * No pin-scrub, no house/hotel visual, no scroll-jack.
 */
export function Treat() {
  const items = content.treat.items;

  return (
    <section
      id="treat"
      className="treat-list mishpacha-canvas"
      aria-label={content.treat.title}
    >
      <div className="treat-stack__inner">
        <header
          className="treat-stack__head card-glass content-shield mx-auto mb-8 max-w-3xl rounded-2xl border-t-4 border-[#82152B] bg-white/95 p-5 text-center shadow-2xl shadow-[#82152B]/15 md:mb-10 md:p-8"
          data-reveal
        >
          <h2 className="section-title-rule text-h2 text-[#82152B]">
            <AccentLead text={content.treat.title} />
          </h2>
          <span className="treat-stack__rule" aria-hidden="true" />
          <p className="treat-stack__lead leading-relaxed">{content.treat.lead}</p>
        </header>

        <div className="treat-stack__list">
          {items.map((item) => (
            <article key={item.n} className="treat-stack__card border-[#C5A059]/40">
              <div className="treat-stack__meta">
                <span className="treat-stack__n">{item.n}</span>
                <span className="treat-stack__tag">{item.tag}</span>
              </div>
              <h3 className="treat-stack__title text-[#82152B]">{item.title}</h3>
              <div className="treat-stack__blocks">
                {flow.map((key) => (
                  <section
                    key={key}
                    className={`treat-stack__block treat-stack__block--${key}`}
                  >
                    <h4>{content.treat.labels[key]}</h4>
                    <p>{item[key]}</p>
                  </section>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

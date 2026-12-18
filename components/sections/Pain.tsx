import { AccentLead } from "@/components/AccentLead";
import { content } from "@/content";

/**
 * מה כואב עכשיו — stacked cards in normal page flow.
 * Images scroll with the page; nothing pins or attaches to the viewport.
 */
export function Pain() {
  return (
    <section
      id="about"
      className="pain-section pain-static mishpacha-canvas relative z-10 mt-0 px-5 pt-6 pb-14 sm:px-6 sm:pb-16 lg:px-16 lg:pb-20"
    >
      <div
        className="card-glass content-shield mx-auto mb-6 max-w-3xl rounded-2xl border-t-4 border-[#82152B] bg-white/95 p-5 text-center shadow-2xl shadow-[#82152B]/15 backdrop-blur-md md:mb-8 md:p-8"
        data-reveal
      >
        <p className="section-welcome">
          {content.pain.welcome.split(/\s+[—–]\s+/).map((part, i) => (
            <span key={part}>
              {i > 0 ? (
                <span className="gold-sep" aria-hidden="true">
                  {" "}
                  •{" "}
                </span>
              ) : null}
              {part}
            </span>
          ))}
        </p>
        <h2 className="section-title-rule text-h2">
          <AccentLead text={content.pain.title} />
        </h2>
      </div>
      <div className="pain-stage mx-auto">
        {content.pain.cards.map((card) => (
          <article key={card.title} data-pain-card className="pain-card">
            <div className="media-zoom pain-card__media">
              <img src={card.image} alt={card.alt} />
            </div>
            <div className="pain-card__copy">
              <h3>{card.title}</h3>
              <p>{card.line}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

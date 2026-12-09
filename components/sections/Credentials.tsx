"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AccentLead } from "@/components/AccentLead";
import { content } from "@/content";

type CertItem = (typeof content.credentials.items)[number];

export function Credentials() {
  const [view, setView] = useState<CertItem | null>(null);
  const [portalReady, setPortalReady] = useState(false);
  const items = content.credentials.items;

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    if (!view) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setView(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [view]);

  const modal =
    view && portalReady
      ? createPortal(
          <div className="method-modal cert-modal is-on" role="dialog" aria-modal="true" aria-label={view.alt}>
            <button
              type="button"
              className="method-modal__backdrop cert-modal__backdrop"
              aria-label="סגירה"
              onClick={() => setView(null)}
            />
            <div className="cert-modal__panel method-modal__panel">
              <button
                type="button"
                className="cert-modal__close"
                aria-label="סגירה"
                onClick={() => setView(null)}
              >
                <span aria-hidden="true">×</span>
              </button>
              <img src={view.src} alt={view.alt} />
              <p className="cert-modal__caption">{view.alt}</p>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <section id="credentials" className="mishpacha-canvas px-5 py-16 sm:px-6 lg:px-16 lg:py-[100px]">
      <div
        className="card-glass content-shield mx-auto mb-10 max-w-3xl rounded-2xl border-t-4 border-[#82152B] bg-white p-6 text-center shadow-2xl shadow-[#82152B]/15 md:p-8"
        data-reveal
      >
        <h2 className="section-title-rule text-h2">
          <AccentLead text={content.credentials.title} />
        </h2>
        <p className="mt-3 text-body text-ink">{content.credentials.lead}</p>
      </div>
      <div className="cert-grid mx-auto max-w-5xl" data-stagger>
        {items.map((item) => (
          <button
            key={item.src}
            type="button"
            className="cert-tile"
            onClick={() => setView(item)}
            aria-label={item.alt}
          >
            <span className="cert-tile__frame">
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            </span>
            <span className="cert-tile__label">{item.alt}</span>
          </button>
        ))}
      </div>

      {modal}
    </section>
  );
}

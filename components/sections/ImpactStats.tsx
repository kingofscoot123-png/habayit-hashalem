"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/content";

function useCountUp(target: number, run: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) {
      setN(0);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1450);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target]);
  return n;
}

export function ImpactStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setRun(true);
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const items = content.impact.items;
  const c0 = useCountUp(items[0].value, run);
  const c1 = useCountUp(items[1].value, run);
  const c2 = useCountUp(items[2].value, run);
  const counts = [c0, c1, c2];

  return (
    <section
      className="impact-bar impact-bar--burgundy mx-5 my-8 rounded-2xl border border-[#C5A059]/40 p-8 text-white shadow-2xl sm:mx-6 lg:mx-16"
      aria-label={content.impact.title}
      data-reveal
    >
      <div ref={ref} className="impact-bar__inner mx-auto max-w-5xl">
        <div className="impact-bar__live">
          <span className="impact-bar__pill">נתוני אמון בלייב</span>
        </div>
        <p className="impact-bar__title">{content.impact.title}</p>
        <div className="impact-bar__grid">
          {items.map((item, i) => {
            const isSatisfaction = item.suffix === "%";
            const inner = (
              <>
                <p className="impact-bar__num">
                  {counts[i]}
                  {item.suffix}
                </p>
                <p className="impact-bar__label">{item.label}</p>
              </>
            );
            return (
              <div key={item.label} className="impact-bar__cell">
                {isSatisfaction ? (
                  <a
                    href={content.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="impact-bar__link"
                    aria-label={`${item.label} — ביקורות בגוגל`}
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

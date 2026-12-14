import { content } from "@/content";

const BOOKING_WA = `https://wa.me/972543534973?text=${encodeURIComponent(
  "שלום, אשמח לבדוק זמינות בבית השלם.",
)}`;

export function BookingStrip() {
  return (
    <section
      id="booking"
      dir="rtl"
      className="relative z-10 border-t border-[rgba(201,164,104,0.22)] bg-[#141312] px-6 py-16 text-[#f3ebe0] md:py-20"
      style={{ fontFamily: '"Heebo", "Albert Sans", ui-sans-serif, system-ui, sans-serif' }}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a468]">הזמנה</p>
          <h2
            className="mt-3 text-[clamp(1.7rem,3vw,2.4rem)] font-normal leading-tight"
            style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
          >
            בדיקת זמינות
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[rgba(243,235,224,0.64)]">
            {content.brand} · {content.address}
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <a
            href={BOOKING_WA}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-[#c9a468] bg-[#c9a468] px-6 py-3 text-[13px] font-semibold text-[#141312] transition hover:bg-transparent hover:text-[#c9a468]"
          >
            וואטסאפ
          </a>
          <a
            href={content.phoneHref}
            className="inline-flex items-center rounded-full border border-[rgba(243,235,224,0.28)] px-6 py-3 text-[13px] font-medium text-[#f3ebe0] transition hover:border-[#c9a468] hover:text-[#c9a468]"
          >
            {content.phoneDisplay}
          </a>
          <a
            href={content.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] text-[rgba(243,235,224,0.64)] underline-offset-4 transition hover:text-[#c9a468] hover:underline"
          >
            {content.address}
          </a>
        </div>
      </div>
    </section>
  );
}

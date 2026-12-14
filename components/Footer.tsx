import Link from "next/link";
import { content } from "@/content";

export function Footer({ tone = "studio" }: { tone?: "studio" | "palace" }) {
  const palace = tone === "palace";
  return (
    <footer
      data-tone={tone}
      className={
        palace
          ? "border-t border-[rgba(201,164,104,0.18)] bg-[#0a0705] px-6 py-16 text-[#f3ebe0]"
          : "border-t border-[rgba(130,21,43,0.12)] bg-[rgba(250,245,239,0.85)] px-6 py-16 backdrop-blur-[2px]"
      }
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center">
        <p className={`text-caption tracking-[0.14em] ${palace ? "text-[#c9a468]" : "text-[#82152B]"}`}>
          {content.footer}
        </p>
        <a
          href={content.phoneHref}
          className={
            palace
              ? "text-lead text-[#f3ebe0] transition hover:text-[#c9a468]"
              : "text-lead text-[#82152B] transition hover:text-burgundy"
          }
        >
          {content.phoneDisplay}
        </a>
        <a
          href={content.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className={
            palace
              ? "clinic-address text-caption font-bold text-[rgba(243,235,224,0.64)] transition hover:text-[#c9a468]"
              : "clinic-address text-caption font-bold transition hover:text-[#C5A059]"
          }
        >
          {content.legal.clinic}
        </a>
        <nav aria-label="מידע משפטי" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-base font-semibold">
          <Link
            href="/privacy/"
            className={palace ? "text-[rgba(243,235,224,0.64)] transition hover:text-[#c9a468]" : "text-ink-soft transition hover:text-accent"}
          >
            {content.legal.privacy}
          </Link>
          <Link
            href="/terms/"
            className={palace ? "text-[rgba(243,235,224,0.64)] transition hover:text-[#c9a468]" : "text-ink-soft transition hover:text-accent"}
          >
            {content.legal.terms}
          </Link>
          <Link
            href="/cookies/"
            className={palace ? "text-[rgba(243,235,224,0.64)] transition hover:text-[#c9a468]" : "text-ink-soft transition hover:text-accent"}
          >
            {content.legal.cookies}
          </Link>
        </nav>
      </div>
    </footer>
  );
}

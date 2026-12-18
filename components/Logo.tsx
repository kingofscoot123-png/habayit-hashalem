import { content } from "@/content";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`min-w-0 ${className}`}>
      <span className="logo-word block font-display text-xl font-extrabold leading-none tracking-[-0.03em]">
        {content.brand}
      </span>
      <span className="logo-sub text-xs font-extrabold tracking-[0.16em] text-gold">{content.person}</span>
    </span>
  );
}

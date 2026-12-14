"use client";

import { ArrivalPalaceScroll } from "@/components/ui/arrival-palace-scroll";

const PALACE_FONTS =
  '"Heebo", "Frank Ruhl Libre", "Albert Sans", ui-sans-serif, system-ui, sans-serif';

/** Demo wrapper: palace film, Heebo, and Frank Ruhl Libre on the home route. */
export function ArrivalPalaceSite() {
  return (
    <div className="arrival-palace-site min-h-screen bg-[#141312]" dir="rtl" style={{ fontFamily: PALACE_FONTS }}>
      <ArrivalPalaceScroll />
    </div>
  );
}

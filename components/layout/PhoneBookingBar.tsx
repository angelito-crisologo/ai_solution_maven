"use client";

import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { btnPrimary, cx } from "@/lib/ui";
import { BookingLink } from "../BookingLink";

/** Pages without the bar. Privacy has no call to action besides the header. */
const HIDDEN_ON = new Set(["/privacy"]);

/**
 * Sticky "Book an intro call" bar on phones and tablets (below 1024 px).
 * It sits in the flow after the footer, so at the end of the page it rests
 * below the footer instead of covering it. globals.css adds scroll padding so
 * a focused field or the form's submit button is never left underneath it.
 */
export function PhoneBookingBar() {
  const pathname = usePathname() ?? "/";
  if (HIDDEN_ON.has(pathname)) return null;
  return (
    <aside
      aria-label={site.ctaLabel}
      className="sticky bottom-0 z-20 border-t border-line bg-white px-4 py-2.5 nav:hidden"
    >
      <BookingLink location="phone_bar" className={cx(btnPrimary, "flex w-full")}>
        {site.ctaLabel}
      </BookingLink>
    </aside>
  );
}

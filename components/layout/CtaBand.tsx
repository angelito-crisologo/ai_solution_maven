import { site } from "@/content/site";
import { btnOnNavy, btnPrimaryLarge, cx } from "@/lib/ui";
import { BookingLink } from "../BookingLink";

type Props = {
  heading?: string;
  text?: string;
  /** Small line above the heading, as on Work. */
  eyebrow?: string;
  /** Sent with the GA4 booking event. */
  location?: string;
  /** "navy" is the site-wide band; "light" is the Services closing band. */
  tone?: "navy" | "light";
  /** Balanced heading wrap. Home uses natural wrapping. */
  balance?: boolean;
};

/** The closing call-to-action band. Defaults to the site-wide copy. */
export function CtaBand({
  heading = site.ctaBand.heading,
  text = site.ctaBand.text,
  eyebrow,
  location = "cta_band",
  tone = "navy",
  balance = true,
}: Props) {
  const navy = tone === "navy";
  return (
    <section
      aria-labelledby="h-cta"
      className={cx("px-gutter py-section", navy ? "on-navy bg-navy-900" : "bg-surface")}
    >
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-x-12 gap-y-6">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
          {eyebrow ? (
            <p className={cx("m-0 text-label", navy ? "text-navy-100" : "text-ink-700")}>{eyebrow}</p>
          ) : null}
          <h2
            id="h-cta"
            className={cx(
              "m-0 text-h2",
              navy ? "text-white" : "text-navy-900",
              balance && "[text-wrap:balance]",
            )}
          >
            {heading}
          </h2>
          {text ? (
            <p className={cx("m-0 max-w-[56ch]", navy ? "text-navy-100" : "text-ink-700")}>{text}</p>
          ) : null}
        </div>
        <BookingLink
          location={location}
          className={cx(navy ? btnOnNavy : btnPrimaryLarge, "flex-[1_1_220px] min-[700px]:max-w-[280px]")}
        >
          {site.ctaBand.button}
        </BookingLink>
      </div>
    </section>
  );
}

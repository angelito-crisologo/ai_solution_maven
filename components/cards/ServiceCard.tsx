import Link from "next/link";
import type { Card } from "@/content/pages";
import { cx, h3Class } from "@/lib/ui";
import { ArrowRight, IconTile } from "../Icons";

/**
 * Service card: line icon in a Teal 50 tile, title and text. With `href` the
 * title is a link that covers the whole card, and the card shows a hover
 * border and an arrow; without it the card is plain and has no hover.
 */
export function ServiceCard({ title, text, icon, href }: Card) {
  return (
    <article
      className={cx(
        "relative flex flex-col gap-3 rounded-card border border-line bg-white p-6",
        href && "transition-colors hover:border-teal-700",
      )}
    >
      <IconTile name={icon} />
      <h3 className={h3Class}>
        {href ? (
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-navy-900 no-underline after:absolute after:inset-0 after:rounded-card hover:text-teal-700 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-[3px] focus-visible:after:outline-teal-700"
          >
            {title}
            <ArrowRight />
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className="m-0">{text}</p>
    </article>
  );
}

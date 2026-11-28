import type { Card } from "@/content/pages";
import { h3Class } from "@/lib/ui";
import { IconTile } from "../Icons";

/** Service card: line icon in a Teal 50 tile, title and text. */
export function ServiceCard({ title, text, icon }: Card) {
  return (
    <article className="flex flex-col gap-3 rounded-card border border-line bg-white p-6 transition-colors hover:border-teal-700">
      <IconTile name={icon} />
      <h3 className={h3Class}>{title}</h3>
      <p className="m-0">{text}</p>
    </article>
  );
}

type Props = {
  /** What still needs confirming, from the copy deck's square brackets. */
  children: string;
};

/**
 * The one way an unresolved fact appears on the site: a visible, clearly
 * marked chip. `npm run check:placeholders` fails while any remain.
 */
export function Placeholder({ children }: Props) {
  return (
    <span
      data-placeholder=""
      className="inline rounded-tag border border-dashed border-placeholder-ink bg-placeholder-tint px-2 py-0.5 text-label text-placeholder-ink"
    >
      Placeholder: {children}
    </span>
  );
}

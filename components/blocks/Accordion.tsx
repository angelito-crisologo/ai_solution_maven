"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { RichText as RichTextValue } from "@/content/types";
import { cx } from "@/lib/ui";
import { ChevronDown } from "../Icons";
import { RichText } from "../RichText";

type Item = { readonly q: string; readonly a: RichTextValue };

/**
 * Disclosure list: each question is a button with aria-expanded, and more
 * than one answer can be open. Up and Down move between questions; Home and
 * End jump to the first and last. The first answer starts open.
 */
export function Accordion({ items, idPrefix }: { items: readonly Item[]; idPrefix: string }) {
  const [open, setOpen] = useState<boolean[]>(() => items.map((_, i) => i === 0));
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = buttons.current.findIndex((b) => b === document.activeElement);
    if (current < 0) return;
    const last = items.length - 1;
    const next =
      event.key === "ArrowDown"
        ? (current + 1) % items.length
        : event.key === "ArrowUp"
          ? (current - 1 + items.length) % items.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    buttons.current[next]?.focus();
  }

  return (
    <div onKeyDown={onKeyDown} className="flex max-w-[820px] flex-col border-b border-line">
      {items.map((item, i) => {
        const expanded = open[i];
        const buttonId = `${idPrefix}-btn-${i}`;
        const panelId = `${idPrefix}-panel-${i}`;
        return (
          <div key={item.q} className="border-t border-line">
            <h3 className="m-0">
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen((state) => state.map((v, j) => (j === i ? !v : v)))}
                className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 rounded-tag border-0 bg-transparent px-1 py-4 text-left text-[20px] font-semibold leading-[1.4] text-navy-900 hover:text-teal-700 focus-visible:outline-offset-2 active:bg-surface"
              >
                <span>{item.q}</span>
                <ChevronDown
                  size={24}
                  className={cx("flex-none transition-transform", expanded && "rotate-180")}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!expanded}
              className="px-1 pb-5"
            >
              <p className="m-0 max-w-[62ch]">
                <RichText value={item.a} />
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

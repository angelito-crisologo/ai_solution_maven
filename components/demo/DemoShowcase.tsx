"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { demoCopy, demos } from "@/content/demos";
import { cx } from "@/lib/ui";
import { DemoLabel } from "../cards/DemoLabel";
import { ExternalLink, Expand } from "../Icons";
import { RichText } from "../RichText";
import { Lightbox } from "./Lightbox";

type Props = {
  /** "home" is the hero viewer; "work" adds the demo cards beside it. */
  variant: "home" | "work";
};

const liveLinkClass =
  "inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap font-semibold text-teal-700 underline-offset-4 hover:text-navy-900 active:translate-y-px";

/**
 * The demo viewer: ARIA tabs (roving tabindex, arrow keys, Home and End),
 * two screenshots per demo with thumbnails, a caption and a full-size
 * lightbox. A demo with a public link shows "Open the live demo".
 */
export function DemoShowcase({ variant }: Props) {
  const [active, setActive] = useState(0);
  const [shot, setShot] = useState(0);
  const [open, setOpen] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const opener = useRef<HTMLElement | null>(null);
  const demo = demos[active];
  const image = demo.images[shot];
  const total = demo.images.length;
  const home = variant === "home";

  const select = useCallback((index: number) => {
    setActive(index);
    setShot(0);
  }, []);

  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    const last = demos.length - 1;
    const next =
      event.key === "ArrowRight"
        ? (active + 1) % demos.length
        : event.key === "ArrowLeft"
          ? (active - 1 + demos.length) % demos.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  }

  const viewerRef = useRef<HTMLDivElement | null>(null);

  /**
   * A Work card shows its demo in the viewer. When the viewer sits above the
   * cards (below 1024 px) and is off screen, bring it into view so the change
   * can be seen.
   */
  function showFromCard(index: number) {
    select(index);
    const box = viewerRef.current?.getBoundingClientRect();
    if (box && (box.bottom < 0 || box.top > window.innerHeight * 0.5)) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      viewerRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  }

  function openLightbox(from: HTMLElement, index = active) {
    opener.current = from;
    if (index !== active) select(index);
    setOpen(true);
  }

  function closeLightbox() {
    setOpen(false);
    // Return focus to whatever opened it.
    requestAnimationFrame(() => opener.current?.focus());
  }

  const viewer = (
    <div
      ref={viewerRef}
      role="group"
      aria-label={demoCopy.viewerLabel}
      className={cx(
        "flex min-w-0 flex-col gap-3 rounded-card border border-line p-3",
        home ? "bg-surface" : "bg-white",
      )}
    >
      {demo.synthetic ? (
        <div className="flex min-h-[44px] flex-wrap items-center justify-between gap-2">
          <DemoLabel />
        </div>
      ) : null}

      <div
        role="tablist"
        aria-label={demoCopy.tabsLabel}
        onKeyDown={onTabKey}
        className={cx(
          "grid grid-cols-2 gap-1 rounded-control two:grid-cols-4 border border-line p-1",
          home ? "bg-white" : "bg-surface",
        )}
      >
        {demos.map((d, i) => {
          const selected = i === active;
          return (
            <button
              key={d.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${variant}-tab-${d.id}`}
              aria-selected={selected}
              aria-controls={`${variant}-demo-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={cx(
                "min-h-[44px] cursor-pointer rounded-image border-0 px-2 py-1.5 text-[clamp(14px,1.3vw,16px)] font-semibold leading-[1.2] hover:shadow-[inset_0_0_0_1.5px_#0b6c78] focus-visible:outline-offset-2 active:translate-y-px",
                selected ? "bg-navy-900 text-white" : "bg-transparent text-navy-900",
              )}
            >
              {d.title}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${variant}-demo-panel`}
        aria-labelledby={`${variant}-tab-${demo.id}`}
        className="flex flex-col gap-3"
      >
        <button
          type="button"
          aria-label={`${demoCopy.viewFullSize}: ${image.alt}`}
          onClick={(event) => openLightbox(event.currentTarget)}
          className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-image border border-line bg-white p-0 hover:border-teal-700"
        >
          <Image
            key={image.src}
            src={image.src}
            alt=""
            fill
            sizes="(min-width: 1280px) 660px, (min-width: 1024px) 55vw, 92vw"
            priority={home && active === 0 && shot === 0}
            className="object-cover object-left-top"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 right-2.5 flex h-10 w-10 items-center justify-center rounded-control bg-navy-900 text-white"
          >
            <Expand />
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <div className="flex flex-none gap-2">
            {demo.images.map((thumb, i) => (
              <button
                key={thumb.src}
                type="button"
                aria-label={demoCopy.shotLabel(i + 1, total)}
                aria-pressed={i === shot}
                onClick={() => setShot(i)}
                className={cx(
                  "relative aspect-[16/10] w-[72px] cursor-pointer overflow-hidden rounded-image border-2 bg-white p-0 hover:border-teal-700 focus-visible:outline-offset-2",
                  i === shot ? "border-teal-700" : "border-line",
                )}
              >
                <Image src={thumb.src} alt="" fill sizes="72px" className="object-cover object-left-top" />
              </button>
            ))}
          </div>
          <p className="m-0 min-w-0 flex-[1_1_150px] text-[15px] leading-[1.4] text-ink-700">
            {image.alt}
          </p>
          {demo.liveUrl ? (
            <a
              href={demo.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cx(liveLinkClass, "text-[16px]")}
            >
              {demoCopy.liveDemo}
              <span className="sr-only"> {demoCopy.newTab}</span>
              <ExternalLink size={18} />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {home ? (
        viewer
      ) : (
        <div className="grid grid-cols-1 items-start gap-[clamp(16px,2.4vw,32px)] nav:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {viewer}
          <div className="flex min-w-0 flex-col gap-3">
            {demos.map((d, i) => (
              <article
                key={d.id}
                className={cx(
                  "relative flex flex-col gap-2 rounded-card border-2 bg-white p-5 transition-colors",
                  i === active ? "border-teal-700" : "border-line hover:border-ink-500",
                )}
              >
                <h3 className="m-0 text-h3 text-navy-900">
                  {/* The title button covers the card; the links below sit above it. */}
                  <button
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => showFromCard(i)}
                    className="cursor-pointer border-0 bg-transparent p-0 text-left font-[inherit] text-inherit after:absolute after:inset-[-2px] after:rounded-card focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-[3px] focus-visible:after:outline-teal-700"
                  >
                    {d.title}
                  </button>
                </h3>
                <p className="m-0 text-body-sm">{d.text}</p>
                <p className="m-0 text-small text-ink-500">
                  <span className="font-semibold text-navy-900">{demoCopy.builtWithLabel}</span>{" "}
                  <RichText value={d.builtWith} />
                </p>
                <div className="relative z-[1] flex flex-wrap gap-x-5 self-start">
                  <button
                    type="button"
                    onClick={(event) => openLightbox(event.currentTarget, i)}
                    className="min-h-[44px] cursor-pointer border-0 bg-transparent p-0 text-[18px] font-semibold text-teal-700 underline underline-offset-4 hover:text-navy-900"
                  >
                    {demoCopy.screenshotsLink}
                    <span className="sr-only">: {d.title}</span>
                  </button>
                  {d.liveUrl ? (
                    <a href={d.liveUrl} target="_blank" rel="noopener noreferrer" className={liveLinkClass}>
                      {demoCopy.liveDemo}
                      <span className="sr-only"> {demoCopy.newTab}</span>
                      <ExternalLink size={18} />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
      {open ? <Lightbox demo={demo} shot={shot} onShot={setShot} onClose={closeLightbox} /> : null}
    </>
  );
}

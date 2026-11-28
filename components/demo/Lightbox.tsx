"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { demoCopy, type Demo } from "@/content/demos";
import { site } from "@/content/site";
import { ChevronLeft, ChevronRight, Close } from "../Icons";

type Props = {
  demo: Demo;
  shot: number;
  onShot: (shot: number) => void;
  onClose: () => void;
};

const iconButton =
  "flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-control border-[1.5px] border-white bg-transparent text-white hover:bg-white hover:text-navy-900 active:translate-y-px";

/**
 * Full-size screenshot dialog. Focus moves to Close when it opens, Tab is
 * trapped inside, Escape or a click on the backdrop closes it, and the arrow
 * keys step through the screenshots. The caller returns focus to the opener.
 */
export function Lightbox({ demo, shot, onShot, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const total = demo.images.length;
  const image = demo.images[shot];
  const title = demoCopy.lightboxTitle(demo.title, shot + 1, total);

  useEffect(() => {
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  function step(delta: number) {
    onShot((shot + delta + total) % total);
  }

  function onKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "Tab") {
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>("button") ?? [],
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !focusable.includes(active as HTMLElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !focusable.includes(active as HTMLElement))) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      // Focusable so a click on the image keeps keyboard handling here.
      tabIndex={-1}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        // A click on the backdrop (not on the image or a control) closes it.
        if (event.target === event.currentTarget || (event.target as HTMLElement).dataset.backdrop) {
          onClose();
        }
      }}
      className="on-navy fixed inset-0 z-[100] flex outline-none flex-col gap-3 bg-[rgba(19,36,64,0.96)] p-[clamp(12px,2vw,24px)] text-white"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
          <span className="rounded-tag border border-teal-700 bg-teal-50 px-2 py-[3px] text-label text-navy-900">
            {site.demoLabel}
          </span>
          <span className="text-[16px] font-semibold">{title}</span>
        </div>
        <button
          ref={closeRef}
          type="button"
          aria-label={demoCopy.close}
          onClick={onClose}
          className={iconButton}
        >
          <Close size={22} />
        </button>
      </div>
      <div data-backdrop="true" className="flex min-h-0 flex-1 items-center justify-center">
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1600px) 1600px, 100vw"
          className="h-auto max-h-full w-auto max-w-full rounded-image bg-white object-contain"
        />
      </div>
      <div className="flex items-center justify-center gap-3">
        <button type="button" aria-label={demoCopy.previous} onClick={() => step(-1)} className={iconButton}>
          <ChevronLeft size={22} />
        </button>
        <p className="m-0 min-w-0 max-w-[60ch] text-center text-[15px] leading-[1.4] text-navy-100">
          {image.alt}
        </p>
        <button type="button" aria-label={demoCopy.next} onClick={() => step(1)} className={iconButton}>
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { staircase } from "@/content/staircase";
import { cx } from "@/lib/ui";

type Step = { readonly title: string; readonly text: string; readonly get?: string };

type Props = {
  steps: readonly Step[];
  /** "home" has compact cards; "full" (How I work) adds "What you get". */
  variant: "home" | "full";
  /** Label above each step's outcome, for the "full" variant. */
  getLabel?: string;
};

/** Block order: column, row, the step at which it fills, and its colour. */
const BLOCKS = [
  { col: 3, row: 1, at: 3, teal: true },
  { col: 2, row: 2, at: 4, teal: false },
  { col: 3, row: 2, at: 3, teal: false },
  { col: 1, row: 3, at: 4, teal: false },
  { col: 2, row: 3, at: 4, teal: false },
  { col: 3, row: 3, at: 2, teal: false },
] as const;

/** Pause between steps when a fast scroll passes several at once. */
const WALK_MS = 160;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

/**
 * "One application, then a platform". Six blocks fill as the reader scrolls
 * through the four steps: block 3 at step 2, blocks 5 and 6 at step 3 (the
 * right-hand column, teal on top) and blocks 1, 2 and 4 at step 4. With
 * reduced motion every block is filled and nothing animates. The numbered
 * buttons and the step cards select a step in place.
 */
export function Staircase({ steps, variant, getLabel }: Props) {
  const [step, setStep] = useState(1);
  const reduced = useReducedMotion();
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const fill = reduced ? 4 : step;

  // The step the reader has scrolled to, and the step on show. When a fast
  // scroll passes more than one card at once, the step on show walks there one
  // step at a time, so every step is seen in order.
  const targetRef = useRef(1);
  const shownRef = useRef(1);
  const timerRef = useRef<number>(0);

  useEffect(() => {
    // The scrolled-to step is the last card whose top has passed the middle of
    // the viewport, read on every scroll frame. A clicked step stays selected
    // until scrolling moves the reader into a different step.
    let frame = 0;
    let lastFromScroll = 0;
    const walk = () => {
      timerRef.current = 0;
      const target = targetRef.current;
      const shown = shownRef.current;
      if (shown === target) return;
      const next = shown + (target > shown ? 1 : -1);
      shownRef.current = next;
      setStep(next);
      if (next !== target) timerRef.current = window.setTimeout(walk, WALK_MS);
    };
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 2;
      let current = 1;
      stepRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) current = i + 1;
      });
      if (current !== lastFromScroll) {
        lastFromScroll = current;
        targetRef.current = current;
        if (!timerRef.current) walk();
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      window.clearTimeout(timerRef.current);
    };
  }, []);

  /** Select a step from a number button or a card, without moving the page. */
  function select(index: number) {
    window.clearTimeout(timerRef.current);
    timerRef.current = 0;
    shownRef.current = index + 1;
    targetRef.current = index + 1;
    setStep(index + 1);
  }

  return (
    <div className="grid grid-cols-1 items-start gap-[clamp(16px,6vw,88px)] three:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* Sticky diagram: a row on phones, a column beside the steps from 860 px. */}
      <div className="sticky top-0 z-[2] flex flex-row items-center gap-4 border-b border-line bg-white py-3 three:top-8 three:flex-col three:items-start three:gap-7 three:border-b-0 three:py-0">
        <div
          role="img"
          aria-label={staircase.state(fill)}
          className="grid flex-none grid-cols-[repeat(3,34px)] grid-rows-[repeat(3,34px)] gap-1 three:grid-cols-[repeat(3,clamp(72px,8vw,104px))] three:grid-rows-[repeat(3,clamp(72px,8vw,104px))] three:gap-2.5"
        >
          {BLOCKS.map((b) => {
            const on = fill >= b.at;
            const colour = b.teal ? "#1094a3" : "#132440";
            return (
              <span
                key={`${b.col}-${b.row}`}
                style={{
                  gridColumn: b.col,
                  gridRow: b.row,
                  backgroundColor: on ? colour : "rgba(255,255,255,0)",
                  border: on ? `2px solid ${colour}` : "2px dashed #7b8798",
                  transform: on || reduced ? "scale(1)" : "scale(0.9)",
                  transition: reduced
                    ? "none"
                    : "background-color .4s ease, border-color .4s ease, transform .4s ease",
                }}
                className="rounded-[5px] three:rounded-[10px]"
              />
            );
          })}
        </div>
        <div className="flex min-w-0 flex-col gap-2.5 three:gap-4">
          <p className="m-0 text-[clamp(18px,2vw,24px)] font-bold leading-[1.25] tracking-[-0.01em]">
            <span className={cx("transition-colors duration-300", fill >= 3 ? "text-navy-900" : "text-ink-500")}>
              {staircase.caption[0]}
            </span>{" "}
            <span className={cx("transition-colors duration-300", fill >= 4 ? "text-navy-900" : "text-ink-500")}>
              {staircase.caption[1]}
            </span>
          </p>
          <div role="group" aria-label={staircase.stepsLabel} className="flex gap-2">
            {steps.map((s, i) => {
              const current = step === i + 1;
              return (
                <button
                  key={s.title}
                  type="button"
                  aria-label={staircase.stepButton(i + 1, s.title)}
                  aria-current={current ? "step" : undefined}
                  onClick={() => select(i)}
                  className={cx(
                    "h-11 w-11 cursor-pointer rounded-control border-[1.5px] border-navy-900 text-[18px] font-bold hover:shadow-[0_0_0_2px_#1094a3] active:translate-y-px",
                    current ? "bg-navy-900 text-white" : "bg-white text-navy-900",
                  )}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <ol className="m-0 flex min-w-0 list-none flex-col gap-4 p-0">
        {steps.map((s, i) => {
          const current = step === i + 1;
          const number = (
            <span
              aria-hidden="true"
              className={cx(
                "flex h-12 w-12 flex-none items-center justify-center rounded-control text-[22px] font-bold",
                i === 2 ? "bg-teal-500 text-navy-900" : "bg-navy-900 text-white",
              )}
            >
              {i + 1}
            </span>
          );
          const title = (
            <button
              type="button"
              aria-current={current ? "step" : undefined}
              onClick={() => select(i)}
              className="cursor-pointer border-0 bg-transparent p-0 text-left font-[inherit] text-inherit after:absolute after:inset-[-2px] after:rounded-card focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-[3px] focus-visible:after:outline-teal-700"
            >
              <span className="sr-only">{i + 1}. </span>
              {s.title}
            </button>
          );
          return (
            <li
              key={s.title}
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              data-step={i + 1}
              className={cx(
                "relative rounded-card border-2 bg-white transition-colors duration-300",
                current ? "border-teal-700" : "border-line hover:border-ink-500",
                variant === "home"
                  ? "flex items-center gap-4 p-[clamp(16px,2vw,24px)]"
                  : "flex min-h-[200px] flex-col gap-3.5 p-[clamp(20px,2.6vw,32px)] three:min-h-[clamp(220px,40vh,340px)]",
              )}
            >
              {variant === "home" ? (
                <>
                  {number}
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="m-0 text-[clamp(20px,2vw,22px)] font-semibold leading-[1.3] text-navy-900">
                      {title}
                    </h3>
                    <p className="m-0">{s.text}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-3.5">
                    {number}
                    <h3 className="m-0 text-[clamp(22px,2.2vw,26px)] font-semibold leading-[1.3] text-navy-900">
                      {title}
                    </h3>
                  </div>
                  <p className="m-0">{s.text}</p>
                  {s.get ? (
                    <div className="mt-auto flex flex-col gap-1 border-t border-line pt-3.5">
                      <span className="text-label text-teal-700">{getLabel}</span>
                      <p className="m-0 text-body-sm text-navy-900">{s.get}</p>
                    </div>
                  ) : null}
                </>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

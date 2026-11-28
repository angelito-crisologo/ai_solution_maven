"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/content/pages";
import { BOOKING_URL } from "@/lib/booking";

const EMBED_SCRIPT = "https://app.cal.com/embed/embed.js";
const NAMESPACE = "intro";
const ELEMENT_ID = "cal-inline";
/** Give up and show the fallback message if the calendar is not ready by then. */
const TIMEOUT_MS = 15000;

type State = "waiting" | "loading" | "ready" | "failed";

/** "angelito-crisologo/30min" from "https://cal.com/angelito-crisologo/30min". */
export function calLinkFrom(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname !== "cal.com" && !u.hostname.endsWith(".cal.com")) return null;
    const path = u.pathname.replace(/^\/+|\/+$/g, "");
    return path || null;
  } catch {
    return null;
  }
}

type CalApi = ((...args: unknown[]) => void) & {
  ns: Record<string, (...args: unknown[]) => void>;
  q?: unknown[];
  loaded?: boolean;
};

/** Cal.com's documented loader stub: queues calls until embed.js arrives. */
function installCalStub() {
  const w = window as unknown as { Cal?: CalApi };
  if (w.Cal) return w.Cal;
  const push = (api: { q: unknown[] }, args: unknown) => api.q.push(args);
  const cal = function (...args: unknown[]) {
    const self = w.Cal as CalApi & { q: unknown[] };
    if (!self.loaded) {
      self.ns = {};
      self.q = self.q || [];
      const script = document.createElement("script");
      script.src = EMBED_SCRIPT;
      script.async = true;
      script.dataset.calEmbed = "true";
      document.head.appendChild(script);
      self.loaded = true;
    }
    if (args[0] === "init") {
      const api = function (...inner: unknown[]) {
        push(api as unknown as { q: unknown[] }, inner);
      } as unknown as ((...a: unknown[]) => void) & { q: unknown[] };
      const namespace = args[1];
      api.q = api.q || [];
      if (typeof namespace === "string") {
        self.ns[namespace] = self.ns[namespace] || api;
        push(self.ns[namespace] as unknown as { q: unknown[] }, args);
        push(self, ["initNamespace", namespace]);
      } else {
        push(self, args);
      }
      return;
    }
    push(self, args);
  } as CalApi;
  w.Cal = cal;
  return cal;
}

/**
 * The inline Cal.com calendar on Contact. It loads only after the page is
 * interactive and the area is near the screen, into a box of fixed height so
 * nothing shifts. The plain "Book an intro call" button beside it stays as
 * the fallback if scripts are blocked or the embed fails.
 */
export function BookingEmbed() {
  const boxRef = useRef<HTMLDivElement>(null);
  const calLink = calLinkFrom(BOOKING_URL);
  const [state, setState] = useState<State>(calLink ? "waiting" : "failed");

  useEffect(() => {
    if (!calLink) return;
    let cancelled = false;
    let observer: IntersectionObserver | undefined;
    let timer: number | undefined;

    function start() {
      if (cancelled) return;
      setState("loading");
      const Cal = installCalStub();
      Cal("init", NAMESPACE, { origin: "https://cal.com" });
      const api = Cal.ns[NAMESPACE];
      api("inline", {
        elementOrSelector: `#${ELEMENT_ID}`,
        calLink,
        config: { layout: "month_view" },
      });
      api("ui", { hideEventTypeDetails: false, layout: "month_view" });
      api("on", { action: "linkReady", callback: () => !cancelled && setState("ready") });
      api("on", { action: "linkFailed", callback: () => !cancelled && setState("failed") });
      const script = document.querySelector<HTMLScriptElement>("script[data-cal-embed]");
      script?.addEventListener("error", () => !cancelled && setState("failed"));
      timer = window.setTimeout(() => {
        if (!cancelled) setState((s) => (s === "ready" ? s : "failed"));
      }, TIMEOUT_MS);
    }

    function whenIdle() {
      const box = boxRef.current;
      if (!box || cancelled) return;
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            observer?.disconnect();
            start();
          }
        },
        { rootMargin: "300px 0px" },
      );
      observer.observe(box);
    }

    function afterLoad() {
      const idle =
        (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
          .requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle(whenIdle, { timeout: 2000 });
    }

    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener("load", afterLoad);
      if (timer) window.clearTimeout(timer);
    };
  }, [calLink]);

  const { booking } = contact;

  if (state === "failed") {
    // Scripts blocked, the embed failed or the booking link is not Cal.com:
    // the button below the calendar area is the way to book.
    return (
      <p role="status" className="m-0 rounded-control border border-line bg-white p-4 text-small text-ink-700">
        {booking.failed}
      </p>
    );
  }

  return (
    <div className="relative h-[640px] overflow-hidden rounded-control border border-line bg-white">
      {/* Cal.com draws its iframe in here. It scrolls inside the fixed box. */}
      <div
        id={ELEMENT_ID}
        ref={boxRef}
        aria-label={booking.embedLabel}
        role="region"
        // Scrolls inside the fixed box, so it must be reachable by keyboard.
        tabIndex={0}
        className="h-full w-full overflow-y-auto"
      />
      {state !== "ready" ? (
        <div className="absolute inset-0 flex flex-col gap-4 bg-white p-4">
          <p role="status" className="m-0 text-small text-ink-500">
            {booking.loading}
          </p>
          <div aria-hidden="true" className="flex flex-wrap gap-6">
              <div className="grid min-w-0 flex-[2_1_280px] grid-cols-7 gap-1.5">
                {Array.from({ length: 35 }, (_, i) => (
                  <span key={i} className="aspect-square rounded-image bg-surface motion-safe:animate-pulse" />
                ))}
              </div>
              <div className="flex min-w-0 flex-[1_1_180px] flex-col gap-2">
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className="h-11 rounded-control border-[1.5px] border-line bg-white" />
                ))}
              </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

import type { ImageAsset, RichText } from "./types";

/**
 * The demo applications, shared by the demo viewer on Home and Work. The first
 * one is the demo the viewer opens on.
 */

export type Demo = {
  readonly id: string;
  readonly title: string;
  readonly text: string;
  readonly builtWith: RichText;
  /** Built with synthetic data: shows the "Demo, synthetic data" label. */
  readonly synthetic: boolean;
  /** Public demo link, when there is one. */
  readonly liveUrl?: string;
  /** Two screenshots, in the order the viewer shows them. */
  readonly images: readonly [ImageAsset, ImageAsset];
};

const W = 1600;
const H = 1000;

export const demos: readonly Demo[] = [
  {
    id: "floor-plans",
    title: "Floor plans",
    text: "House plans you can see in 2D with room sizes, furnished, and as a 3D model you can walk through. Pick your lot and see every plan that fits it.",
    builtWith: "Python, React, Next.js, Supabase",
    synthetic: false,
    liveUrl: "https://artol-ai.vercel.app",
    images: [
      {
        src: "/images/demo-floorplan-01.webp",
        alt: "Two house plans shown as 3D models: a two-bedroom bungalow and a four-bedroom two-storey house.",
        width: W,
        height: H,
      },
      {
        src: "/images/demo-floorplan-02.webp",
        alt: "2D floor plan of a two-bedroom house with room sizes in metres and square metres.",
        width: W,
        height: H,
      },
    ],
  },
  {
    id: "timesheet",
    title: "Timesheet",
    text: "Staff enter hours by job each week, in short steps. A reviewer checks the hours before they go to the client for approval.",
    builtWith: "React, Next.js",
    synthetic: true,
    liveUrl: "https://sitehours.vercel.app",
    images: [
      {
        src: "/images/demo-timesheet-02.webp",
        alt: "Board of invoices grouped by status, from awaiting review to approved.",
        width: W,
        height: H,
      },
      {
        src: "/images/demo-timesheet-01.webp",
        alt: "Weekly timesheet with a dialog for entering shift hours and unpaid breaks.",
        width: W,
        height: H,
      },
    ],
  },
  {
    id: "leave-management",
    title: "Leave management",
    text: "Staff see their balances and request leave. Approvers see what is pending.",
    builtWith: "Power Apps, Dataverse",
    synthetic: true,
    images: [
      {
        src: "/images/demo-leave-01.webp",
        alt: "Overview of leave balances and recent requests for one employee.",
        width: W,
        height: H,
      },
      {
        src: "/images/demo-leave-02.webp",
        alt: "Form for a new leave request with a summary of days and balance.",
        width: W,
        height: H,
      },
    ],
  },
  {
    id: "asset-management",
    title: "Asset management",
    text: "Track equipment, calibration dates, work orders and who has what. Overdue items show first.",
    builtWith: "Power Apps, Dataverse, Copilot Studio",
    synthetic: true,
    images: [
      {
        src: "/images/demo-asset-01.webp",
        alt: "Equipment overview with counts, items that need attention and a status chart.",
        width: W,
        height: H,
      },
      {
        src: "/images/demo-asset-02.webp",
        alt: "List of equipment with status, location and calibration due dates.",
        width: W,
        height: H,
      },
    ],
  },
];

/** Labels for the demo viewer and its lightbox. */
export const demoCopy = {
  builtWithLabel: "Built with",
  screenshotsLink: "See the screenshots",
  liveDemo: "Open the live demo",
  viewerLabel: "Demo viewer",
  tabsLabel: "Demos",
  viewFullSize: "View full size",
  shotLabel: (n: number, total: number) => `Screenshot ${n} of ${total}`,
  lightboxTitle: (demo: string, n: number, total: number) =>
    `${demo}, screenshot ${n} of ${total}`,
  close: "Close",
  previous: "Previous screenshot",
  next: "Next screenshot",
  newTab: "(opens in a new tab)",
} as const;

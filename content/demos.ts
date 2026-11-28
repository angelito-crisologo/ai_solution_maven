import { ph, type ImageAsset, type RichText } from "./types";

/** The three demo applications, shared by the demo viewer on Home and Work. */

export type Demo = {
  readonly id: string;
  readonly title: string;
  readonly text: string;
  readonly builtWith: RichText;
  /** Public demo link. Only the timesheet has one. */
  readonly liveUrl?: string;
  /** Two screenshots, in the order the viewer shows them. */
  readonly images: readonly [ImageAsset, ImageAsset];
};

const W = 1600;
const H = 1000;

export const demos: readonly Demo[] = [
  {
    id: "timesheet",
    title: "Timesheet",
    text: "Staff enter hours by job each week, in short steps. A reviewer checks the hours before they go to the client for approval.",
    builtWith: ["Web application ", ph("confirm stack")],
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
    builtWith: ["Power Apps, Dataverse, Copilot Studio ", ph("confirm")],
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

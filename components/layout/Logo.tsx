import Image from "next/image";
import { site } from "@/content/site";
import { cx } from "@/lib/ui";

type Props = {
  /**
   * Mark size in px. "footer" is a 28 px mark with the 18 px wordmark;
   * "compact" is the phone header: 28 px mark, 14 px wordmark on two lines.
   */
  size?: 28 | 32 | 40 | "footer" | "compact";
  reversed?: boolean;
  className?: string;
};

const text: Record<NonNullable<Props["size"]>, string> = {
  28: "text-[15px] gap-2",
  32: "text-[18px] gap-2.5",
  40: "text-[22px] gap-3",
  footer: "text-[18px] gap-2.5",
  compact: "text-[14px] leading-[1.15] gap-2",
};

/** Logo lockup: the supplied mark plus the Inter 600 wordmark. */
export function Logo({ size = 32, reversed = false, className }: Props) {
  return (
    <span className={cx("flex min-w-0 items-center", text[size], className)}>
      <Image
        src={reversed ? "/brand/mark-reversed.svg" : "/brand/mark-colour.svg"}
        alt=""
        width={typeof size === "number" ? size : 28}
        height={typeof size === "number" ? size : 28}
        unoptimized
        className="flex-none"
      />
      <span
        className={cx(
          "font-semibold tracking-[-0.01em]",
          size === "compact" ? "max-w-[84px]" : "whitespace-nowrap",
          reversed ? "text-white" : "text-navy-900",
        )}
      >
        {site.name}
      </span>
    </span>
  );
}

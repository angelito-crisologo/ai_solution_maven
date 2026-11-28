import type { Metadata } from "next";
import Link from "next/link";
import { BookingLink } from "@/components/BookingLink";
import { ArrowLink } from "@/components/blocks/ArrowLink";
import { CostBand } from "@/components/blocks/CostBand";
import { Section } from "@/components/blocks/Section";
import { CredentialStrip } from "@/components/cards/CredentialTile";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { DemoShowcase } from "@/components/demo/DemoShowcase";
import { ArrowRight, IconTile } from "@/components/Icons";
import { CtaBand } from "@/components/layout/CtaBand";
import { Staircase } from "@/components/staircase/Staircase";
import { credentials } from "@/content/credentials";
import { home, meta } from "@/content/pages";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { btnPrimary, btnSecondary, cx, h2Class, h2PlainClass } from "@/lib/ui";

export const metadata: Metadata = pageMetadata(meta.home);

export default function HomePage() {
  const { hero, friction, starts, help, demosLink } = home;

  return (
    <>
      {/* Hero: offer on the left, demo viewer on the right from 1024 px */}
      <section
        aria-labelledby="h-hero"
        className="px-gutter pb-[clamp(40px,5vw,72px)] pt-[clamp(32px,5vw,72px)]"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[clamp(32px,4vw,56px)] nav:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex min-w-0 flex-col gap-5">
            <h1
              id="h-hero"
              className="m-0 text-[clamp(34px,3.9vw,48px)] font-bold leading-[1.1] tracking-[-0.02em] text-navy-900 [text-wrap:balance]"
            >
              {hero.heading}
            </h1>
            <p className="m-0 text-lead font-medium text-navy-900">{hero.subheading}</p>
            <p className="m-0 max-w-[54ch]">{hero.offer}</p>
            <div className="mt-1 flex flex-wrap gap-3">
              <BookingLink
                location="hero"
                className={cx(btnPrimary, "flex-[1_1_190px] whitespace-nowrap")}
              >
                {site.ctaLabel}
              </BookingLink>
              <Link
                href={hero.secondaryButton.href}
                className={cx(btnSecondary, "flex-[1_1_190px] whitespace-nowrap")}
              >
                {hero.secondaryButton.label}
              </Link>
            </div>
          </div>
          <DemoShowcase variant="home" />
        </div>
      </section>

      <CredentialStrip items={credentials} />

      {/* Where the friction usually is: three linked cards */}
      <section aria-labelledby="h-friction" className="bg-surface px-gutter py-section">
        <div className="mx-auto flex max-w-content flex-col gap-[clamp(20px,2.4vw,28px)]">
          <h2 id="h-friction" className={h2Class}>
            {friction.heading}
          </h2>
          <ul className="m-0 grid list-none grid-cols-1 p-0 three:grid-cols-3">
            {friction.cards.map((card, i) => {
              const linked = i < friction.cards.length - 1;
              return (
                <li
                  key={card.text}
                  className={cx(
                    "relative flex items-center gap-3.5 rounded-card border border-line bg-white px-5 py-[18px]",
                    linked && "mb-5 three:mb-0 three:mr-6",
                  )}
                >
                  <IconTile name={card.icon} small />
                  <span className="text-[19px] font-semibold leading-[1.3] text-navy-900">
                    {card.text}
                  </span>
                  {linked ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-[41px] top-full h-[22px] w-0.5 bg-teal-700 three:left-full three:top-1/2 three:h-0.5 three:w-[26px]"
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>
          <p className="m-0 text-lead-sm font-semibold text-navy-900">{friction.lead}</p>
          <p className="m-0 max-w-[62ch] text-lead-sm">{friction.text}</p>
        </div>
      </section>

      {/* How it starts: the scroll-driven staircase */}
      <Section labelledBy="h-starts" innerClassName="flex flex-col gap-[clamp(16px,3vw,40px)]">
        <h2 id="h-starts" className={h2PlainClass}>
          {starts.heading}
        </h2>
        <Staircase steps={starts.steps} variant="home" />
        <ArrowLink {...starts.link} />
      </Section>

      {/* Three ways I help */}
      <Section labelledBy="h-help" tone="surface">
        <h2 id="h-help" className={h2PlainClass}>
          {help.heading}
        </h2>
        <div className="grid grid-cols-1 gap-card-gap three:grid-cols-3">
          {help.cards.map((card) => (
            <ServiceCard key={card.title} {...card} />
          ))}
        </div>
        <ArrowLink {...help.link} />
      </Section>

      <CostBand />

      {/* One line to the demos and products on Work */}
      <section
        aria-label={demosLink.sectionLabel}
        className="bg-white px-gutter py-[clamp(24px,3.2vw,36px)]"
      >
        <div className="mx-auto flex max-w-content">
          <Link
            href={demosLink.href}
            className="inline-flex min-h-[44px] items-center gap-2 text-lead-sm font-semibold text-teal-700 underline underline-offset-4 hover:text-navy-900"
          >
            {demosLink.label}
            <ArrowRight />
          </Link>
        </div>
      </section>

      <CtaBand balance={false} />
    </>
  );
}

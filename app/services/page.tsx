import type { Metadata } from "next";
import { CostBand } from "@/components/blocks/CostBand";
import { PageIntro } from "@/components/blocks/PageIntro";
import { Section } from "@/components/blocks/Section";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { meta, services } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { h2Class } from "@/lib/ui";

export const metadata: Metadata = pageMetadata(meta.services);

export default function ServicesPage() {
  const { consulting, build, ctaBand } = services;

  return (
    <>
      <PageIntro heading={services.heading} intro={services.intro} />

      <Section id="consulting" labelledBy="h-consult" tone="surface">
        <h2 id="h-consult" className={h2Class}>
          {consulting.heading}
        </h2>
        <div className="grid grid-cols-1 gap-card-gap two:grid-cols-2">
          {consulting.cards.map((card) => (
            <ServiceCard key={card.title} {...card} />
          ))}
        </div>
      </Section>

      <Section id="build" labelledBy="h-build">
        <h2 id="h-build" className={h2Class}>
          {build.heading}
        </h2>
        <div className="grid grid-cols-1 gap-card-gap three:grid-cols-3">
          {build.cards.map((card) => (
            <ServiceCard key={card.title} {...card} />
          ))}
        </div>
      </Section>

      <CostBand />

      <CtaBand heading={ctaBand.heading} text={ctaBand.text} tone="light" location="services_band" />
    </>
  );
}

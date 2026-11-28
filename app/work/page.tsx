import type { Metadata } from "next";
import { PageIntro } from "@/components/blocks/PageIntro";
import { Section } from "@/components/blocks/Section";
import { ProductCard } from "@/components/cards/ProductCard";
import { DemoShowcase } from "@/components/demo/DemoShowcase";
import { CtaBand } from "@/components/layout/CtaBand";
import { meta, work } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { h2Class } from "@/lib/ui";

export const metadata: Metadata = pageMetadata(meta.work);

export default function WorkPage() {
  return (
    <>
      <PageIntro heading={work.heading} intro={work.intro} />

      <Section
        id="demos"
        labelledBy="h-demos"
        tone="surface"
        innerClassName="flex flex-col gap-[clamp(20px,3vw,32px)]"
      >
        <div className="flex flex-col gap-2">
          <h2 id="h-demos" className={h2Class}>
            {work.demos.heading}
          </h2>
          <p className="m-0 max-w-[80ch] text-small text-ink-500">{work.demos.banner}</p>
        </div>
        <DemoShowcase variant="work" />
      </Section>

      <Section labelledBy="h-products">
        <div className="flex flex-col gap-3">
          <h2 id="h-products" className={h2Class}>
            {work.products.heading}
          </h2>
          <p className="m-0">{work.products.text}</p>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-card-gap two:grid-cols-2">
          {work.products.items.map((product) => (
            <ProductCard key={product.title} {...product} />
          ))}
        </div>
      </Section>

      <CtaBand
        eyebrow={work.ctaBand.eyebrow}
        heading={work.ctaBand.heading}
        text=""
        location="work_band"
      />
    </>
  );
}

import type { Metadata } from "next";
import { Accordion } from "@/components/blocks/Accordion";
import { CheckList } from "@/components/blocks/CheckList";
import { PageIntro } from "@/components/blocks/PageIntro";
import { Section } from "@/components/blocks/Section";
import { CtaBand } from "@/components/layout/CtaBand";
import { Staircase } from "@/components/staircase/Staircase";
import { howIWork, meta } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { h2Class, srOnly } from "@/lib/ui";

export const metadata: Metadata = pageMetadata(meta.howIWork);

export default function HowIWorkPage() {
  const { steps, costs, handover, questions } = howIWork;

  return (
    <>
      <PageIntro heading={howIWork.heading} intro={howIWork.intro} />

      {/* The four steps beside the scroll-driven staircase */}
      <section
        aria-labelledby="h-steps"
        className="border-t border-line bg-white px-gutter pb-section pt-[clamp(40px,6vw,88px)]"
      >
        <div className="mx-auto max-w-content">
          <h2 id="h-steps" className={srOnly}>
            {howIWork.stepsHeading}
          </h2>
          <Staircase steps={steps} variant="full" getLabel={howIWork.whatYouGet} />
        </div>
      </section>

      <Section
        tone="surface"
        innerClassName="grid grid-cols-1 gap-[clamp(40px,5vw,64px)] two:grid-cols-2"
      >
        <div className="flex flex-col gap-5">
          <h2 className={h2Class}>{costs.heading}</h2>
          <CheckList items={costs.items} />
        </div>
        <div className="flex flex-col gap-4">
          <h2 className={h2Class}>{handover.heading}</h2>
          <p className="m-0">{handover.text}</p>
        </div>
      </Section>

      <Section labelledBy="h-it">
        <h2 id="h-it" className={h2Class}>
          {questions.heading}
        </h2>
        <Accordion items={questions.items} idPrefix="it" />
      </Section>

      <CtaBand />
    </>
  );
}

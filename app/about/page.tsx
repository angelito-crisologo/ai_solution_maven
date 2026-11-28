import type { Metadata } from "next";
import { AboutBlock } from "@/components/blocks/AboutBlock";
import { Section } from "@/components/blocks/Section";
import { CredentialList } from "@/components/cards/CredentialTile";
import { CtaBand } from "@/components/layout/CtaBand";
import { RichText } from "@/components/RichText";
import { credentials, credentialsCopy } from "@/content/credentials";
import { about, meta } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { h2Class } from "@/lib/ui";

export const metadata: Metadata = pageMetadata(meta.about);

export default function AboutPage() {
  return (
    <>
      <AboutBlock />

      {/* Facts strip */}
      <section aria-label={about.facts.label} className="border-t border-line px-gutter py-6">
        <ul className="m-0 mx-auto grid max-w-content list-none grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-x-8 gap-y-4 p-0">
          {about.facts.items.map((fact, i) => (
            <li key={i} className="flex flex-col gap-0.5 border-l-2 border-teal-500 pl-3.5">
              <strong className="text-[18px] font-semibold leading-[1.3] text-navy-900">
                <RichText value={fact.title} />
              </strong>
              <span className="text-caption leading-[1.4] text-ink-500">{fact.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <Section labelledBy="h-lines" tone="surface">
        <h2 id="h-lines" className={h2Class}>
          {about.lines.heading}
        </h2>
        <ol className="m-0 grid list-none grid-cols-1 gap-card-gap p-0 three:grid-cols-3">
          {about.lines.items.map((line, i) => (
            <li
              key={line}
              className="flex flex-col gap-3.5 rounded-card border border-line bg-white p-6"
            >
              <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-control bg-navy-900 text-[22px] font-bold text-white"
              >
                {i + 1}
              </span>
              <span className="text-[20px] font-medium leading-[1.4] text-navy-900">{line}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="h-cred">
        <h2 id="h-cred" className={h2Class}>
          {credentialsCopy.heading}
        </h2>
        <CredentialList items={credentials} />
      </Section>

      <Section labelledBy="h-exp" tone="surface">
        <h2 id="h-exp" className={h2Class}>
          {about.experience.heading}
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-12 gap-y-3.5 p-0 two:grid-cols-2">
          {about.experience.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-navy-900">
              <span
                aria-hidden="true"
                className="mt-[11px] h-2 w-2 flex-none rounded-[2px] bg-navy-900"
              />
              <span>
                <RichText value={item} />
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}

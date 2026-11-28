import Image from "next/image";
import { credentialsCopy, type Credential } from "@/content/credentials";
import { demoCopy } from "@/content/demos";

/** Credential tile: the badge as supplied in an 88 px white square. */
export function CredentialTile({ credential }: { credential: Credential }) {
  const { name, issuer, linkLabel, href, badge } = credential;
  return (
    <li className="flex items-center gap-4 rounded-card border border-line bg-white p-4">
      <div className="flex h-[88px] w-[88px] flex-none items-center justify-center bg-white">
        <Image
          src={badge.src}
          alt={badge.alt}
          width={88}
          height={88}
          sizes="88px"
          className="h-auto max-h-full w-auto max-w-full"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-0.5">
        <strong className="text-body-sm leading-[1.3] text-navy-900">{name}</strong>
        <span className="text-caption text-ink-500">{issuer}</span>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex min-h-[44px] items-center self-start pr-1 text-small font-semibold text-teal-700 underline hover:text-navy-900"
        >
          {linkLabel}
          <span className="sr-only">
            {" "}
            ({credential.short}) {demoCopy.newTab}
          </span>
        </a>
      </div>
    </li>
  );
}

/** One, then three across from 1080 px. */
export function CredentialList({ items }: { items: readonly Credential[] }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 cred:grid-cols-3">
      {items.map((credential) => (
        <CredentialTile key={credential.name} credential={credential} />
      ))}
    </ul>
  );
}

/** The compact strip under the Home hero. Each badge links to the issuer. */
export function CredentialStrip({ items }: { items: readonly Credential[] }) {
  return (
    <section aria-labelledby="h-cred" className="border-t border-line px-gutter py-5">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-0.5">
          <h2 id="h-cred" className="m-0 text-[18px] font-semibold leading-[1.3] text-navy-900">
            {credentialsCopy.heading}
          </h2>
          <p className="m-0 text-small">{credentialsCopy.text}</p>
        </div>
        <ul className="m-0 flex list-none flex-wrap items-center gap-x-3 gap-y-2 p-0">
          {items.map((c) => (
            <li key={c.short}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={credentialsCopy.stripLabel(c)}
                className="flex min-h-[56px] items-center gap-2 rounded-control border border-line bg-white py-1 pl-1.5 pr-3 text-[16px] font-semibold text-navy-900 no-underline hover:border-teal-700 hover:text-teal-700 active:translate-y-px active:bg-surface"
              >
                <Image
                  src={c.badge.src}
                  alt=""
                  width={44}
                  height={44}
                  sizes="44px"
                  className="h-11 w-11 object-contain"
                />
                {c.short}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

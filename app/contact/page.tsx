import type { Metadata } from "next";
import { BookingLink } from "@/components/BookingLink";
import { PageIntro } from "@/components/blocks/PageIntro";
import { BookingEmbed } from "@/components/contact/BookingEmbed";
import { ContactForm } from "@/components/contact/ContactForm";
import { Calendar, Mail } from "@/components/Icons";
import { RichText } from "@/components/RichText";
import { contact, howIWork, meta } from "@/content/pages";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { btnPrimary, cx, srOnly } from "@/lib/ui";

export const metadata: Metadata = pageMetadata(meta.contact);

const sideHeading = "m-0 text-h3 text-navy-900";

/**
 * Contact. No call-to-action band: the booking card is the call to action.
 * From 720 px the booking card spans the top; details sit beside the form.
 */
export default function ContactPage() {
  const { details, booking } = contact;

  return (
    <>
      <PageIntro heading={contact.heading} intro={contact.intro} />

      <section className="bg-surface px-gutter pb-section pt-[clamp(40px,5vw,72px)]">
        <div className="mx-auto grid max-w-content grid-cols-1 items-start gap-stack [grid-template-areas:'book''form''side'] two:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] two:[grid-template-areas:'book_book''side_form']">
          <div
            id="book"
            className="flex min-w-0 scroll-mt-6 flex-col gap-4 rounded-card border border-line bg-white p-6 [grid-area:book]"
          >
            <h2 className={sideHeading}>{booking.heading}</h2>
            <BookingEmbed />
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <BookingLink location="contact" className={cx(btnPrimary, "flex-none")}>
                <Calendar />
                {site.ctaLabel}
              </BookingLink>
              <p className="m-0 text-small text-ink-500">{booking.note}</p>
            </div>
          </div>

          <div className="relative min-w-0 rounded-card border border-line bg-white p-6 [grid-area:form]">
            <h2 className={srOnly}>{contact.formHeading}</h2>
            <ContactForm />
          </div>

          <div className="flex min-w-0 flex-col gap-4 px-1 [grid-area:side]">
            <h2 className={sideHeading}>{details.heading}</h2>
            <dl className="m-0 flex flex-col gap-3.5 text-body-sm">
              <div className="flex flex-col gap-0.5">
                <dt className="text-label text-navy-900">{details.emailLabel}</dt>
                <dd className="m-0">
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-teal-700 [overflow-wrap:anywhere]"
                  >
                    <Mail />
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="text-label text-navy-900">{details.locationLabel}</dt>
                <dd className="m-0">{site.location}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="text-label text-navy-900">{details.abnLabel}</dt>
                <dd className="m-0">{site.abn}</dd>
              </div>
            </dl>

            <h2 className={cx(sideHeading, "mt-5 border-t border-line pt-6")}>
              {howIWork.questions.heading}
            </h2>
            <dl className="m-0 flex flex-col gap-3.5 text-body-sm">
              {howIWork.questions.items.map((item) => (
                <div key={item.q} className="flex flex-col gap-0.5">
                  <dt className="font-semibold text-navy-900">{item.q}</dt>
                  <dd className="m-0">
                    <RichText value={item.a} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

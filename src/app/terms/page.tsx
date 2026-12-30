import Link from "next/link";

export default function TermsConditionsPage() {
  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-outline-variant bg-surface/80 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
          <Link href="/" className="flex items-center gap-gutter-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" aria-hidden="true" />
            <span className="font-headline text-headline-sm text-on-surface">
              StayDrop · India · ₹
            </span>
          </Link>
          <Link
            href="/privacy"
            className="font-label text-label-md text-secondary hover:text-on-surface"
          >
            Privacy Policy
          </Link>
        </div>
      </header>

      <main className="flex-1 pt-24 pb-section px-gutter-md md:px-page-margin max-w-3xl mx-auto w-full">
        <article className="rounded-xl bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <header className="border-b border-outline-variant pb-gutter-md">
            <span className="font-label text-label-sm text-secondary block mb-gutter-xs">
              Last updated: 30 December 2026
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Terms &amp; Conditions
            </h1>
          </header>

          <section className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              1. IST Monitoring Cadence
            </h2>
            <p className="font-body text-body-md text-secondary max-w-prose">
              Active reservations are audited 4× daily at 00:00, 06:00, 12:00, and 18:00 IST. If an external hotel or OTA source fails to respond or returns incomplete tax data, StayDrop marks the check as delayed or failed and never displays a missing quote as ₹0.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              2. Provider Checkout Responsibility
            </h2>
            <p className="font-body text-body-md text-secondary max-w-prose">
              StayDrop provides analytical rate comparisons and price-drop alerts only. All bookings, cancellations, GST invoices, and payments occur exclusively on the external hotel or OTA website. Potential savings are not realised until you verify cancellation terms and complete a new reservation directly with the provider.
            </p>
          </section>
        </article>
      </main>
    </>
  );
}

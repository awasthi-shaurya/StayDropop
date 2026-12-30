import Link from "next/link";

export default function PrivacyPolicyPage() {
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
            href="/terms"
            className="font-label text-label-md text-secondary hover:text-on-surface"
          >
            Terms &amp; Conditions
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
              Privacy Policy
            </h1>
          </header>

          <section className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              1. Guest Search Sessions
            </h2>
            <p className="font-body text-body-md text-secondary max-w-prose">
              Guests can search and compare Indian hotel rates without signing in. Temporary search parameters are held only for the active session and expire automatically after 45 minutes.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              2. Zero Payment or Provider Password Collection
            </h2>
            <p className="font-body text-body-md text-secondary max-w-prose">
              StayDrop never books rooms, processes payments, or requests credit card numbers, UPI PINs, or login passwords for external hotel or OTA accounts. Confirmation PDFs are parsed strictly for property, date, room, meal, and ₹ total metadata.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              3. Under-18 Safeguards &amp; Guardian Consent
            </h2>
            <p className="font-body text-body-md text-secondary max-w-prose">
              In alignment with Indian digital personal data safeguards, individuals under 18 years of age require verifiable parent or legal guardian consent before creating a StayDrop monitoring account or enabling WhatsApp alerts.
            </p>
          </section>
        </article>
      </main>
    </>
  );
}

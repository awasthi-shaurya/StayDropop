"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { LiquidButton } from "@/components/ui/liquid-button";

export default function SignInPage() {
  const router = useRouter();
  const [under18, setUnder18] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-gutter-md md:p-page-margin">
      <header className="max-w-md w-full mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-gutter-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-primary" aria-hidden="true" />
          <span className="font-headline text-headline-sm text-on-surface">
            StayDrop · India · ₹
          </span>
        </Link>
        <Link href="/" className="font-label text-label-md text-secondary hover:text-on-surface">
          Continue as guest
        </Link>
      </header>

      <main className="max-w-md w-full mx-auto my-gutter-xl">
        <section className="rounded-xl bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Sign in to track stays
            </h1>
            <p className="font-body text-body-md text-secondary">
              Save Indian hotel searches and receive 4× daily IST price-drop alerts.
            </p>
          </div>

          <LiquidButton
            variant="default"
            size="default"
            onClick={() => router.push("/dashboard")}
            className="w-full font-label text-label-lg"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              account_circle
            </span>
            <span>Continue with Google</span>
          </LiquidButton>

          <div className="flex items-center gap-gutter-md">
            <div className="flex-1 h-px bg-outline-variant" />
            <span className="font-label text-label-sm text-outline">or email</span>
            <div className="flex-1 h-px bg-outline-variant" />
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Email address</span>
              <input
                type="email"
                required
                placeholder="ananya.sharma@domain.in"
                className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Password</span>
              <input
                type="password"
                required
                placeholder="Enter your StayDrop password"
                className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>

            <div className="flex items-center justify-between">
              <Link
                href="/recover"
                className="font-label text-label-sm text-secondary hover:text-primary underline underline-offset-4"
              >
                Forgot password or recover access?
              </Link>
            </div>

            {/* Under-18 Safeguard & Guardian Consent Step */}
            <div className="rounded-md bg-surface-container/80 border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
              <label className="flex items-start gap-gutter-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={under18}
                  onChange={(e) => setUnder18(e.target.checked)}
                  className="mt-0.5 rounded bg-surface border-outline-variant text-primary focus:ring-primary"
                />
                <span className="font-body text-body-sm text-secondary">
                  I am under 18 years of age (requires verifiable guardian consent under India DPDP safeguards)
                </span>
              </label>

              {under18 && (
                <div className="flex flex-col gap-gutter-sm pt-gutter-xs border-t border-outline-variant">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-secondary">
                      Parent or legal guardian email
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="guardian@domain.in"
                      className="w-full rounded-md bg-surface border border-outline-variant px-gutter-sm py-gutter-xs text-body-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    />
                  </label>
                  <label className="flex items-start gap-gutter-sm cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      className="mt-0.5 rounded bg-surface border-outline-variant text-primary focus:ring-primary"
                    />
                    <span className="font-body text-body-sm text-outline">
                      Guardian confirms consent for account creation and IST rate alerts.
                    </span>
                  </label>
                </div>
              )}
            </div>

            <LiquidButton
              type="submit"
              variant="default"
              size="default"
              className="w-full font-label text-label-lg"
            >
              Sign in to StayDrop
            </LiquidButton>
          </form>

          <p className="font-body text-body-sm text-outline text-center">
            StayDrop never asks for your MakeMyTrip, Agoda, Booking.com, or card credentials.
          </p>
        </section>
      </main>

      <footer className="max-w-md w-full mx-auto text-center font-body text-body-sm text-outline">
        <Link href="/privacy" className="hover:text-secondary">
          Privacy Policy
        </Link>{" "}
        ·{" "}
        <Link href="/terms" className="hover:text-secondary">
          Terms &amp; Conditions
        </Link>
      </footer>
    </div>
  );
}

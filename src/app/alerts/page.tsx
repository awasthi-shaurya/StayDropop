"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { LiquidButton } from "@/components/ui/liquid-button";

export default function AlertsPage() {
  const router = useRouter();
  const [feeMode, setFeeMode] = useState<"known" | "unknown">("known");

  return (
    <>
      <AppHeader />

      <main className="flex-1 pt-24 pb-section px-gutter-md md:px-page-margin max-w-4xl mx-auto w-full flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Alerts &amp; notifications
          </h1>
          <p className="font-body text-body-md text-secondary">
            Verified price-drop findings from scheduled IST audits.
          </p>
        </div>

        {/* Verified Price-Drop Alert Card */}
        <article className="rounded-xl bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <span className="rounded-full bg-verified-container text-on-verified-container px-gutter-sm py-0.5 font-label text-label-sm">
                  Verified price drop
                </span>
                <span className="font-mono text-mono-sm text-outline">
                  SD-IN-88412 · 12:00 IST
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-on-surface">
                Taj Lake Palace, Udaipur
              </h2>
              <p className="font-body text-body-sm text-secondary">
                Potential saving, not yet realised — rebooking is completed directly on the provider’s site.
              </p>
            </div>
            <LiquidButton
              variant="default"
              size="sm"
              onClick={() => router.push("/hotels/taj-lake-palace-udaipur")}
              className="font-label text-label-md shrink-0 w-fit"
            >
              View on Source
            </LiquidButton>
          </header>

          {/* Original vs New Full-Stay Total */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md tabular-nums">
            <div className="rounded-md bg-surface-container/60 border border-outline-variant p-gutter-md">
              <span className="font-label text-label-sm text-outline block">
                Original booked total
              </span>
              <span className="font-title text-title-lg text-on-surface">₹1,28,000</span>
              <span className="font-body text-body-sm text-outline block">MakeMyTrip</span>
            </div>
            <div className="rounded-md bg-surface-container/60 border border-outline-variant p-gutter-md">
              <span className="font-label text-label-sm text-outline block">
                New verified total
              </span>
              <span className="font-title text-title-lg text-on-surface">₹1,18,400</span>
              <span className="font-body text-body-sm text-secondary block">
                Hotel Direct (IHCL)
              </span>
            </div>
            <div className="rounded-md bg-verified-container text-on-verified-container p-gutter-md">
              <span className="font-label text-label-sm block">Gross saving</span>
              <span className="font-title text-title-lg block">₹9,600</span>
              <span className="font-body text-body-sm block">7.5% lower incl. GST</span>
            </div>
          </div>

          {/* Interactive Cancellation Fee Toggle */}
          <div className="rounded-lg bg-surface-container/80 border border-outline-variant p-gutter-md flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-on-surface">
                Cancellation fee assumption
              </span>
              <div className="flex items-center gap-gutter-xs" role="group" aria-label="Cancellation fee mode">
                <button
                  type="button"
                  onClick={() => setFeeMode("known")}
                  className={
                    feeMode === "known"
                      ? "rounded-full bg-primary text-on-primary px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer"
                      : "rounded-full bg-surface text-secondary border border-outline-variant px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer"
                  }
                >
                  Known fee (₹2,000)
                </button>
                <button
                  type="button"
                  onClick={() => setFeeMode("unknown")}
                  className={
                    feeMode === "unknown"
                      ? "rounded-full bg-primary text-on-primary px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer"
                      : "rounded-full bg-surface text-secondary border border-outline-variant px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer"
                  }
                >
                  Unknown fee
                </button>
              </div>
            </div>

            {feeMode === "known" ? (
              <div className="flex items-baseline justify-between border-t border-outline-variant pt-gutter-sm tabular-nums">
                <span className="font-body text-body-md text-secondary">
                  Estimated net saving (₹9,600 − ₹2,000 fee)
                </span>
                <span className="font-title text-title-lg text-verified">₹7,600</span>
              </div>
            ) : (
              <div className="flex items-baseline justify-between border-t border-outline-variant pt-gutter-sm">
                <span className="font-body text-body-md text-secondary">Estimated net saving</span>
                <span className="font-body text-body-md text-secondary">
                  Verify your MakeMyTrip cancellation penalty before rebooking.
                </span>
              </div>
            )}
          </div>

          {/* Term Differences */}
          <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-xs">
            <h3 className="font-label text-label-md text-secondary">Term comparison</h3>
            <p className="font-body text-body-sm text-outline">
              Room category (Luxury Lake View Room) and meal plan (Breakfast included) match identically. New quote offers free cancellation until 11 Jan 2027.
            </p>
          </div>
        </article>
      </main>

      <AppFooter />
    </>
  );
}

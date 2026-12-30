"use client";

import { useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { LiquidButton } from "@/components/ui/liquid-button";

export default function SettingsPage() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [inAppAlerts, setInAppAlerts] = useState(true);
  const [whatsappEnabled, setWhatsappEnabled] = useState(false);
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  return (
    <>
      <AppHeader />

      <main className="flex-1 pt-24 pb-section px-gutter-md md:px-page-margin max-w-3xl mx-auto w-full flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Profile &amp; settings
          </h1>
          <p className="font-body text-body-md text-secondary">
            Manage your StayDrop alert channels and account preferences.
          </p>
        </div>

        {/* Identity Block */}
        <section className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">Ananya Sharma</h2>
            <p className="font-body text-body-sm text-secondary">
              ananya.sharma@domain.in · India (IST · ₹)
            </p>
          </div>
          <span className="rounded-full bg-surface-container border border-outline-variant px-gutter-md py-gutter-xs font-label text-label-sm text-secondary">
            Verified account
          </span>
        </section>

        {/* Notification Channels */}
        <section className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">Alert channels</h2>

          <label className="flex items-center justify-between gap-gutter-md py-gutter-sm border-b border-outline-variant cursor-pointer">
            <div>
              <span className="font-title text-title-md text-on-surface block">Email alerts</span>
              <span className="font-body text-body-sm text-outline">
                Receive verified price-drop summaries after IST checks.
              </span>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="rounded bg-surface-container border-outline-variant text-primary focus:ring-primary h-5 w-5"
            />
          </label>

          <label className="flex items-center justify-between gap-gutter-md py-gutter-sm border-b border-outline-variant cursor-pointer">
            <div>
              <span className="font-title text-title-md text-on-surface block">In-app alerts</span>
              <span className="font-body text-body-sm text-outline">
                Show verified drops and delayed-check notices on your Dashboard.
              </span>
            </div>
            <input
              type="checkbox"
              checked={inAppAlerts}
              onChange={(e) => setInAppAlerts(e.target.checked)}
              className="rounded bg-surface-container border-outline-variant text-primary focus:ring-primary h-5 w-5"
            />
          </label>

          {/* Opt-in WhatsApp Toggle (Off by default) */}
          <div className="flex flex-col gap-gutter-md pt-gutter-xs">
            <label className="flex items-center justify-between gap-gutter-md cursor-pointer">
              <div>
                <span className="font-title text-title-md text-on-surface block">
                  WhatsApp alerts (Opt-in)
                </span>
                <span className="font-body text-body-sm text-outline">
                  Receive concise price-drop alerts on an Indian +91 mobile number. Off by default.
                </span>
              </div>
              <input
                type="checkbox"
                checked={whatsappEnabled}
                onChange={(e) => setWhatsappEnabled(e.target.checked)}
                className="rounded bg-surface-container border-outline-variant text-primary focus:ring-primary h-5 w-5"
              />
            </label>

            {whatsappEnabled && (
              <div className="rounded-md bg-surface-container/80 border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-secondary">
                    Indian mobile number (+91)
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={whatsappPhone}
                    onChange={(e) => setWhatsappPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full max-w-xs rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </label>
              </div>
            )}
          </div>
        </section>

        {/* Isolated Delete Account Section */}
        <section className="rounded-lg bg-surface/45 backdrop-blur-md border border-danger/40 p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md mt-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-danger">Delete account</h2>
            <p className="font-body text-body-sm text-outline">
              {deleteConfirm
                ? "Are you sure? All tracked bookings and IST history will be permanently erased."
                : "Permanently remove your tracked bookings, price history, and alert preferences."}
            </p>
          </div>
          <LiquidButton
            variant="destructive"
            size="sm"
            onClick={() => setDeleteConfirm((prev) => !prev)}
            className="font-label text-label-md shrink-0 w-fit"
          >
            {deleteConfirm ? "Cancel deletion" : "Delete account"}
          </LiquidButton>
        </section>
      </main>

      <AppFooter />
    </>
  );
}

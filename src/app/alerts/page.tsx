"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { LiquidButton } from "@/components/ui/liquid-button";
import { formatInr } from "@/data/staydrop";
import { isSupabaseConfigured } from "@/lib/supabase/config";

interface AlertItem {
  id: string;
  booking_code: string;
  hotel_name: string;
  hotel_slug: string;
  original_source: string;
  new_source: string;
  original_inr: number;
  new_inr: number;
  gross_saving_inr: number;
  cancellation_fee_inr: number | null;
  checked_ist: string;
  term_note: string;
  is_read: boolean;
}

const DEMO_ALERT: AlertItem = {
  id: "demo-alert-1",
  booking_code: "SD-IN-88412",
  hotel_name: "Taj Lake Palace, Udaipur",
  hotel_slug: "taj-lake-palace-udaipur",
  original_source: "MakeMyTrip",
  new_source: "Hotel Direct (IHCL)",
  original_inr: 128000,
  new_inr: 118400,
  gross_saving_inr: 9600,
  cancellation_fee_inr: null,
  checked_ist: "12:00 IST",
  term_note:
    "Room category (Luxury Lake View Room) and meal plan (Breakfast included) match identically. New quote offers free cancellation until 11 Jan 2027.",
  is_read: false,
};

export default function AlertsPage() {
  const router = useRouter();
  const [alerts, setAlerts] = useState<AlertItem[]>([DEMO_ALERT]);
  const [feeMode, setFeeMode] = useState<"known" | "unknown">("unknown");

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    fetch("/api/v1/alerts")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.alerts)) {
          setAlerts(data.alerts);
        }
      })
      .catch(() => null);
  }, []);

  const markRead = async (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, is_read: true } : a)));
    if (isSupabaseConfigured()) {
      await fetch("/api/v1/alerts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isRead: true }),
      }).catch(() => null);
    }
  };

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

        {alerts.length === 0 ? (
          <section className="rounded-xl bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-xl text-center">
            <h2 className="font-headline text-headline-md text-on-surface">
              No verified price drops yet
            </h2>
            <p className="font-body text-body-md text-secondary mt-2">
              Active bookings are checked 4× daily at 00:00, 06:00, 12:00, and 18:00 IST.
            </p>
          </section>
        ) : (
          alerts.map((alert) => {
            const effectiveFee =
              alert.cancellation_fee_inr !== null
                ? alert.cancellation_fee_inr
                : feeMode === "known"
                ? 2000
                : null;
            const netSaving =
              effectiveFee !== null ? alert.gross_saving_inr - effectiveFee : null;
            const pct = ((alert.gross_saving_inr / alert.original_inr) * 100).toFixed(1);

            return (
              <article
                key={alert.id}
                className="rounded-xl bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
              >
                <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="rounded-full bg-verified-container text-on-verified-container px-gutter-sm py-0.5 font-label text-label-sm">
                        Verified price drop
                      </span>
                      <span className="font-mono text-mono-sm text-outline">
                        {alert.booking_code} · {alert.checked_ist}
                      </span>
                      {alert.is_read && (
                        <span className="font-label text-label-sm text-outline">Read</span>
                      )}
                    </div>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {alert.hotel_name}
                    </h2>
                    <p className="font-body text-body-sm text-secondary">
                      Potential saving, not yet realised — rebooking is completed directly on the provider’s site.
                    </p>
                  </div>
                  <div className="flex items-center gap-gutter-sm shrink-0">
                    {!alert.is_read && (
                      <button
                        type="button"
                        onClick={() => markRead(alert.id)}
                        className="rounded-full border border-outline-variant px-gutter-md py-gutter-xs font-label text-label-sm text-secondary hover:text-on-surface cursor-pointer"
                      >
                        Mark read
                      </button>
                    )}
                    <LiquidButton
                      variant="default"
                      size="sm"
                      onClick={() => router.push(`/hotels/${alert.hotel_slug}`)}
                      className="font-label text-label-md shrink-0 w-fit"
                    >
                      View on Source
                    </LiquidButton>
                  </div>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md tabular-nums">
                  <div className="rounded-md bg-surface-container/60 border border-outline-variant p-gutter-md">
                    <span className="font-label text-label-sm text-outline block">
                      Original booked total
                    </span>
                    <span className="font-title text-title-lg text-on-surface">
                      {formatInr(alert.original_inr)}
                    </span>
                    <span className="font-body text-body-sm text-outline block">
                      {alert.original_source}
                    </span>
                  </div>
                  <div className="rounded-md bg-surface-container/60 border border-outline-variant p-gutter-md">
                    <span className="font-label text-label-sm text-outline block">
                      New verified total
                    </span>
                    <span className="font-title text-title-lg text-on-surface">
                      {formatInr(alert.new_inr)}
                    </span>
                    <span className="font-body text-body-sm text-secondary block">
                      {alert.new_source}
                    </span>
                  </div>
                  <div className="rounded-md bg-verified-container text-on-verified-container p-gutter-md">
                    <span className="font-label text-label-sm block">Gross saving</span>
                    <span className="font-title text-title-lg block">
                      {formatInr(alert.gross_saving_inr)}
                    </span>
                    <span className="font-body text-body-sm block">
                      {pct}% lower incl. GST
                    </span>
                  </div>
                </div>

                <div className="rounded-lg bg-surface-container/80 border border-outline-variant p-gutter-md flex flex-col gap-gutter-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                    <span className="font-title text-title-md text-on-surface">
                      Cancellation fee:{" "}
                      <strong className="text-on-surface">
                        {effectiveFee === null ? "Unknown" : formatInr(effectiveFee)}
                      </strong>
                    </span>
                    {alert.cancellation_fee_inr === null && (
                      <div className="flex items-center gap-gutter-xs" role="group" aria-label="Cancellation fee mode">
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
                        <button
                          type="button"
                          onClick={() => setFeeMode("known")}
                          className={
                            feeMode === "known"
                              ? "rounded-full bg-primary text-on-primary px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer"
                              : "rounded-full bg-surface text-secondary border border-outline-variant px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer"
                          }
                        >
                          Simulate ₹2,000 fee
                        </button>
                      </div>
                    )}
                  </div>

                  {netSaving !== null ? (
                    <div className="flex items-baseline justify-between border-t border-outline-variant pt-gutter-sm tabular-nums">
                      <span className="font-body text-body-md text-secondary">
                        Estimated net saving ({formatInr(alert.gross_saving_inr)} −{" "}
                        {formatInr(effectiveFee!)})
                      </span>
                      <span className="font-title text-title-lg text-verified">
                        {formatInr(netSaving)}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-baseline justify-between border-t border-outline-variant pt-gutter-sm">
                      <span className="font-body text-body-md text-secondary">
                        Estimated net saving
                      </span>
                      <span className="font-body text-body-md text-secondary">
                        Unknown — verify your {alert.original_source} cancellation penalty before rebooking.
                      </span>
                    </div>
                  )}
                </div>

                <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-xs">
                  <h3 className="font-label text-label-md text-secondary">Term comparison</h3>
                  <p className="font-body text-body-sm text-outline">{alert.term_note}</p>
                </div>
              </article>
            );
          })
        )}
      </main>

      <AppFooter />
    </>
  );
}

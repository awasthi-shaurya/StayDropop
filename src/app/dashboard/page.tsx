"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { LiquidButton } from "@/components/ui/liquid-button";
import { TRACKED_BOOKINGS, TrackedBooking, formatInr } from "@/data/staydrop";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type TabStatus = TrackedBooking["status"];

export default function DashboardPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<TrackedBooking[]>(TRACKED_BOOKINGS);
  const [activeTab, setActiveTab] = useState<TabStatus>("Active");

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    fetch("/api/v1/bookings")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.bookings)) return;
        const mapped: TrackedBooking[] = data.bookings.map((row: Record<string, unknown>) => ({
          id: String(row.booking_code || row.id),
          hotelSlug: String(row.hotel_slug || ""),
          hotelName: String(row.hotel_name || ""),
          stayDates: String(row.stay_dates || ""),
          nights: Number(row.nights || 1),
          roomCategory: String(row.room_category || ""),
          mealPlan: String(row.meal_plan || ""),
          bookedSource: String(row.booked_source || ""),
          bookedInr: Number(row.booked_inr || 0),
          latestVerifiedInr: row.latest_verified_inr != null ? Number(row.latest_verified_inr) : null,
          status: (row.status as TrackedBooking["status"]) || "Active",
          lastCheckIst: String(row.last_check_ist || "Pending"),
          nextCheckIst: String(row.next_check_ist || "18:00 IST"),
          cancellationNote: String(row.cancellation_note || ""),
          dropInr: row.drop_inr != null ? Number(row.drop_inr) : undefined,
          savedInr: row.saved_inr != null ? Number(row.saved_inr) : undefined,
          isDelayed: Boolean(row.is_delayed),
          delayMessage: row.delay_message ? String(row.delay_message) : undefined,
          latestMatches: [],
          history: [],
        }));
        setBookings(mapped);
      })
      .catch(() => null);
  }, []);

  const grouped = useMemo(
    () => ({
      Active: bookings.filter((b) => b.status === "Active"),
      Paused: bookings.filter((b) => b.status === "Paused"),
      Completed: bookings.filter((b) => b.status === "Completed"),
    }),
    [bookings]
  );

  const items = grouped[activeTab];

  return (
    <>
      <AppHeader />

      <main className="flex-1 pt-24 pb-section px-gutter-md md:px-page-margin max-w-6xl mx-auto w-full flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Monitoring dashboard
            </h1>
            <p className="font-body text-body-md text-secondary tabular-nums">
              4× daily IST cadence: 00:00 · 06:00 · 12:00 · 18:00 IST
            </p>
          </div>

          <div className="flex items-center gap-gutter-xs" role="tablist" aria-label="Booking status tabs">
            {(["Active", "Paused", "Completed"] as TabStatus[]).map((status) => {
              const selected = activeTab === status;
              return (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(status)}
                  className={
                    selected
                      ? "rounded-full bg-primary text-on-primary px-gutter-md py-gutter-xs font-label text-label-md cursor-pointer"
                      : "rounded-full bg-surface-container text-secondary border border-outline-variant px-gutter-md py-gutter-xs font-label text-label-md hover:border-primary cursor-pointer"
                  }
                >
                  {status} ({grouped[status].length})
                </button>
              );
            })}
          </div>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {items.map((b) => (
            <article
              key={b.id}
              className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <header className="flex items-start justify-between gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-sm text-outline block mb-gutter-xs">
                    {b.id}
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    {b.hotelName}
                  </h2>
                  <p className="font-body text-body-sm text-secondary tabular-nums">
                    {b.stayDates} · Booked {formatInr(b.bookedInr)}
                  </p>
                </div>

                {b.dropInr && (
                  <span className="inline-flex items-center gap-gutter-xs rounded-full bg-verified-container text-on-verified-container px-gutter-sm py-gutter-xs font-label text-label-md tabular-nums shrink-0">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      trending_down
                    </span>
                    Gross saving {formatInr(b.dropInr)}
                  </span>
                )}
                {b.savedInr && (
                  <span className="rounded-full bg-verified-container text-on-verified-container px-gutter-sm py-gutter-xs font-label text-label-md tabular-nums shrink-0">
                    Verified saving {formatInr(b.savedInr)}
                  </span>
                )}
                {b.isDelayed && (
                  <span className="inline-flex items-center gap-gutter-xs rounded-full bg-warning-container text-on-warning-container px-gutter-sm py-gutter-xs font-label text-label-md shrink-0">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      warning
                    </span>
                    Delayed check
                  </span>
                )}
                {b.status === "Paused" && (
                  <span className="rounded-full bg-surface-container border border-outline-variant px-gutter-sm py-gutter-xs font-label text-label-sm text-outline shrink-0">
                    Paused
                  </span>
                )}
              </header>

              {b.isDelayed && b.delayMessage ? (
                <div className="rounded-md bg-warning-container text-on-warning-container p-gutter-md flex items-start gap-gutter-sm text-body-sm">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    schedule
                  </span>
                  <span>{b.delayMessage}</span>
                </div>
              ) : b.status === "Paused" ? (
                <p className="font-body text-body-sm text-outline">
                  IST checks are paused. Resume monitoring from Booking Details.
                </p>
              ) : b.status === "Active" ? (
                <div className="rounded-md bg-surface-container/60 border border-outline-variant p-gutter-md flex items-center justify-between text-body-sm">
                  <span className="text-secondary">
                    Next IST check:{" "}
                    <strong className="text-on-surface tabular-nums">{b.nextCheckIst}</strong>
                  </span>
                  <span className="text-outline tabular-nums">
                    Last checked {b.lastCheckIst}
                  </span>
                </div>
              ) : null}

              <footer className="flex items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-md">
                {b.dropInr ? (
                  <Link href="/alerts" className="font-label text-label-md text-primary hover:underline">
                    Review drop alert
                  </Link>
                ) : (
                  <span className="font-body text-body-sm text-outline tabular-nums">
                    Schedule: 00:00, 06:00, 12:00, 18:00 IST
                  </span>
                )}
                <LiquidButton
                  variant="default"
                  size="sm"
                  onClick={() => router.push(`/bookings/${b.id}`)}
                  className="font-label text-label-md"
                >
                  {b.status === "Completed" ? "View archive" : "Inspect history"}
                </LiquidButton>
              </footer>
            </article>
          ))}
        </section>
      </main>

      <AppFooter />
    </>
  );
}

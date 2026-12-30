"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { LiquidButton } from "@/components/ui/liquid-button";
import { TRACKED_BOOKINGS, TrackedBooking, formatInr } from "@/data/staydrop";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type StatusFilter = "all" | TrackedBooking["status"];

interface SupabaseBookingRow {
  id: string;
  booking_code: string;
  hotel_slug: string;
  hotel_name: string;
  stay_dates: string;
  nights: number;
  room_category: string;
  meal_plan: string;
  booked_source: string;
  booked_inr: number;
  latest_verified_inr: number | null;
  status: TrackedBooking["status"];
  last_check_ist: string;
  next_check_ist: string;
  cancellation_note: string | null;
  drop_inr: number | null;
  saved_inr: number | null;
  is_delayed: boolean;
  delay_message: string | null;
}

export default function MyBookingsPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<TrackedBooking[]>(TRACKED_BOOKINGS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    fetch("/api/v1/bookings")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.bookings)) return;
        const mapped: TrackedBooking[] = data.bookings.map((row: SupabaseBookingRow) => ({
          id: row.booking_code || row.id,
          hotelSlug: row.hotel_slug,
          hotelName: row.hotel_name,
          stayDates: row.stay_dates,
          nights: row.nights,
          roomCategory: row.room_category,
          mealPlan: row.meal_plan,
          bookedSource: row.booked_source,
          bookedInr: Number(row.booked_inr),
          latestVerifiedInr: row.latest_verified_inr !== null ? Number(row.latest_verified_inr) : null,
          status: row.status,
          lastCheckIst: row.last_check_ist,
          nextCheckIst: row.next_check_ist,
          cancellationNote: row.cancellation_note || "",
          dropInr: row.drop_inr ? Number(row.drop_inr) : undefined,
          savedInr: row.saved_inr ? Number(row.saved_inr) : undefined,
          isDelayed: row.is_delayed,
          delayMessage: row.delay_message || undefined,
          latestMatches: [],
          history: [],
        }));
        setBookings(mapped);
      })
      .catch(() => null);
  }, []);

  const counts = useMemo(
    () => ({
      all: bookings.length,
      Active: bookings.filter((b) => b.status === "Active").length,
      Paused: bookings.filter((b) => b.status === "Paused").length,
      Completed: bookings.filter((b) => b.status === "Completed").length,
    }),
    [bookings]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchStatus = statusFilter === "all" || b.status === statusFilter;
      const matchText =
        !q ||
        b.id.toLowerCase().includes(q) ||
        b.hotelName.toLowerCase().includes(q) ||
        b.bookedSource.toLowerCase().includes(q);
      return matchStatus && matchText;
    });
  }, [bookings, search, statusFilter]);

  return (
    <>
      <AppHeader />

      <main className="flex-1 pt-24 pb-section px-gutter-md md:px-page-margin max-w-6xl mx-auto w-full flex flex-col gap-gutter-lg">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              My bookings
            </h1>
            <p className="font-body text-body-md text-secondary">
              All Indian hotel reservations monitored on the 4× daily IST schedule.
            </p>
          </div>
          <LiquidButton
            variant="default"
            size="sm"
            onClick={() => router.push("/bookings/add")}
            className="font-label text-label-md w-fit"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
            Add booking
          </LiquidButton>
        </div>

        {/* Search & Status Filter Bar */}
        <section className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="relative flex-1 max-w-md flex items-center">
            <span
              className="material-symbols-outlined absolute left-3 text-secondary pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by hotel, city, or ID (e.g. SD-IN-88412)"
              className="w-full rounded-md bg-surface-container border border-outline-variant pl-10 pr-gutter-md py-gutter-xs text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>

          <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Filter by status">
            {(["all", "Active", "Paused", "Completed"] as StatusFilter[]).map((key) => {
              const active = statusFilter === key;
              const label = key === "all" ? `All (${counts.all})` : `${key} (${counts[key]})`;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStatusFilter(key)}
                  className={
                    active
                      ? "rounded-full bg-primary text-on-primary px-gutter-md py-gutter-xs font-label text-label-md cursor-pointer"
                      : "rounded-full bg-surface-container text-secondary border border-outline-variant px-gutter-md py-gutter-xs font-label text-label-md hover:border-primary cursor-pointer"
                  }
                >
                  {label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Tracked Reservations Table */}
        <div className="w-full overflow-x-auto rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container/60">
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary">
                  Booking ID
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary">
                  Hotel &amp; Stay
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary text-right">
                  Booked ₹
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary text-right">
                  Latest Verified ₹
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary">
                  Status
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary text-right">
                  Details
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-surface-container/40 transition-colors">
                  <td className="px-gutter-md py-gutter-md font-mono text-mono-md text-secondary">
                    {b.id}
                  </td>
                  <td className="px-gutter-md py-gutter-md">
                    <div className="font-headline text-headline-sm text-on-surface">
                      {b.hotelName}
                    </div>
                    <div className="font-body text-body-sm text-outline tabular-nums">
                      {b.stayDates} · {b.bookedSource} · {b.lastCheckIst}
                    </div>
                  </td>
                  <td className="px-gutter-md py-gutter-md font-title text-title-md text-on-surface text-right tabular-nums">
                    {formatInr(b.bookedInr)}
                  </td>
                  <td className="px-gutter-md py-gutter-md text-right tabular-nums">
                    {b.latestVerifiedInr === null ? (
                      <span className="font-body text-body-sm text-outline">
                        {b.status === "Paused" ? "Paused" : "Pending"}
                      </span>
                    ) : (
                      <>
                        <span className="font-title text-title-md text-on-surface block">
                          {formatInr(b.latestVerifiedInr)}
                        </span>
                        {b.dropInr && (
                          <span className="inline-block rounded-full bg-verified-container text-on-verified-container px-gutter-sm py-0.5 font-label text-label-sm">
                            Drop {formatInr(b.dropInr)}
                          </span>
                        )}
                        {b.savedInr && (
                          <span className="inline-block rounded-full bg-verified-container text-on-verified-container px-gutter-sm py-0.5 font-label text-label-sm">
                            Saved {formatInr(b.savedInr)}
                          </span>
                        )}
                        {b.isDelayed && (
                          <span className="inline-flex items-center gap-gutter-xs rounded-full bg-warning-container text-on-warning-container px-gutter-sm py-0.5 font-label text-label-sm">
                            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                              schedule
                            </span>{" "}
                            Delayed
                          </span>
                        )}
                      </>
                    )}
                  </td>
                  <td className="px-gutter-md py-gutter-md">
                    <span
                      className={
                        b.status === "Active"
                          ? "rounded-full bg-surface-container-high border border-outline-variant px-gutter-sm py-gutter-xs font-label text-label-sm text-secondary"
                          : "rounded-full bg-surface-container border border-outline-variant px-gutter-sm py-gutter-xs font-label text-label-sm text-outline"
                      }
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="px-gutter-md py-gutter-md text-right">
                    <LiquidButton
                      variant="default"
                      size="sm"
                      onClick={() => router.push(`/bookings/${b.id}`)}
                      className="font-label text-label-sm"
                    >
                      Inspect
                    </LiquidButton>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-gutter-md py-gutter-xl text-center text-body-md text-outline">
                    No reservations match your current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      <AppFooter />
    </>
  );
}

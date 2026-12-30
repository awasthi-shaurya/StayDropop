"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LiquidButton } from "@/components/ui/liquid-button";
import { TrackedBooking, formatInr } from "@/data/staydrop";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function BookingDetailsClient({ booking }: { booking: TrackedBooking }) {
  const router = useRouter();
  const [status, setStatus] = useState<TrackedBooking["status"]>(booking.status);
  const [deleted, setDeleted] = useState(false);

  const handleStatusChange = async (nextStatus: TrackedBooking["status"]) => {
    setStatus(nextStatus);
    if (isSupabaseConfigured()) {
      await fetch(`/api/v1/bookings/${booking.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      }).catch(() => null);
    }
  };

  const handleDelete = async () => {
    if (isSupabaseConfigured()) {
      await fetch(`/api/v1/bookings/${booking.id}`, {
        method: "DELETE",
      }).catch(() => null);
    }
    setDeleted(true);
  };

  return (
    <main className="flex-1 pt-24 pb-section px-gutter-md md:px-page-margin max-w-6xl mx-auto w-full flex flex-col gap-gutter-lg">
      <Link
        href="/bookings"
        className="inline-flex items-center gap-gutter-xs font-label text-label-md text-secondary hover:text-on-surface w-fit"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          arrow_back
        </span>
        Back to My bookings
      </Link>

      {deleted ? (
        <section className="rounded-xl bg-surface/45 backdrop-blur-md border border-danger/40 p-gutter-xl flex flex-col items-start gap-gutter-md">
          <h1 className="font-headline text-headline-md text-on-surface">
            Monitoring removed for {booking.id}
          </h1>
          <p className="font-body text-body-md text-secondary">
            {booking.hotelName} has been removed from your 4× daily IST monitoring schedule.
          </p>
          <LiquidButton
            variant="default"
            size="default"
            onClick={() => router.push("/bookings")}
            className="font-label text-label-md"
          >
            Return to My bookings
          </LiquidButton>
        </section>
      ) : (
        <>
          <section className="rounded-xl bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-mono text-mono-md text-secondary">{booking.id}</span>
                {booking.dropInr && (
                  <span className="rounded-full bg-verified-container text-on-verified-container px-gutter-sm py-0.5 font-label text-label-sm tabular-nums">
                    Verified drop {formatInr(booking.dropInr)}
                  </span>
                )}
                <span className="rounded-full bg-surface-container border border-outline-variant px-gutter-sm py-0.5 font-label text-label-sm text-secondary">
                  {status}
                </span>
              </div>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                {booking.hotelName}
              </h1>
              <p className="font-body text-body-md text-secondary tabular-nums">
                {booking.stayDates} · {booking.roomCategory} · {booking.mealPlan} · Booked at{" "}
                {formatInr(booking.bookedInr)} ({booking.bookedSource})
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <LiquidButton
                variant="default"
                size="sm"
                onClick={() =>
                  handleStatusChange(status === "Paused" ? "Active" : "Paused")
                }
                className="font-label text-label-md"
              >
                {status === "Paused" ? "Resume" : "Pause"}
              </LiquidButton>
              <LiquidButton
                variant="default"
                size="sm"
                onClick={() => handleStatusChange("Completed")}
                className="font-label text-label-md"
              >
                Stop tracking
              </LiquidButton>
              <LiquidButton
                variant="destructive"
                size="sm"
                onClick={handleDelete}
                className="font-label text-label-md"
              >
                Delete
              </LiquidButton>
            </div>
          </section>

          {booking.latestMatches.length > 0 && (
            <section className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-on-surface">
                Latest source matches ({booking.lastCheckIst})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                {booking.latestMatches.map((m) => (
                  <article
                    key={m.source}
                    className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
                  >
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className="font-title text-title-md text-on-surface">{m.source}</span>
                      <span
                        className={
                          m.matchType === "Exact match"
                            ? "rounded-full bg-verified-container text-on-verified-container px-gutter-sm py-0.5 font-label text-label-sm"
                            : m.matchType === "Not comparable"
                            ? "rounded-full bg-warning-container text-on-warning-container px-gutter-sm py-0.5 font-label text-label-sm"
                            : "rounded-full bg-surface-container-high border border-outline-variant px-gutter-sm py-0.5 font-label text-label-sm text-secondary"
                        }
                      >
                        {m.matchType}
                      </span>
                    </div>
                    <p className="font-title text-title-lg text-on-surface tabular-nums">
                      {formatInr(m.totalInr)}
                    </p>
                    <p className="font-body text-body-sm text-secondary">{m.note}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          <section className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              IST price-check history
            </h2>
            <div className="w-full overflow-x-auto rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container/60">
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary">
                      Timestamp (IST)
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary">
                      Lowest Exact Match
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary text-right">
                      Full-stay ₹
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary text-right">
                      Variance vs. Booked
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant tabular-nums">
                  {booking.history.map((row) => (
                    <tr key={row.timestampIst}>
                      <td className="px-gutter-md py-gutter-md font-body text-body-md text-on-surface">
                        {row.timestampIst}
                      </td>
                      <td className="px-gutter-md py-gutter-md font-body text-body-md text-secondary">
                        {row.lowestExactSource}
                      </td>
                      <td className="px-gutter-md py-gutter-md font-title text-title-md text-on-surface text-right">
                        {formatInr(row.fullStayInr)}
                      </td>
                      <td className="px-gutter-md py-gutter-md text-right">
                        {row.isDrop ? (
                          <span className="rounded-full bg-verified-container text-on-verified-container px-gutter-sm py-0.5 font-label text-label-sm">
                            {row.varianceLabel}
                          </span>
                        ) : (
                          <span className="font-body text-body-sm text-outline">
                            {row.varianceLabel}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </main>
  );
}

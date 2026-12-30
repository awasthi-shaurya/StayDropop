"use client";

import Link from "next/link";
import { useState } from "react";
import { LiquidButton } from "@/components/ui/liquid-button";
import { HotelListing, formatInr } from "@/data/staydrop";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function HotelDetailsClient({ hotel }: { hotel: HotelListing }) {
  const [saved, setSaved] = useState(false);

  const toggleSave = async () => {
    const next = !saved;
    setSaved(next);
    if (isSupabaseConfigured()) {
      await fetch(
        next ? "/api/v1/saved" : `/api/v1/saved?hotelSlug=${encodeURIComponent(hotel.slug)}`,
        {
          method: next ? "POST" : "DELETE",
          headers: next ? { "Content-Type": "application/json" } : undefined,
          body: next ? JSON.stringify({ hotelSlug: hotel.slug }) : undefined,
        }
      ).catch(() => null);
    }
  };

  return (
    <main className="flex-1 pt-24 pb-section px-gutter-md md:px-page-margin max-w-6xl mx-auto w-full flex flex-col gap-gutter-lg">
      {/* Contextual Back Link & Property Header */}
      <div className="flex flex-col gap-gutter-md">
        <Link
          href="/search"
          className="inline-flex items-center gap-gutter-xs font-label text-label-md text-secondary hover:text-on-surface w-fit"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          Back to {hotel.city} results
        </Link>

        <section className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant overflow-hidden grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 h-56 md:h-auto">
            <img
              src={hotel.image}
              alt={hotel.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-md">
              <div>
                <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  {hotel.name}
                </h1>
                <p className="font-body text-body-md text-secondary">
                  {hotel.location} · {hotel.stayDates}
                </p>
              </div>
              <button
                type="button"
                aria-label={saved ? "Remove saved hotel" : "Save hotel"}
                aria-pressed={saved}
                onClick={toggleSave}
                className={
                  saved
                    ? "inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary border border-primary transition-colors duration-gold-fill cursor-pointer"
                    : "inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container border border-outline-variant text-secondary hover:bg-primary hover:text-on-primary transition-colors duration-gold-fill cursor-pointer"
                }
              >
                <span className="material-symbols-outlined">
                  {saved ? "bookmark" : "bookmark_border"}
                </span>
              </button>
            </div>
            <p className="font-body text-body-sm text-outline">
              Reference criteria: {hotel.roomCategory} · {hotel.mealPlan} · {hotel.cancellationPolicy} · {hotel.guestsLabel} · Audited {hotel.checkedIst}
            </p>
          </div>
        </section>
      </div>

      {/* Provider Checkout Disclaimer */}
      <div className="rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm flex items-center gap-gutter-sm">
        <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
          info
        </span>
        <p className="font-body text-body-sm text-secondary">
          StayDrop never books rooms or processes payments. Selecting &ldquo;View on Source&rdquo; opens the provider’s checkout page where final terms apply.
        </p>
      </div>

      {/* Group 1: Equivalent Rate */}
      <section className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-on-surface">Equivalent rate</h2>
          <span className="font-label text-label-sm text-secondary">
            Exact room, meal plan &amp; cancellation match
          </span>
        </div>
        <div className="w-full overflow-x-auto rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container/60">
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary">
                  Source
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary">
                  Terms
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary text-right">
                  Full-stay ₹ (incl. {hotel.gstSlab} GST)
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary">
                  Checked
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {hotel.equivalentQuotes.map((q) => (
                <tr key={q.source}>
                  <td className="px-gutter-md py-gutter-md font-title text-title-md text-on-surface">
                    {q.source}
                  </td>
                  <td className="px-gutter-md py-gutter-md font-body text-body-md text-secondary">
                    {q.terms}
                  </td>
                  <td
                    className={`px-gutter-md py-gutter-md font-title ${
                      q.isPrimary ? "text-title-lg" : "text-title-md"
                    } text-on-surface text-right tabular-nums`}
                  >
                    {formatInr(q.totalInr)}
                  </td>
                  <td className="px-gutter-md py-gutter-md font-body text-body-sm text-outline tabular-nums">
                    {q.checkedIst}
                  </td>
                  <td className="px-gutter-md py-gutter-md text-right">
                    <LiquidButton
                      variant="default"
                      size="sm"
                      onClick={() => window.open(q.href, "_blank", "noopener,noreferrer")}
                      className="font-label text-label-sm"
                    >
                      View on Source{" "}
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        open_in_new
                      </span>
                    </LiquidButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Group 2: Different Terms */}
      {hotel.differentTermQuotes.length > 0 && (
        <section className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">Different terms</h2>
            <span className="font-label text-label-sm text-outline">
              Non-refundable, room-only, or stale quote
            </span>
          </div>
          <div className="w-full overflow-x-auto rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container/60">
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary">
                    Source
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary">
                    Term difference
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary text-right">
                    Full-stay ₹ (incl. GST)
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary">
                    Status
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-secondary text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {hotel.differentTermQuotes.map((q) => (
                  <tr key={q.source}>
                    <td className="px-gutter-md py-gutter-md font-title text-title-md text-on-surface">
                      {q.source}
                    </td>
                    <td className="px-gutter-md py-gutter-md font-body text-body-md text-secondary">
                      {q.terms}
                    </td>
                    <td className="px-gutter-md py-gutter-md font-title text-title-md text-on-surface text-right tabular-nums">
                      {formatInr(q.totalInr)}
                    </td>
                    <td className="px-gutter-md py-gutter-md">
                      {q.isStale ? (
                        <span className="inline-flex items-center gap-gutter-xs rounded-full bg-warning-container text-on-warning-container px-gutter-sm py-gutter-xs font-label text-label-sm">
                          <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                            schedule
                          </span>{" "}
                          {q.staleLabel}
                        </span>
                      ) : (
                        <span className="font-body text-body-sm text-outline tabular-nums">
                          {q.checkedIst}
                        </span>
                      )}
                    </td>
                    <td className="px-gutter-md py-gutter-md text-right">
                      <LiquidButton
                        variant="default"
                        size="sm"
                        onClick={() => window.open(q.href, "_blank", "noopener,noreferrer")}
                        className="font-label text-label-sm"
                      >
                        View on Source{" "}
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          open_in_new
                        </span>
                      </LiquidButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Group 3: Insufficient Data */}
      {hotel.failedSource && (
        <section className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">Insufficient data</h2>
            <span className="font-label text-label-sm text-outline">
              Failed checks are never shown as ₹0
            </span>
          </div>
          <div className="rounded-lg bg-warning-container text-on-warning-container p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                error_outline
              </span>
              <div>
                <p className="font-title text-title-md">
                  {hotel.failedSource.source} — Check failed at {hotel.failedSource.checkedIst}
                </p>
                <p className="font-body text-body-sm">
                  {hotel.failedSource.reason} Next scheduled retry: {hotel.failedSource.nextRetryIst}.
                </p>
              </div>
            </div>
            <span className="font-mono text-mono-sm shrink-0">NO QUOTE</span>
          </div>
        </section>
      )}
    </main>
  );
}

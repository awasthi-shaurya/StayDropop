"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { LiquidButton } from "@/components/ui/liquid-button";
import { HOTELS, formatInr } from "@/data/staydrop";

type ViewState = "loaded" | "loading" | "empty" | "error" | "expired";
type SortOption = "lowest" | "coverage" | "recent";

const VIEW_STATES: { id: ViewState; label: string }[] = [
  { id: "loaded", label: "Loaded" },
  { id: "loading", label: "Loading" },
  { id: "empty", label: "Empty" },
  { id: "error", label: "Provider error" },
  { id: "expired", label: "Expired session" },
];

function SearchResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "Udaipur, Rajasthan";
  const rooms = searchParams.get("rooms") || "1";
  const adults = searchParams.get("adults") || "2";
  const children = searchParams.get("children") || "1";

  const [viewState, setViewState] = useState<ViewState>("loaded");
  const [sortBy, setSortBy] = useState<SortOption>("lowest");
  const [freeCancelOnly, setFreeCancelOnly] = useState(true);
  const [breakfastOnly, setBreakfastOnly] = useState(true);
  const [payAtPropOnly, setPayAtPropOnly] = useState(false);
  const [minThreeSources, setMinThreeSources] = useState(true);

  const filteredHotels = useMemo(() => {
    const list = HOTELS.filter((h) => {
      if (freeCancelOnly && !h.freeCancellation) return false;
      if (breakfastOnly && !h.breakfastIncluded) return false;
      if (payAtPropOnly && !h.payAtProperty) return false;
      if (minThreeSources && h.sourcesCompared < 3) return false;
      return true;
    });
    if (sortBy === "lowest") {
      return [...list].sort((a, b) => a.lowestFullStayInr - b.lowestFullStayInr);
    }
    if (sortBy === "coverage") {
      return [...list].sort((a, b) => b.sourcesCompared - a.sourcesCompared);
    }
    return list;
  }, [freeCancelOnly, breakfastOnly, payAtPropOnly, minThreeSources, sortBy]);

  const effectiveView: ViewState =
    viewState === "loaded" && filteredHotels.length === 0 ? "empty" : viewState;

  return (
    <main className="flex-1 pt-24 pb-section px-gutter-md md:px-page-margin max-w-7xl mx-auto w-full flex flex-col gap-gutter-lg">
      {/* Query Header + View-State Switcher */}
      <section className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            {q}
          </h1>
          <p className="font-body text-body-md text-secondary tabular-nums">
            14–17 Jan 2027 (3 nights) · {rooms} {rooms === "1" ? "Room" : "Rooms"} · {adults} Adults
            {Number(children) > 0 ? `, ${children} ${Number(children) === 1 ? "Child" : "Children"}` : ""} · Full-stay ₹ incl. GST
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="View state switcher">
          <span className="font-label text-label-sm text-outline mr-gutter-xs">State:</span>
          {VIEW_STATES.map((s) => {
            const active = viewState === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setViewState(s.id)}
                className={
                  active
                    ? "rounded-full bg-primary text-on-primary px-gutter-md py-gutter-xs font-label text-label-md cursor-pointer"
                    : "rounded-full bg-surface-container text-secondary border border-outline-variant px-gutter-md py-gutter-xs font-label text-label-md hover:border-primary cursor-pointer"
                }
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Partial-Results Status Banner */}
      <div
        role="status"
        className="rounded-md bg-warning-container text-on-warning-container px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md"
      >
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            warning
          </span>
          <span className="font-body text-body-md">
            Partial source coverage: 4 of 5 sources responded at 12:00 IST. One OTA timed out and is excluded rather than shown as ₹0.
          </span>
        </div>
        <span className="font-mono text-mono-sm shrink-0">12:00 IST</span>
      </div>

      {effectiveView === "loaded" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left Filter Sidebar */}
          <aside className="lg:col-span-3 rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
              <h2 className="font-headline text-headline-sm text-on-surface">Filters</h2>
              <span className="font-label text-label-sm text-outline">
                {filteredHotels.length} {filteredHotels.length === 1 ? "property" : "properties"}
              </span>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-sm py-gutter-xs text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option value="lowest">Lowest full-stay ₹ (incl. GST)</option>
                <option value="coverage">Highest source coverage</option>
                <option value="recent">Most recently checked (IST)</option>
              </select>
            </label>

            <fieldset className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md">
              <legend className="font-label text-label-md text-secondary mb-gutter-xs">
                Rate terms
              </legend>
              <label className="flex items-center gap-gutter-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={freeCancelOnly}
                  onChange={(e) => setFreeCancelOnly(e.target.checked)}
                  className="rounded bg-surface-container border-outline-variant text-primary focus:ring-primary"
                />
                <span className="font-body text-body-md text-on-surface">Free cancellation</span>
              </label>
              <label className="flex items-center gap-gutter-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={breakfastOnly}
                  onChange={(e) => setBreakfastOnly(e.target.checked)}
                  className="rounded bg-surface-container border-outline-variant text-primary focus:ring-primary"
                />
                <span className="font-body text-body-md text-on-surface">Breakfast included</span>
              </label>
              <label className="flex items-center gap-gutter-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={payAtPropOnly}
                  onChange={(e) => setPayAtPropOnly(e.target.checked)}
                  className="rounded bg-surface-container border-outline-variant text-primary focus:ring-primary"
                />
                <span className="font-body text-body-md text-on-surface">Pay at property</span>
              </label>
              <label className="flex items-center gap-gutter-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={minThreeSources}
                  onChange={(e) => setMinThreeSources(e.target.checked)}
                  className="rounded bg-surface-container border-outline-variant text-primary focus:ring-primary"
                />
                <span className="font-body text-body-md text-on-surface">3+ sources compared</span>
              </label>
            </fieldset>
          </aside>

          {/* Hotel Result Cards */}
          <section className="lg:col-span-9 flex flex-col gap-gutter-md" aria-label="Hotel comparison results">
            {filteredHotels.map((hotel, idx) => (
              <article
                key={hotel.slug}
                className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant overflow-hidden grid grid-cols-1 md:grid-cols-12"
              >
                <div className="md:col-span-4 h-48 md:h-auto">
                  <img
                    src={hotel.image}
                    alt={hotel.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-8 p-gutter-lg flex flex-col justify-between gap-gutter-md">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-sm">
                    <div>
                      <h3 className="font-headline text-headline-md text-on-surface">
                        {hotel.name}
                      </h3>
                      <p className="font-body text-body-sm text-secondary">
                        {hotel.location} · {hotel.roomCategory} · {hotel.mealPlan} · {hotel.cancellationPolicy}
                      </p>
                    </div>
                    <span className="rounded-full bg-surface-container-high border border-outline-variant px-gutter-sm py-gutter-xs font-label text-label-sm text-secondary shrink-0">
                      {hotel.sourcesCompared} sources compared
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md border-t border-outline-variant pt-gutter-md">
                    <div>
                      <span className="font-body text-body-sm text-outline block">
                        Lowest equivalent full-stay (incl. {hotel.gstSlab} GST)
                      </span>
                      <span className="font-title text-title-lg text-on-surface tabular-nums">
                        {formatInr(hotel.lowestFullStayInr)}
                      </span>
                      <span className="font-body text-body-sm text-outline block tabular-nums">
                        {hotel.lowestSource} · Checked {hotel.checkedIst}
                      </span>
                    </div>
                    <LiquidButton
                      variant="default"
                      size="sm"
                      onClick={() => router.push(`/hotels/${hotel.slug}`)}
                      className="font-label text-label-md"
                    >
                      Compare {hotel.sourcesCompared} sources
                    </LiquidButton>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>
      )}

      {effectiveView === "loading" && (
        <section className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
          <span className="material-symbols-outlined text-headline-lg text-primary animate-spin" aria-hidden="true">
            progress_activity
          </span>
          <h2 className="font-headline text-headline-md text-on-surface">
            Querying Indian hotel sources
          </h2>
          <p className="font-body text-body-md text-secondary max-w-md">
            Normalising room categories, meal plans, and 18% GST across Hotel Direct, MakeMyTrip, Agoda, and Booking.com.
          </p>
        </section>
      )}

      {effectiveView === "empty" && (
        <section className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
          <span className="material-symbols-outlined text-headline-lg text-secondary" aria-hidden="true">
            search_off
          </span>
          <h2 className="font-headline text-headline-md text-on-surface">
            No matching rates for these filters
          </h2>
          <p className="font-body text-body-md text-secondary max-w-md">
            Try relaxing &ldquo;Pay at property&rdquo; or adjusting your check-in dates.
          </p>
        </section>
      )}

      {effectiveView === "error" && (
        <section className="rounded-lg bg-warning-container text-on-warning-container p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
          <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
            cloud_off
          </span>
          <h2 className="font-headline text-headline-md">
            Upstream rate providers did not respond
          </h2>
          <p className="font-body text-body-md max-w-md">
            StayDrop never displays failed checks as ₹0. Retry the search or check again at the next IST window (18:00 IST).
          </p>
        </section>
      )}

      {effectiveView === "expired" && (
        <section className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
          <span className="material-symbols-outlined text-headline-lg text-primary" aria-hidden="true">
            history
          </span>
          <h2 className="font-headline text-headline-md text-on-surface">
            Guest search snapshot expired
          </h2>
          <p className="font-body text-body-md text-secondary max-w-md">
            Rate snapshots expire after 45 minutes to prevent stale quotes. Refresh to pull live full-stay ₹ totals.
          </p>
          <LiquidButton
            variant="default"
            size="default"
            onClick={() => router.push("/")}
            className="font-label text-label-md"
          >
            Start fresh search
          </LiquidButton>
        </section>
      )}
    </main>
  );
}

export default function SearchResultsPage() {
  return (
    <>
      <AppHeader />
      <Suspense fallback={<div className="flex-1 pt-24 px-gutter-md text-secondary">Loading results…</div>}>
        <SearchResultsContent />
      </Suspense>
      <AppFooter />
    </>
  );
}

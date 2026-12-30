"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { LiquidButton } from "@/components/ui/liquid-button";

export default function HomePage() {
  const router = useRouter();
  const [query, setQuery] = useState("Udaipur — Taj Lake Palace");
  const [checkin, setCheckin] = useState("2027-01-14");
  const [checkout, setCheckout] = useState("2027-01-17");
  const [rooms, setRooms] = useState("1");
  const [adults, setAdults] = useState("2");
  const [childrenCount, setChildrenCount] = useState(1);
  const [childAges, setChildAges] = useState<string[]>(["6", "8", "10"]);

  const nights = useMemo(() => {
    const start = new Date(checkin);
    const end = new Date(checkout);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Number.isFinite(diff) && diff > 0 ? diff : 3;
  }, [checkin, checkout]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      q: query,
      checkin,
      checkout,
      rooms,
      adults,
      children: String(childrenCount),
    });
    for (let i = 0; i < childrenCount; i++) {
      params.set(`child_age_${i + 1}`, childAges[i] ?? "6");
    }
    router.push(`/search?${params.toString()}`);
  };

  return (
    <>
      <AppHeader />

      <main className="flex-1 pt-28 pb-section px-gutter-md md:px-page-margin max-w-5xl mx-auto w-full flex flex-col gap-section">
        {/* Editorial Hero */}
        <section className="flex flex-col items-center text-center gap-gutter-md pt-gutter-md">
          <div className="inline-flex items-center gap-gutter-xs rounded-full bg-surface/45 backdrop-blur-md border border-outline-variant px-gutter-md py-gutter-xs">
            <span className="material-symbols-outlined text-body-md text-primary" aria-hidden="true">
              person_outline
            </span>
            <span className="font-label text-label-md text-secondary">
              Guests can search without signing in
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance max-w-3xl">
            Compare Indian hotel rates clearly, then watch your booking drop
          </h1>

          <p className="font-body text-body-lg text-secondary text-pretty max-w-2xl">
            Full-stay ₹ totals including GST across direct and OTA sources, paired with 4× daily IST monitoring after you book.
          </p>
        </section>

        {/* Search Card */}
        <section
          aria-label="Hotel rate search"
          className="rounded-xl bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
              <label className="md:col-span-5 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-secondary">
                  Destination or hotel in India
                </span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3 text-secondary pointer-events-none"
                    aria-hidden="true"
                  >
                    search
                  </span>
                  <input
                    type="search"
                    name="q"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="City, region, or hotel name"
                    className="w-full rounded-md bg-surface-container border border-outline-variant pl-10 pr-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
              </label>

              <label className="md:col-span-3 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-secondary">Check-in</span>
                <input
                  type="date"
                  name="checkin"
                  value={checkin}
                  onChange={(e) => setCheckin(e.target.value)}
                  className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>

              <label className="md:col-span-4 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-secondary">
                  Check-out ({nights} {nights === 1 ? "night" : "nights"})
                </span>
                <input
                  type="date"
                  name="checkout"
                  value={checkout}
                  onChange={(e) => setCheckout(e.target.value)}
                  className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>
            </div>

            {/* Occupancy & Dynamic Child Ages */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm border-t border-outline-variant">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-secondary">Rooms</span>
                <select
                  name="rooms"
                  value={rooms}
                  onChange={(e) => setRooms(e.target.value)}
                  className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <option value="1">1 Room</option>
                  <option value="2">2 Rooms</option>
                  <option value="3">3 Rooms</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-secondary">Adults</span>
                <select
                  name="adults"
                  value={adults}
                  onChange={(e) => setAdults(e.target.value)}
                  className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <option value="1">1 Adult</option>
                  <option value="2">2 Adults</option>
                  <option value="3">3 Adults</option>
                  <option value="4">4 Adults</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-secondary">
                  Children (at check-in)
                </span>
                <select
                  name="children"
                  value={childrenCount}
                  onChange={(e) => setChildrenCount(Number(e.target.value))}
                  className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <option value={0}>0 Children</option>
                  <option value={1}>1 Child</option>
                  <option value={2}>2 Children</option>
                  <option value={3}>3 Children</option>
                </select>
              </label>
            </div>

            {childrenCount > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md bg-surface-container/60 rounded-md border border-outline-variant p-gutter-md">
                {Array.from({ length: childrenCount }).map((_, idx) => (
                  <label key={idx} className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-secondary">
                      Child {idx + 1} age at check-in
                    </span>
                    <select
                      name={`child_age_${idx + 1}`}
                      value={childAges[idx] ?? "6"}
                      onChange={(e) => {
                        const next = [...childAges];
                        next[idx] = e.target.value;
                        setChildAges(next);
                      }}
                      className="w-full rounded-md bg-surface border border-outline-variant px-gutter-sm py-gutter-xs text-body-sm text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {[2, 4, 6, 7, 8, 10, 12, 15, 17].map((age) => (
                        <option key={age} value={String(age)}>
                          {age} years
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            )}

            {/* CTAs & Non-Transactional Trust Note */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm">
              <p className="font-body text-body-sm text-outline flex items-center gap-gutter-xs">
                <span className="material-symbols-outlined text-body-md text-secondary" aria-hidden="true">
                  verified_user
                </span>
                StayDrop never books rooms, processes payments, or asks for passwords.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <LiquidButton
                  variant="default"
                  size="default"
                  onClick={() => router.push("/bookings/add")}
                  className="font-label text-label-lg"
                >
                  Track this stay
                </LiquidButton>
                <LiquidButton
                  type="submit"
                  variant="default"
                  size="default"
                  className="font-label text-label-lg"
                >
                  Compare hotel rates
                </LiquidButton>
              </div>
            </div>
          </form>
        </section>

        {/* 2 Calm "How it works" Pillars */}
        <section aria-label="How StayDrop works" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm text-primary">
              <span className="material-symbols-outlined" aria-hidden="true">
                balance
              </span>
              <h2 className="font-headline text-headline-sm text-on-surface">
                Equivalent full-stay ₹ totals
              </h2>
            </div>
            <p className="font-body text-body-md text-secondary text-pretty">
              Every quote is normalised for room category, meal plan, cancellation rules, and Indian GST (5% or 18% slab) before comparison. Differences are separated explicitly.
            </p>
          </article>

          <article className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm text-primary">
              <span className="material-symbols-outlined" aria-hidden="true">
                schedule
              </span>
              <h2 className="font-headline text-headline-sm text-on-surface">
                4× daily IST post-booking watch
              </h2>
            </div>
            <p className="font-body text-body-md text-secondary text-pretty">
              Once you reserve directly or on an OTA, StayDrop audits public rates at 00:00, 06:00, 12:00, and 18:00 IST and alerts you only when net savings exceed your cancellation fee.
            </p>
          </article>
        </section>
      </main>

      <AppFooter />
    </>
  );
}

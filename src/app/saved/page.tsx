"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { LiquidButton } from "@/components/ui/liquid-button";
import { HOTELS, INITIAL_SAVED_SEARCHES, formatInr } from "@/data/staydrop";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const INITIAL_SAVED_SLUGS = [
  "taj-lake-palace-udaipur",
  "oberoi-amarvilas-agra",
  "taj-exotica-goa",
];

export default function SavedItemsPage() {
  const router = useRouter();
  const [savedSlugs, setSavedSlugs] = useState<string[]>(INITIAL_SAVED_SLUGS);
  const [savedSearches, setSavedSearches] = useState(INITIAL_SAVED_SEARCHES);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    fetch("/api/v1/saved")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        if (Array.isArray(data.savedSlugs)) setSavedSlugs(data.savedSlugs);
        if (Array.isArray(data.savedSearches)) setSavedSearches(data.savedSearches);
      })
      .catch(() => null);
  }, []);

  const handleRemoveHotel = async (slug: string) => {
    setSavedSlugs((prev) => prev.filter((s) => s !== slug));
    if (isSupabaseConfigured()) {
      await fetch(`/api/v1/saved?hotelSlug=${encodeURIComponent(slug)}`, {
        method: "DELETE",
      }).catch(() => null);
    }
  };

  const handleRemoveSearch = async (id: string) => {
    setSavedSearches((prev) => prev.filter((s) => s.id !== id));
    if (isSupabaseConfigured()) {
      await fetch(`/api/v1/saved?searchId=${encodeURIComponent(id)}`, {
        method: "DELETE",
      }).catch(() => null);
    }
  };

  const bookmarkedHotels = HOTELS.filter((h) => savedSlugs.includes(h.slug));

  return (
    <>
      <AppHeader />

      <main className="flex-1 pt-24 pb-section px-gutter-md md:px-page-margin max-w-6xl mx-auto w-full flex flex-col gap-gutter-xl">
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Saved items
          </h1>
          <p className="font-body text-body-md text-secondary">
            Bookmarked Indian properties and saved searches with latest verified ₹ totals.
          </p>
        </div>

        {/* Bookmarked Hotels Grid */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">Bookmarked hotels</h2>
          {bookmarkedHotels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {bookmarkedHotels.map((hotel) => (
                <article
                  key={hotel.slug}
                  className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant overflow-hidden flex flex-col justify-between"
                >
                  <img
                    src={hotel.image}
                    alt={hotel.imageAlt}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                    <div>
                      <h3 className="font-headline text-headline-sm text-on-surface">
                        {hotel.name}
                      </h3>
                      <p className="font-body text-body-sm text-secondary tabular-nums">
                        {hotel.stayDates} · {hotel.guestsLabel}
                      </p>
                    </div>
                    <div className="border-t border-outline-variant pt-gutter-sm flex items-baseline justify-between">
                      <span className="font-title text-title-lg text-on-surface tabular-nums">
                        {formatInr(hotel.lowestFullStayInr)}
                      </span>
                      <span className="font-body text-body-sm text-outline tabular-nums">
                        {hotel.checkedIst}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <LiquidButton
                        variant="default"
                        size="sm"
                        onClick={() => router.push(`/hotels/${hotel.slug}`)}
                        className="font-label text-label-sm"
                      >
                        Open
                      </LiquidButton>
                      <button
                        type="button"
                        onClick={() => handleRemoveHotel(hotel.slug)}
                        className="font-label text-label-sm text-outline hover:text-danger cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="font-body text-body-md text-outline">
              No bookmarked hotels yet. Save any property from its comparison page.
            </p>
          )}
        </section>

        {/* Saved Searches */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">Saved searches</h2>
          {savedSearches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {savedSearches.map((item) => (
                <article
                  key={item.id}
                  className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md"
                >
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                    <p className="font-body text-body-sm text-secondary tabular-nums">
                      {item.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-gutter-sm shrink-0">
                    <LiquidButton
                      variant="default"
                      size="sm"
                      onClick={() => router.push(`/search?q=${encodeURIComponent(item.query)}`)}
                      className="font-label text-label-sm"
                    >
                      Open
                    </LiquidButton>
                    <button
                      type="button"
                      onClick={() => handleRemoveSearch(item.id)}
                      className="font-label text-label-sm text-outline hover:text-danger cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="font-body text-body-md text-outline">No saved searches.</p>
          )}
        </section>
      </main>

      <AppFooter />
    </>
  );
}

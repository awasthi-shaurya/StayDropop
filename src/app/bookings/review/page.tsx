"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LiquidButton } from "@/components/ui/liquid-button";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function ReviewConfirmContent() {
  const router = useRouter();
  const params = useSearchParams();
  const hotel = params.get("hotel") || "Taj Lake Palace, Udaipur";
  const source = params.get("source") || "MakeMyTrip";
  const checkin = params.get("checkin") || "2027-01-14";
  const checkout = params.get("checkout") || "2027-01-17";
  const room = params.get("room") || "Luxury Lake View Room";
  const meal = params.get("meal") || "Breakfast included";
  const total = params.get("total") || "₹1,28,000";
  const rawCancel = params.get("cancel") ?? "";
  const trimmedCancel = rawCancel.trim();
  const parsedCancelFee: number | null =
    trimmedCancel === ""
      ? null
      : Number.isFinite(Number(trimmedCancel.replace(/[^\d.]/g, ""))) &&
        trimmedCancel.replace(/[^\d.]/g, "") !== ""
      ? Number(trimmedCancel.replace(/[^\d.]/g, ""))
      : null;
  const cancelDisplay =
    parsedCancelFee === null
      ? "Unknown"
      : parsedCancelFee === 0
      ? "₹0 (Free cancellation)"
      : `₹${parsedCancelFee.toLocaleString("en-IN")}`;
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    if (!isSupabaseConfigured()) {
      router.push("/dashboard");
      return;
    }

    setSubmitting(true);
    setError(null);
    const numericTotal = Number(total.replace(/[^\d.]/g, "")) || 128000;

    try {
      const res = await fetch("/api/v1/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hotelName: hotel,
          bookedSource: source,
          checkinDate: checkin,
          checkoutDate: checkout,
          roomCategory: room,
          mealPlan: meal,
          bookedInr: numericTotal,
          cancellationFeeInr: parsedCancelFee,
          cancellationNote: cancelDisplay,
        }),
      });
      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        setError(payload.error || "Failed to save booking.");
        setSubmitting(false);
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error while saving booking.");
      setSubmitting(false);
    }
  };

  return (
    <main className="flex-1 pt-24 pb-section px-gutter-md md:px-page-margin max-w-3xl mx-auto w-full flex flex-col gap-gutter-lg">
      <div>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
          Confirm monitoring baseline
        </h1>
        <p className="font-body text-body-md text-secondary">
          StayDrop will audit equivalent public rates 4× daily at 00:00, 06:00, 12:00, and 18:00 IST.
        </p>
      </div>

      {error && (
        <div className="rounded-md bg-warning-container text-on-warning-container p-gutter-md font-body text-body-sm">
          {error}
        </div>
      )}

      <section className="rounded-xl bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">{hotel}</h2>
            <p className="font-body text-body-md text-secondary">Booked via {source}</p>
          </div>
          <span className="font-mono text-mono-md text-secondary bg-surface-container border border-outline-variant rounded-full px-gutter-md py-gutter-xs">
            NEW BASELINE
          </span>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div className="rounded-md bg-surface-container/60 border border-outline-variant p-gutter-md">
            <dt className="font-label text-label-sm text-outline">Stay dates</dt>
            <dd className="font-title text-title-md text-on-surface tabular-nums">
              {checkin} – {checkout}
            </dd>
          </div>
          <div className="rounded-md bg-surface-container/60 border border-outline-variant p-gutter-md">
            <dt className="font-label text-label-sm text-outline">Room &amp; meal plan</dt>
            <dd className="font-title text-title-md text-on-surface">
              {room} · {meal}
            </dd>
          </div>
          <div className="rounded-md bg-surface-container/60 border border-outline-variant p-gutter-md">
            <dt className="font-label text-label-sm text-outline">
              Booked full-stay total (incl. GST)
            </dt>
            <dd className="font-title text-title-lg text-on-surface tabular-nums">{total}</dd>
          </div>
          <div className="rounded-md bg-surface-container/60 border border-outline-variant p-gutter-md">
            <dt className="font-label text-label-sm text-outline">Cancellation cost</dt>
            <dd className="font-title text-title-md text-on-surface tabular-nums">
              {cancelDisplay}
            </dd>
          </div>
        </dl>

        <div className="rounded-md bg-surface-container border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
          <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
            shield
          </span>
          <p className="font-body text-body-sm text-secondary">
            StayDrop will never cancel or rebook on your behalf. If a lower equivalent rate is verified, you decide whether to rebook directly with the provider.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm">
          <LiquidButton
            variant="default"
            size="default"
            onClick={() => router.push("/bookings/add")}
            className="font-label text-label-md"
          >
            Back to edit
          </LiquidButton>
          <LiquidButton
            variant="default"
            size="default"
            disabled={submitting}
            onClick={handleConfirm}
            className="font-label text-label-lg"
          >
            {submitting ? "Saving..." : "Start IST monitoring"}
          </LiquidButton>
        </div>
      </section>
    </main>
  );
}

export default function ReviewConfirmPage() {
  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-outline-variant bg-surface/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
          <Link
            href="/bookings/add"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-secondary hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            Edit details
          </Link>
          <span className="font-headline text-headline-sm text-on-surface">
            Review &amp; confirm
          </span>
          <span className="font-label text-label-sm text-outline">Step 2 of 2</span>
        </div>
      </header>

      <Suspense fallback={<div className="flex-1 pt-24 px-gutter-md text-secondary">Loading summary…</div>}>
        <ReviewConfirmContent />
      </Suspense>
    </>
  );
}

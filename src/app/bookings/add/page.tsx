"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { LiquidButton } from "@/components/ui/liquid-button";

type IntakeMethod = "url" | "pdf" | "manual";

export default function AddBookingPage() {
  const router = useRouter();
  const [method, setMethod] = useState<IntakeMethod>("url");
  const [bookingUrl, setBookingUrl] = useState(
    "https://www.tajhotels.com/en-in/hotels/taj-lake-palace-udaipur"
  );
  const [hotelName, setHotelName] = useState("Taj Lake Palace, Udaipur");
  const [source, setSource] = useState("MakeMyTrip");
  const [checkin, setCheckin] = useState("2027-01-14");
  const [checkout, setCheckout] = useState("2027-01-17");
  const [roomCategory, setRoomCategory] = useState("Luxury Lake View Room");
  const [mealPlan, setMealPlan] = useState("Breakfast included");
  const [totalInr, setTotalInr] = useState("₹1,28,000");
  const [cancelFee, setCancelFee] = useState("");
  const [prefilledNote, setPrefilledNote] = useState("");

  const handlePrefill = () => {
    setHotelName("Taj Lake Palace, Udaipur");
    setSource("Hotel Direct (IHCL)");
    setRoomCategory("Luxury Lake View Room");
    setMealPlan("Breakfast included");
    setPrefilledNote("Fields populated from URL metadata.");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      hotel: hotelName,
      source,
      checkin,
      checkout,
      room: roomCategory,
      meal: mealPlan,
      total: totalInr,
      cancel: cancelFee,
    });
    router.push(`/bookings/review?${params.toString()}`);
  };

  return (
    <>
      {/* Task Flow Header */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-outline-variant bg-surface/80 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
          <Link
            href="/bookings"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-secondary hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            My bookings
          </Link>
          <span className="font-headline text-headline-sm text-on-surface">
            Track a reservation
          </span>
          <span className="font-label text-label-sm text-outline">Step 1 of 2</span>
        </div>
      </header>

      <main className="flex-1 pt-24 pb-section px-gutter-md md:px-page-margin max-w-4xl mx-auto w-full flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Add your hotel booking
          </h1>
          <p className="font-body text-body-md text-secondary">
            Choose how to import your reservation. StayDrop never asks for OTA passwords or payment card details.
          </p>
        </div>

        {/* 3-Method Intake Selector */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md"
          role="tablist"
          aria-label="Booking intake method"
        >
          <button
            type="button"
            role="tab"
            aria-selected={method === "url"}
            onClick={() => setMethod("url")}
            className={
              method === "url"
                ? "rounded-lg bg-surface-container border border-primary p-gutter-md text-left flex flex-col gap-gutter-xs cursor-pointer"
                : "rounded-lg bg-surface/45 border border-outline-variant p-gutter-md text-left flex flex-col gap-gutter-xs hover:border-primary cursor-pointer"
            }
          >
            <span
              className={`material-symbols-outlined ${method === "url" ? "text-primary" : "text-secondary"}`}
              aria-hidden="true"
            >
              link
            </span>
            <span className="font-title text-title-md text-on-surface">Booking URL</span>
            <span className="font-body text-body-sm text-secondary">
              Paste a MakeMyTrip, Agoda, Booking.com, or hotel link.
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={method === "pdf"}
            onClick={() => setMethod("pdf")}
            className={
              method === "pdf"
                ? "rounded-lg bg-surface-container border border-primary p-gutter-md text-left flex flex-col gap-gutter-xs cursor-pointer"
                : "rounded-lg bg-surface/45 border border-outline-variant p-gutter-md text-left flex flex-col gap-gutter-xs hover:border-primary cursor-pointer"
            }
          >
            <span
              className={`material-symbols-outlined ${method === "pdf" ? "text-primary" : "text-secondary"}`}
              aria-hidden="true"
            >
              upload_file
            </span>
            <span className="font-title text-title-md text-on-surface">Upload PDF</span>
            <span className="font-body text-body-sm text-outline">
              Parse your confirmation voucher locally.
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={method === "manual"}
            onClick={() => setMethod("manual")}
            className={
              method === "manual"
                ? "rounded-lg bg-surface-container border border-primary p-gutter-md text-left flex flex-col gap-gutter-xs cursor-pointer"
                : "rounded-lg bg-surface/45 border border-outline-variant p-gutter-md text-left flex flex-col gap-gutter-xs hover:border-primary cursor-pointer"
            }
          >
            <span
              className={`material-symbols-outlined ${method === "manual" ? "text-primary" : "text-secondary"}`}
              aria-hidden="true"
            >
              edit_note
            </span>
            <span className="font-title text-title-md text-on-surface">Manual entry</span>
            <span className="font-body text-body-sm text-outline">
              Enter hotel, dates, and full-stay ₹ total directly.
            </span>
          </button>
        </div>

        {/* Method-Specific Intake Panel */}
        {method === "url" && (
          <div className="rounded-lg bg-surface-container/80 border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex flex-col sm:flex-row gap-gutter-md items-end">
              <label className="flex-1 w-full flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-secondary">
                  Hotel or confirmation page URL
                </span>
                <input
                  type="url"
                  value={bookingUrl}
                  onChange={(e) => setBookingUrl(e.target.value)}
                  className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>
              <LiquidButton
                variant="default"
                size="sm"
                onClick={handlePrefill}
                className="font-label text-label-md shrink-0"
              >
                Pre-fill fields
              </LiquidButton>
            </div>
            {prefilledNote && (
              <p className="font-body text-body-sm text-primary">{prefilledNote}</p>
            )}
          </div>
        )}

        {method === "pdf" && (
          <label className="rounded-lg bg-surface-container/80 border border-dashed border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm cursor-pointer hover:border-primary">
            <span className="material-symbols-outlined text-headline-lg text-primary" aria-hidden="true">
              picture_as_pdf
            </span>
            <p className="font-title text-title-md text-on-surface">
              Drop your confirmation PDF here
            </p>
            <p className="font-body text-body-sm text-outline">
              Only room, dates, meal plan, and ₹ total are read. Redact personal notes if preferred.
            </p>
            <input type="file" accept=".pdf" className="sr-only" />
          </label>
        )}

        {/* Editable Reservation Fields */}
        <form
          onSubmit={handleSubmit}
          className="rounded-xl bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
        >
          <h2 className="font-headline text-headline-md text-on-surface">
            Reservation details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Hotel name (India)</span>
              <input
                type="text"
                value={hotelName}
                onChange={(e) => setHotelName(e.target.value)}
                className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Booked source</span>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option>MakeMyTrip</option>
                <option>Hotel Direct (IHCL / Oberoi / ITC)</option>
                <option>Booking.com</option>
                <option>Agoda</option>
                <option>Goibibo</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Check-in date</span>
              <input
                type="date"
                value={checkin}
                onChange={(e) => setCheckin(e.target.value)}
                className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Check-out date</span>
              <input
                type="date"
                value={checkout}
                onChange={(e) => setCheckout(e.target.value)}
                className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Room category</span>
              <input
                type="text"
                value={roomCategory}
                onChange={(e) => setRoomCategory(e.target.value)}
                className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Meal plan</span>
              <select
                value={mealPlan}
                onChange={(e) => setMealPlan(e.target.value)}
                className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option>Breakfast included</option>
                <option>Room only</option>
                <option>Half board (Breakfast &amp; Dinner)</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">
                Booked full-stay total (₹ incl. GST)
              </span>
              <input
                type="text"
                value={totalInr}
                onChange={(e) => setTotalInr(e.target.value)}
                className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">
                Cancellation fee (₹, leave blank if unknown)
              </span>
              <input
                type="text"
                value={cancelFee}
                onChange={(e) => setCancelFee(e.target.value)}
                placeholder="Unknown (or 0 if free cancellation)"
                className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-outline tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>
          </div>

          <div className="flex items-center justify-end gap-gutter-md border-t border-outline-variant pt-gutter-md">
            <LiquidButton
              variant="default"
              size="default"
              onClick={() => router.push("/bookings")}
              className="font-label text-label-md"
            >
              Cancel
            </LiquidButton>
            <LiquidButton
              type="submit"
              variant="default"
              size="default"
              className="font-label text-label-lg"
            >
              Review &amp; confirm
            </LiquidButton>
          </div>
        </form>
      </main>
    </>
  );
}

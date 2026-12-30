import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { TRACKED_BOOKINGS } from "@/data/staydrop";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ bookings: TRACKED_BOOKINGS, source: "demo" });
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ bookings: data ?? [], source: "supabase" });
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured. Add .env.local to persist bookings." },
      { status: 503 }
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const {
    hotelName,
    hotelSlug,
    bookedSource,
    checkinDate,
    checkoutDate,
    roomCategory,
    mealPlan,
    bookedInr,
    cancellationFeeInr,
    cancellationNote,
    documentPath,
  } = body;

  if (!hotelName || !bookedSource || !checkinDate || !checkoutDate || !bookedInr) {
    return NextResponse.json({ error: "Missing required booking fields" }, { status: 422 });
  }

  const start = new Date(checkinDate);
  const end = new Date(checkoutDate);
  const nights = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  if (!Number.isFinite(nights) || nights <= 0) {
    return NextResponse.json(
      { error: "Check-out date must be after check-in date" },
      { status: 422 }
    );
  }

  const bookingCode = `SD-IN-${Math.floor(10000 + Math.random() * 90000)}`;
  const stayDates = `${checkinDate} – ${checkoutDate}`;

  const { data: booking, error } = await supabase
    .from("bookings")
    .insert({
      booking_code: bookingCode,
      user_id: user.id,
      hotel_slug: hotelSlug || "taj-lake-palace-udaipur",
      hotel_name: hotelName,
      stay_dates: stayDates,
      checkin_date: checkinDate,
      checkout_date: checkoutDate,
      nights,
      room_category: roomCategory || "Standard Room",
      meal_plan: mealPlan || "Breakfast included",
      booked_source: bookedSource,
      booked_inr: Number(bookedInr),
      latest_verified_inr: Number(bookedInr),
      cancellation_fee_inr: cancellationFeeInr ? Number(cancellationFeeInr) : 0,
      cancellation_note: cancellationNote || "Check provider cancellation terms",
      status: "Active",
      last_check_ist: "Baseline recorded",
      next_check_ist: "18:00 IST",
      document_path: documentPath || null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await supabase.from("booking_price_checks").insert({
    booking_id: booking.id,
    user_id: user.id,
    timestamp_ist: "Baseline · IST",
    lowest_exact_source: bookedSource,
    full_stay_inr: Number(bookedInr),
    variance_label: "₹0 (Baseline)",
    is_drop: false,
  });

  return NextResponse.json({ booking }, { status: 201 });
}

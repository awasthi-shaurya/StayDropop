import { NextResponse } from "next/server";
import { createAdminClient, createClient } from "@/lib/supabase/server";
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

  const admin = createAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: "Server configuration error: SUPABASE_SERVICE_ROLE_KEY is missing." },
      { status: 500 }
    );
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

  if (!hotelName || !bookedSource || !checkinDate || !checkoutDate || bookedInr == null) {
    return NextResponse.json({ error: "Missing required booking fields" }, { status: 422 });
  }

  const parsedBookedInr = Number(bookedInr);
  if (!Number.isFinite(parsedBookedInr) || parsedBookedInr <= 0) {
    return NextResponse.json({ error: "Invalid booked total" }, { status: 422 });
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

  // Unknown cancellation fee must be NULL; real 0 stays 0.
  let normalizedCancelFee: number | null = null;
  if (cancellationFeeInr !== undefined && cancellationFeeInr !== null && cancellationFeeInr !== "") {
    const num = Number(cancellationFeeInr);
    if (!Number.isFinite(num) || num < 0) {
      return NextResponse.json({ error: "Invalid cancellation fee" }, { status: 422 });
    }
    normalizedCancelFee = num;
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
      booked_inr: parsedBookedInr,
      latest_verified_inr: null,
      cancellation_fee_inr: normalizedCancelFee,
      cancellation_note: cancellationNote || (normalizedCancelFee === null ? "Unknown" : null),
      status: "Active",
      last_check_ist: "Pending 18:00 IST",
      next_check_ist: "18:00 IST",
      document_path: documentPath || null,
    })
    .select()
    .single();

  if (error || !booking) {
    return NextResponse.json(
      { error: error?.message ?? "Failed to create booking" },
      { status: 500 }
    );
  }

  // Server-owned write via admin client after verifying user & ownership
  const { error: checkError } = await admin.from("booking_price_checks").insert({
    booking_id: booking.id,
    user_id: user.id,
    timestamp_ist: "Baseline · IST",
    lowest_exact_source: bookedSource,
    full_stay_inr: parsedBookedInr,
    variance_label: "₹0 (Baseline)",
    is_drop: false,
  });

  if (checkError) {
    // Roll back booking so state remains consistent
    await admin.from("bookings").delete().eq("id", booking.id).eq("user_id", user.id);
    return NextResponse.json(
      { error: `Failed to record initial price check: ${checkError.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ booking }, { status: 201 });
}

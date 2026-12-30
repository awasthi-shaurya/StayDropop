import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [{ data: savedHotels }, { data: savedSearches }] = await Promise.all([
    supabase.from("saved_hotels").select("hotel_slug").eq("user_id", user.id),
    supabase.from("saved_searches").select("*").eq("user_id", user.id),
  ]);

  return NextResponse.json({
    savedSlugs: (savedHotels ?? []).map((r) => r.hotel_slug),
    savedSearches: savedSearches ?? [],
  });
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  if (body.hotelSlug) {
    const { error } = await supabase
      .from("saved_hotels")
      .upsert(
        { user_id: user.id, hotel_slug: body.hotelSlug },
        { onConflict: "user_id,hotel_slug" }
      );
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ saved: true }, { status: 201 });
  }

  if (body.title && body.query) {
    const { data, error } = await supabase
      .from("saved_searches")
      .insert({
        user_id: user.id,
        title: body.title,
        subtitle: body.subtitle || "",
        query: body.query,
      })
      .select()
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ savedSearch: data }, { status: 201 });
  }

  return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
}

export async function DELETE(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const hotelSlug = searchParams.get("hotelSlug");
  const searchId = searchParams.get("searchId");

  if (hotelSlug) {
    const { error } = await supabase
      .from("saved_hotels")
      .delete()
      .eq("user_id", user.id)
      .eq("hotel_slug", hotelSlug);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ deleted: true });
  }

  if (searchId) {
    const { error } = await supabase
      .from("saved_searches")
      .delete()
      .eq("user_id", user.id)
      .eq("id", searchId);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ deleted: true });
  }

  return NextResponse.json({ error: "Missing identifier" }, { status: 400 });
}

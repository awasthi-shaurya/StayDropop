import { NextResponse } from "next/server";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [{ data: profile, error: profileErr }, { data: prefs, error: prefsErr }] =
    await Promise.all([
      supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
      supabase
        .from("notification_preferences")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle(),
    ]);

  if (profileErr || prefsErr) {
    return NextResponse.json(
      { error: profileErr?.message || prefsErr?.message || "Failed to load settings" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    profile: profile ?? { full_name: user.email?.split("@")[0], email: user.email },
    preferences: prefs ?? {
      email_enabled: true,
      in_app_enabled: true,
      whatsapp_enabled: false,
      whatsapp_phone: "",
    },
  });
}

export async function PATCH(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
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
  const { data, error } = await supabase
    .from("notification_preferences")
    .upsert({
      user_id: user.id,
      email_enabled: Boolean(body.emailEnabled),
      in_app_enabled: Boolean(body.inAppEnabled),
      whatsapp_enabled: Boolean(body.whatsappEnabled),
      whatsapp_phone: body.whatsappEnabled ? String(body.whatsappPhone || "") : null,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ preferences: data });
}

export async function DELETE() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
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
      { error: "Server configuration error: SUPABASE_SERVICE_ROLE_KEY is required for account deletion." },
      { status: 500 }
    );
  }

  // Delete any storage objects owned by this user first
  const { data: files, error: listError } = await admin.storage
    .from("booking-documents")
    .list(user.id);

  if (listError) {
    return NextResponse.json(
      { error: `Failed to inspect user documents: ${listError.message}` },
      { status: 500 }
    );
  }

  if (files && files.length > 0) {
    const paths = files.map((f) => `${user.id}/${f.name}`);
    const { error: removeError } = await admin.storage
      .from("booking-documents")
      .remove(paths);
    if (removeError) {
      return NextResponse.json(
        { error: `Failed to delete user documents: ${removeError.message}` },
        { status: 500 }
      );
    }
  }

  // Delete auth user (cascades to profiles, bookings, alerts, saved items, preferences)
  const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);
  if (deleteError) {
    return NextResponse.json(
      { error: `Failed to delete account: ${deleteError.message}` },
      { status: 500 }
    );
  }

  await supabase.auth.signOut().catch(() => null);
  return NextResponse.json({ deleted: true });
}

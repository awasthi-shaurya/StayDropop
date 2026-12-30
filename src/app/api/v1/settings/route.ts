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
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [{ data: profile }, { data: prefs }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase.from("notification_preferences").select("*").eq("user_id", user.id).single(),
  ]);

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
  } = await supabase.auth.getUser();

  if (!user) {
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
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createAdminClient();
  if (admin) {
    const { error } = await admin.auth.admin.deleteUser(user.id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  } else {
    // Fallback if service-role key is absent: clear user rows & sign out
    await supabase.from("bookings").delete().eq("user_id", user.id);
    await supabase.from("saved_hotels").delete().eq("user_id", user.id);
    await supabase.from("saved_searches").delete().eq("user_id", user.id);
    await supabase.from("alerts").delete().eq("user_id", user.id);
    await supabase.auth.signOut();
  }

  return NextResponse.json({ deleted: true });
}

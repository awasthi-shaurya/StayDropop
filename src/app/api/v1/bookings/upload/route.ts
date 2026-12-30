import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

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

  const { fileName } = await request.json();
  const safeName = String(fileName || "confirmation.pdf").replace(/[^a-zA-Z0-9._-]/g, "_");
  const objectPath = `${user.id}/${Date.now()}-${safeName}`;

  const { data, error } = await supabase.storage
    .from("booking-documents")
    .createSignedUploadUrl(objectPath);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    signedUrl: data.signedUrl,
    token: data.token,
    path: objectPath,
  });
}

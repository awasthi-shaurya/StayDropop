"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { LiquidButton } from "@/components/ui/liquid-button";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function SettingsPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("Ananya Sharma");
  const [email, setEmail] = useState("ananya.sharma@domain.in");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [inAppAlerts, setInAppAlerts] = useState(true);
  const [whatsappEnabled, setWhatsappEnabled] = useState(false);
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    fetch("/api/v1/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        if (data.profile?.full_name) setFullName(data.profile.full_name);
        if (data.profile?.email) setEmail(data.profile.email);
        if (data.preferences) {
          setEmailAlerts(Boolean(data.preferences.email_enabled));
          setInAppAlerts(Boolean(data.preferences.in_app_enabled));
          setWhatsappEnabled(Boolean(data.preferences.whatsapp_enabled));
          setWhatsappPhone(data.preferences.whatsapp_phone || "");
        }
      })
      .catch(() => null);
  }, []);

  const persistPreferences = async (next: {
    emailEnabled: boolean;
    inAppEnabled: boolean;
    whatsappEnabled: boolean;
    whatsappPhone: string;
  }) => {
    if (!isSupabaseConfigured()) return;
    await fetch("/api/v1/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    })
      .then((r) => {
        if (r.ok) setSavedMessage("Preferences saved.");
      })
      .catch(() => null);
  };

  const handleSignOut = async () => {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    router.push("/sign-in");
    router.refresh();
  };

  const handleDeleteAccount = async () => {
    setDeleteError(null);
    if (!deleteConfirm) {
      setDeleteConfirm(true);
      return;
    }
    if (isSupabaseConfigured()) {
      const res = await fetch("/api/v1/settings", { method: "DELETE" });
      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        setDeleteError(payload.error || "Failed to delete account.");
        return;
      }
    }
    router.push("/");
    router.refresh();
  };

  return (
    <>
      <AppHeader />

      <main className="flex-1 pt-24 pb-section px-gutter-md md:px-page-margin max-w-3xl mx-auto w-full flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Profile &amp; settings
          </h1>
          <p className="font-body text-body-md text-secondary">
            Manage your StayDrop alert channels and account preferences.
          </p>
        </div>

        {/* Identity Block */}
        <section className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">{fullName}</h2>
            <p className="font-body text-body-sm text-secondary">
              {email} · India (IST · ₹)
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <span className="rounded-full bg-surface-container border border-outline-variant px-gutter-md py-gutter-xs font-label text-label-sm text-secondary">
              Verified account
            </span>
            <LiquidButton
              variant="default"
              size="sm"
              onClick={handleSignOut}
              className="font-label text-label-sm"
            >
              Sign out
            </LiquidButton>
          </div>
        </section>

        {/* Notification Channels */}
        <section className="rounded-lg bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">Alert channels</h2>
            {savedMessage && (
              <span className="font-label text-label-sm text-verified">{savedMessage}</span>
            )}
          </div>

          <label className="flex items-center justify-between gap-gutter-md py-gutter-sm border-b border-outline-variant cursor-pointer">
            <div>
              <span className="font-title text-title-md text-on-surface block">Email alerts</span>
              <span className="font-body text-body-sm text-outline">
                Receive verified price-drop summaries after IST checks.
              </span>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => {
                const v = e.target.checked;
                setEmailAlerts(v);
                persistPreferences({
                  emailEnabled: v,
                  inAppEnabled: inAppAlerts,
                  whatsappEnabled,
                  whatsappPhone,
                });
              }}
              className="rounded bg-surface-container border-outline-variant text-primary focus:ring-primary h-5 w-5"
            />
          </label>

          <label className="flex items-center justify-between gap-gutter-md py-gutter-sm border-b border-outline-variant cursor-pointer">
            <div>
              <span className="font-title text-title-md text-on-surface block">In-app alerts</span>
              <span className="font-body text-body-sm text-outline">
                Show verified drops and delayed-check notices on your Dashboard.
              </span>
            </div>
            <input
              type="checkbox"
              checked={inAppAlerts}
              onChange={(e) => {
                const v = e.target.checked;
                setInAppAlerts(v);
                persistPreferences({
                  emailEnabled: emailAlerts,
                  inAppEnabled: v,
                  whatsappEnabled,
                  whatsappPhone,
                });
              }}
              className="rounded bg-surface-container border-outline-variant text-primary focus:ring-primary h-5 w-5"
            />
          </label>

          {/* Opt-in WhatsApp Toggle (Off by default) */}
          <div className="flex flex-col gap-gutter-md pt-gutter-xs">
            <label className="flex items-center justify-between gap-gutter-md cursor-pointer">
              <div>
                <span className="font-title text-title-md text-on-surface block">
                  WhatsApp alerts (Opt-in)
                </span>
                <span className="font-body text-body-sm text-outline">
                  Receive concise price-drop alerts on an Indian +91 mobile number. Off by default.
                </span>
              </div>
              <input
                type="checkbox"
                checked={whatsappEnabled}
                onChange={(e) => {
                  const v = e.target.checked;
                  setWhatsappEnabled(v);
                  persistPreferences({
                    emailEnabled: emailAlerts,
                    inAppEnabled: inAppAlerts,
                    whatsappEnabled: v,
                    whatsappPhone,
                  });
                }}
                className="rounded bg-surface-container border-outline-variant text-primary focus:ring-primary h-5 w-5"
              />
            </label>

            {whatsappEnabled && (
              <div className="rounded-md bg-surface-container/80 border border-outline-variant p-gutter-md flex flex-col sm:flex-row sm:items-end gap-gutter-md">
                <label className="flex-1 flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-secondary">
                    Indian mobile number (+91)
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={whatsappPhone}
                    onChange={(e) => setWhatsappPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full max-w-xs rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </label>
                <LiquidButton
                  variant="default"
                  size="sm"
                  onClick={() =>
                    persistPreferences({
                      emailEnabled: emailAlerts,
                      inAppEnabled: inAppAlerts,
                      whatsappEnabled,
                      whatsappPhone,
                    })
                  }
                  className="font-label text-label-sm w-fit"
                >
                  Save number
                </LiquidButton>
              </div>
            )}
          </div>
        </section>

        {/* Isolated Delete Account Section */}
        <section className="rounded-lg bg-surface/45 backdrop-blur-md border border-danger/40 p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md mt-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-danger">Delete account</h2>
            <p className="font-body text-body-sm text-outline">
              {deleteConfirm
                ? "Click again to permanently erase all tracked bookings and IST history."
                : "Permanently remove your tracked bookings, price history, and alert preferences."}
            </p>
            {deleteError && (
              <p className="font-body text-body-sm text-danger mt-1">{deleteError}</p>
            )}
          </div>
          <LiquidButton
            variant="destructive"
            size="sm"
            onClick={handleDeleteAccount}
            className="font-label text-label-md shrink-0 w-fit"
          >
            {deleteConfirm ? "Confirm deletion" : "Delete account"}
          </LiquidButton>
        </section>
      </main>

      <AppFooter />
    </>
  );
}

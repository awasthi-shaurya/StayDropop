"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { LiquidButton } from "@/components/ui/liquid-button";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function PasswordRecoveryPage() {
  const [email, setEmail] = useState("ananya.sharma@domain.in");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured()) {
      setSubmittedEmail(email);
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/settings`,
    });
    setLoading(false);

    if (resetError) {
      setError(resetError.message);
      return;
    }
    setSubmittedEmail(email);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-gutter-md md:p-page-margin">
      <header className="max-w-md w-full mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-gutter-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-primary" aria-hidden="true" />
          <span className="font-headline text-headline-sm text-on-surface">
            StayDrop · India · ₹
          </span>
        </Link>
        <Link
          href="/sign-in"
          className="font-label text-label-md text-secondary hover:text-on-surface"
        >
          Back to sign in
        </Link>
      </header>

      <main className="max-w-md w-full mx-auto my-gutter-xl">
        <section className="rounded-xl bg-surface/45 backdrop-blur-md border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Recover account access
            </h1>
            <p className="font-body text-body-md text-secondary">
              Request a one-time magic sign-in link or password reset email.
            </p>
          </div>

          {error && (
            <div className="rounded-md bg-warning-container text-on-warning-container p-gutter-sm font-body text-body-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Account email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md bg-surface-container border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>

            <LiquidButton
              type="submit"
              variant="default"
              size="default"
              disabled={loading}
              className="w-full font-label text-label-lg"
            >
              {loading ? "Sending..." : "Send magic link & reset instructions"}
            </LiquidButton>
          </form>

          {submittedEmail && (
            <div className="rounded-md bg-surface-container border border-primary/40 p-gutter-md flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                mark_email_read
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-title text-title-md text-on-surface">
                  Recovery link dispatched
                </p>
                <p className="font-body text-body-sm text-secondary">
                  If an account exists for{" "}
                  <span className="text-on-surface">{submittedEmail}</span>, a 15-minute sign-in link has been sent.
                </p>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="max-w-md w-full mx-auto text-center font-body text-body-sm text-outline">
        StayDrop · India · ₹
      </footer>
    </div>
  );
}

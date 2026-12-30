import Link from "next/link";

export function AppFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface/60 backdrop-blur-md py-gutter-lg px-gutter-md md:px-page-margin">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-body-sm text-outline">
        <span>
          StayDrop · India · ₹ — Price intelligence only. All checkouts happen on the provider’s site.
        </span>
        <div className="flex items-center gap-gutter-lg">
          <Link href="/privacy" className="text-secondary hover:text-on-surface">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-secondary hover:text-on-surface">
            Terms &amp; Conditions
          </Link>
          <Link href="/sign-in" className="text-secondary hover:text-on-surface">
            Sign In
          </Link>
        </div>
      </div>
    </footer>
  );
}

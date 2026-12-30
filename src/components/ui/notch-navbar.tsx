"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  BookOpen,
  Bookmark,
  LayoutDashboard,
  Bell,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { LiquidButton } from "@/components/ui/liquid-button";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  match: (p: string) => boolean;
}

const LEFT_ITEMS: NavItem[] = [
  {
    label: "Search",
    href: "/",
    icon: Search,
    match: (p) => p === "/" || p.startsWith("/search") || p.startsWith("/hotels"),
  },
  {
    label: "My bookings",
    href: "/bookings",
    icon: BookOpen,
    match: (p) => p.startsWith("/bookings"),
  },
  {
    label: "Saved",
    href: "/saved",
    icon: Bookmark,
    match: (p) => p.startsWith("/saved"),
  },
];

const RIGHT_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    match: (p) => p.startsWith("/dashboard"),
  },
  {
    label: "Alerts",
    href: "/alerts",
    icon: Bell,
    match: (p) => p.startsWith("/alerts"),
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    match: (p) => p.startsWith("/settings"),
  },
];

function NavLink({
  item,
  active,
}: {
  item: NavItem;
  active: boolean;
}) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex items-center gap-1.5 font-label text-label-md transition-colors whitespace-nowrap",
        active
          ? "text-primary border-b border-primary pb-0.5"
          : "text-secondary/80 hover:text-on-surface"
      )}
    >
      <Icon
        className={cn(
          "w-3.5 h-3.5 transition-opacity",
          active ? "opacity-100 text-primary" : "opacity-70 group-hover:opacity-100"
        )}
      />
      <span>{item.label}</span>
    </Link>
  );
}

export function NotchNavbar({
  className,
  logo,
  ...props
}: React.HTMLAttributes<HTMLElement> & { logo?: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  return (
    <>
      <header
        className={cn("fixed top-0 inset-x-0 z-50 h-16 flex px-0", className)}
        {...props}
      >
        {/* Left Side Bar - Brand at extreme left */}
        <div className="flex-1 h-10 bg-[#090A0C]/90 backdrop-blur-md z-30 relative min-w-0 flex items-center px-4 md:px-page-margin">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
            <line
              x1="0"
              y1="39.5"
              x2="100%"
              y2="39.5"
              stroke="#E8D5A9"
              strokeOpacity={0.18}
              strokeWidth={0.75}
            />
            <line
              x1="0"
              y1="36.5"
              x2="100%"
              y2="36.5"
              stroke="#303033"
              strokeOpacity={0.5}
              strokeWidth={0.5}
            />
          </svg>
          <div className="relative z-10 flex items-center">
            {logo || (
              <Link
                href="/"
                className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-full px-gutter-xs"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-primary" aria-hidden="true" />
                <span className="font-headline text-headline-sm text-on-surface tracking-tight">
                  StayDrop
                </span>
                <span className="font-body text-body-sm text-on-surface-variant hidden sm:inline">
                  · India · ₹
                </span>
              </Link>
            )}
          </div>
        </div>

        {/* Responsive Notch Container - 3 Slices */}
        <div className="flex h-16 relative z-10 shrink-0 -ml-px">
          {/* Left Slice (Corner) */}
          <div className="w-[50px] h-full relative shrink-0">
            <div
              className="absolute inset-0 bg-[#090A0C]/90 backdrop-blur-md"
              style={{ clipPath: "path('M0 0 H50 V64 C25 64 25 40 0 40 Z')" }}
            />
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 50 64"
            >
              <path
                d="M0 39.5 C25 39.5 25 63.5 50 63.5"
                fill="none"
                stroke="#E8D5A9"
                strokeOpacity={0.18}
                strokeWidth={0.75}
              />
              <path
                d="M0 36.5 C25 36.5 25 60.5 50 60.5"
                fill="none"
                stroke="#303033"
                strokeOpacity={0.5}
                strokeWidth={0.5}
              />
            </svg>
          </div>

          {/* Center Slice (Flexible Content Area) */}
          <div className="flex-1 h-full relative min-w-0 -ml-px">
            <div className="absolute inset-0 bg-[#090A0C]/90 backdrop-blur-md">
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                preserveAspectRatio="none"
              >
                <line
                  x1="0"
                  y1="63.5"
                  x2="100%"
                  y2="63.5"
                  stroke="#E8D5A9"
                  strokeOpacity={0.18}
                  strokeWidth={0.75}
                />
                <line
                  x1="0"
                  y1="60.5"
                  x2="100%"
                  y2="60.5"
                  stroke="#303033"
                  strokeOpacity={0.5}
                  strokeWidth={0.5}
                />
              </svg>
            </div>

            {/* Content Layer - Navigation links centered in sculpted notch */}
            <div className="relative w-full h-full flex items-end justify-center pb-2.5 px-4 md:px-6 gap-5">
              {/* Desktop Nav */}
              <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 mb-1 shrink-0">
                {[...LEFT_ITEMS, ...RIGHT_ITEMS].map((item) => (
                  <NavLink key={item.href} item={item} active={item.match(pathname)} />
                ))}
              </nav>

              {/* Mobile Menu Button */}
              <button
                type="button"
                className="lg:hidden mb-0.5 p-1.5 rounded-full text-secondary hover:text-on-surface transition-colors cursor-pointer"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Right Slice (Corner) */}
          <div className="w-[50px] h-full relative shrink-0 -ml-px">
            <div
              className="absolute inset-0 bg-[#090A0C]/90 backdrop-blur-md"
              style={{ clipPath: "path('M0 0 H50 V40 C25 40 25 64 0 64 Z')" }}
            />
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 50 64"
            >
              <path
                d="M0 63.5 C25 63.5 25 39.5 50 39.5"
                fill="none"
                stroke="#E8D5A9"
                strokeOpacity={0.18}
                strokeWidth={0.75}
              />
              <path
                d="M0 60.5 C25 60.5 25 36.5 50 36.5"
                fill="none"
                stroke="#303033"
                strokeOpacity={0.5}
                strokeWidth={0.5}
              />
            </svg>
          </div>
        </div>

        {/* Right Side Bar - Track a booking CTA at extreme right */}
        <div className="flex-1 h-10 bg-[#090A0C]/90 backdrop-blur-md z-30 relative min-w-0 -ml-px flex items-center justify-end px-4 md:px-page-margin">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
            <line
              x1="0"
              y1="39.5"
              x2="100%"
              y2="39.5"
              stroke="#E8D5A9"
              strokeOpacity={0.18}
              strokeWidth={0.75}
            />
            <line
              x1="0"
              y1="36.5"
              x2="100%"
              y2="36.5"
              stroke="#303033"
              strokeOpacity={0.5}
              strokeWidth={0.5}
            />
          </svg>
          <div className="relative z-10 flex items-center">
            <LiquidButton
              variant="primary"
              size="sm"
              onClick={() => router.push("/bookings/add")}
              className="font-label text-label-md min-h-7 px-3.5 text-xs"
            >
              Track a booking
            </LiquidButton>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-surface-container/95 backdrop-blur-md border-b border-outline-variant p-4 lg:hidden shadow-lg"
          >
            <nav className="grid grid-cols-2 gap-2">
              {[...LEFT_ITEMS, ...RIGHT_ITEMS].map((item) => {
                const active = item.match(pathname);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-2.5 p-3 rounded-lg transition-colors font-label text-label-md",
                      active
                        ? "bg-surface text-primary border border-primary/40"
                        : "bg-surface/60 text-secondary hover:text-on-surface"
                    )}
                  >
                    <item.icon className="w-4 h-4 opacity-80" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { WaveGridBackground } from "@/components/ui/wave-grid-background";

export const metadata: Metadata = {
  title: "StayDrop · India · ₹ — Luxury Hotel Rate Intelligence",
  description:
    "Compare full-stay ₹ hotel rates including GST across Indian sources, paired with 4× daily IST post-booking price-drop monitoring.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Commissioner:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Spline+Sans+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-body selection:bg-primary selection:text-on-primary">
        <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
          <WaveGridBackground
            colorBase="#090A0C"
            colorHigh="#E8D5A9"
            gridSize={140}
            waveWidth={8.0}
            waveAmplitude={0.7}
          />
        </div>
        <div className="min-h-screen flex flex-col">{children}</div>
      </body>
    </html>
  );
}

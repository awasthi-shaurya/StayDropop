import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { BookingDetailsClient } from "@/components/BookingDetailsClient";
import { TRACKED_BOOKINGS } from "@/data/staydrop";

export function generateStaticParams() {
  return TRACKED_BOOKINGS.map((b) => ({ id: b.id }));
}

export default async function BookingDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const booking = TRACKED_BOOKINGS.find((b) => b.id === id);
  if (!booking) notFound();

  return (
    <>
      <AppHeader />
      <BookingDetailsClient booking={booking} />
      <AppFooter />
    </>
  );
}

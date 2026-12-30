import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { HotelDetailsClient } from "@/components/HotelDetailsClient";
import { HOTELS } from "@/data/staydrop";

export function generateStaticParams() {
  return HOTELS.map((h) => ({ slug: h.slug }));
}

export default async function HotelDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hotel = HOTELS.find((h) => h.slug === slug);
  if (!hotel) notFound();

  return (
    <>
      <AppHeader />
      <HotelDetailsClient hotel={hotel} />
      <AppFooter />
    </>
  );
}

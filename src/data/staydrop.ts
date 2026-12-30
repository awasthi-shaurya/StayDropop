export interface HotelSourceQuote {
  source: string;
  terms: string;
  totalInr: number;
  checkedIst: string;
  isPrimary?: boolean;
  isStale?: boolean;
  staleLabel?: string;
  href: string;
}

export interface HotelListing {
  slug: string;
  name: string;
  location: string;
  city: string;
  roomCategory: string;
  mealPlan: string;
  cancellationPolicy: string;
  freeCancellation: boolean;
  breakfastIncluded: boolean;
  payAtProperty: boolean;
  image: string;
  imageAlt: string;
  sourcesCompared: number;
  lowestFullStayInr: number;
  lowestSource: string;
  checkedIst: string;
  gstSlab: "5%" | "18%";
  stayDates: string;
  guestsLabel: string;
  equivalentQuotes: HotelSourceQuote[];
  differentTermQuotes: HotelSourceQuote[];
  failedSource?: {
    source: string;
    checkedIst: string;
    reason: string;
    nextRetryIst: string;
  };
}

export interface BookingSourceMatch {
  source: string;
  matchType: "Exact match" | "Comparable alternative" | "Not comparable";
  totalInr: number;
  note: string;
}

export interface IstCheckRecord {
  timestampIst: string;
  lowestExactSource: string;
  fullStayInr: number;
  varianceLabel: string;
  isDrop?: boolean;
}

export interface TrackedBooking {
  id: string;
  hotelSlug: string;
  hotelName: string;
  stayDates: string;
  nights: number;
  roomCategory: string;
  mealPlan: string;
  bookedSource: string;
  bookedInr: number;
  latestVerifiedInr: number | null;
  status: "Active" | "Paused" | "Completed";
  lastCheckIst: string;
  nextCheckIst: string;
  cancellationNote: string;
  dropInr?: number;
  savedInr?: number;
  isDelayed?: boolean;
  delayMessage?: string;
  latestMatches: BookingSourceMatch[];
  history: IstCheckRecord[];
}

export interface SavedSearch {
  id: string;
  title: string;
  subtitle: string;
  query: string;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export const HOTELS: HotelListing[] = [
  {
    slug: "taj-lake-palace-udaipur",
    name: "Taj Lake Palace, Udaipur",
    location: "Pichola, Udaipur, Rajasthan",
    city: "Udaipur",
    roomCategory: "Luxury Lake View Room",
    mealPlan: "Breakfast included",
    cancellationPolicy: "Free cancellation until 11 Jan",
    freeCancellation: true,
    breakfastIncluded: true,
    payAtProperty: false,
    image: "/images/hotel_udaipur_palace.jpg",
    imageAlt: "Taj Lake Palace, Udaipur at twilight",
    sourcesCompared: 4,
    lowestFullStayInr: 118400,
    lowestSource: "Hotel Direct (IHCL)",
    checkedIst: "12:00 IST",
    gstSlab: "18%",
    stayDates: "14–17 Jan 2027 (3 nights)",
    guestsLabel: "2 Adults, 1 Child (6y)",
    equivalentQuotes: [
      {
        source: "Hotel Direct (IHCL)",
        terms: "Breakfast · Free cancellation until 11 Jan",
        totalInr: 118400,
        checkedIst: "12:00 IST",
        isPrimary: true,
        href: "https://www.tajhotels.com",
      },
      {
        source: "MakeMyTrip",
        terms: "Breakfast · Free cancellation until 11 Jan",
        totalInr: 124900,
        checkedIst: "12:00 IST",
        href: "https://www.makemytrip.com",
      },
    ],
    differentTermQuotes: [
      {
        source: "Agoda",
        terms: "Room only (no breakfast) · Non-refundable",
        totalInr: 111200,
        checkedIst: "06:00 IST",
        isStale: true,
        staleLabel: "Stale quote (06:00 IST)",
        href: "https://www.agoda.com",
      },
    ],
    failedSource: {
      source: "Booking.com",
      checkedIst: "12:00 IST",
      reason: "Provider returned a timeout before tax breakdown could be verified.",
      nextRetryIst: "18:00 IST",
    },
  },
  {
    slug: "oberoi-udaivilas-udaipur",
    name: "The Oberoi Udaivilas, Udaipur",
    location: "Haridasji Ki Magri, Udaipur, Rajasthan",
    city: "Udaipur",
    roomCategory: "Premier Room",
    mealPlan: "Breakfast included",
    cancellationPolicy: "Free cancellation until 11 Jan",
    freeCancellation: true,
    breakfastIncluded: true,
    payAtProperty: true,
    image: "/images/hotel_jaipur_rambagh.jpg",
    imageAlt: "The Oberoi Udaivilas courtyard",
    sourcesCompared: 3,
    lowestFullStayInr: 136200,
    lowestSource: "MakeMyTrip",
    checkedIst: "12:00 IST",
    gstSlab: "18%",
    stayDates: "14–17 Jan 2027 (3 nights)",
    guestsLabel: "2 Adults, 1 Child (6y)",
    equivalentQuotes: [
      {
        source: "MakeMyTrip",
        terms: "Breakfast · Free cancellation until 11 Jan",
        totalInr: 136200,
        checkedIst: "12:00 IST",
        isPrimary: true,
        href: "https://www.makemytrip.com",
      },
      {
        source: "Hotel Direct (Oberoi)",
        terms: "Breakfast · Free cancellation until 11 Jan",
        totalInr: 141000,
        checkedIst: "12:00 IST",
        href: "https://www.oberoihotels.com",
      },
    ],
    differentTermQuotes: [
      {
        source: "Goibibo",
        terms: "Pay at property · Room only",
        totalInr: 129500,
        checkedIst: "12:00 IST",
        href: "https://www.goibibo.com",
      },
    ],
  },
  {
    slug: "oberoi-amarvilas-agra",
    name: "The Oberoi Amarvilas, Agra",
    location: "Taj East Gate Road, Agra, Uttar Pradesh",
    city: "Agra",
    roomCategory: "Premier Room with Balcony",
    mealPlan: "Breakfast included",
    cancellationPolicy: "Free cancellation until 19 Jan",
    freeCancellation: true,
    breakfastIncluded: true,
    payAtProperty: false,
    image: "/images/hotel_agra_amarvilas.jpg",
    imageAlt: "The Oberoi Amarvilas, Agra",
    sourcesCompared: 3,
    lowestFullStayInr: 96500,
    lowestSource: "Booking.com",
    checkedIst: "12:00 IST",
    gstSlab: "18%",
    stayDates: "22–24 Jan 2027 (2 nights)",
    guestsLabel: "2 Adults",
    equivalentQuotes: [
      {
        source: "Booking.com",
        terms: "Breakfast · Free cancellation until 19 Jan",
        totalInr: 96500,
        checkedIst: "12:00 IST",
        isPrimary: true,
        href: "https://www.booking.com",
      },
    ],
    differentTermQuotes: [],
  },
  {
    slug: "taj-exotica-goa",
    name: "Taj Exotica Resort & Spa, Goa",
    location: "Benaulim, South Goa",
    city: "Goa",
    roomCategory: "Garden Villa Room",
    mealPlan: "Breakfast included",
    cancellationPolicy: "Free cancellation until 14 Feb",
    freeCancellation: true,
    breakfastIncluded: true,
    payAtProperty: true,
    image: "/images/hotel_goa_coastal.jpg",
    imageAlt: "Taj Exotica Resort & Spa, Goa",
    sourcesCompared: 4,
    lowestFullStayInr: 78000,
    lowestSource: "Agoda",
    checkedIst: "12:00 IST",
    gstSlab: "18%",
    stayDates: "18–21 Feb 2027 (3 nights)",
    guestsLabel: "2 Adults",
    equivalentQuotes: [
      {
        source: "Agoda",
        terms: "Breakfast · Free cancellation until 14 Feb",
        totalInr: 78000,
        checkedIst: "12:00 IST",
        isPrimary: true,
        href: "https://www.agoda.com",
      },
    ],
    differentTermQuotes: [],
  },
];

export const TRACKED_BOOKINGS: TrackedBooking[] = [
  {
    id: "SD-IN-88412",
    hotelSlug: "taj-lake-palace-udaipur",
    hotelName: "Taj Lake Palace, Udaipur",
    stayDates: "14–17 Jan 2027",
    nights: 3,
    roomCategory: "Luxury Lake View Room",
    mealPlan: "Breakfast included",
    bookedSource: "MakeMyTrip",
    bookedInr: 128000,
    latestVerifiedInr: 118400,
    status: "Active",
    lastCheckIst: "12:00 IST",
    nextCheckIst: "18:00 IST",
    cancellationNote: "Free cancellation until 11 Jan 2027",
    dropInr: 9600,
    latestMatches: [
      {
        source: "Hotel Direct (IHCL)",
        matchType: "Exact match",
        totalInr: 118400,
        note: "Same room, breakfast, and free cancellation until 11 Jan.",
      },
      {
        source: "Goibibo",
        matchType: "Comparable alternative",
        totalInr: 121500,
        note: "Same room & breakfast; cancellation deadline is 10 Jan (1 day earlier).",
      },
      {
        source: "Agoda",
        matchType: "Not comparable",
        totalInr: 111200,
        note: "Excludes breakfast and is strictly non-refundable.",
      },
    ],
    history: [
      {
        timestampIst: "30 Dec 2026 · 12:00 IST",
        lowestExactSource: "Hotel Direct (IHCL)",
        fullStayInr: 118400,
        varianceLabel: "-₹9,600",
        isDrop: true,
      },
      {
        timestampIst: "30 Dec 2026 · 06:00 IST",
        lowestExactSource: "MakeMyTrip",
        fullStayInr: 127800,
        varianceLabel: "-₹200",
      },
      {
        timestampIst: "30 Dec 2026 · 00:00 IST",
        lowestExactSource: "MakeMyTrip",
        fullStayInr: 128000,
        varianceLabel: "₹0 (Baseline)",
      },
    ],
  },
  {
    id: "SD-IN-90145",
    hotelSlug: "oberoi-amarvilas-agra",
    hotelName: "The Oberoi Amarvilas, Agra",
    stayDates: "22–24 Jan 2027",
    nights: 2,
    roomCategory: "Premier Room with Balcony",
    mealPlan: "Breakfast included",
    bookedSource: "Booking.com",
    bookedInr: 96500,
    latestVerifiedInr: 96500,
    status: "Active",
    lastCheckIst: "12:00 IST",
    nextCheckIst: "18:00 IST",
    cancellationNote: "Free cancellation until 19 Jan 2027",
    isDelayed: true,
    delayMessage:
      "Booking.com timed out at 12:00 IST. Previous verified rate remains ₹96,500. Retrying at 18:00 IST.",
    latestMatches: [
      {
        source: "Booking.com",
        matchType: "Exact match",
        totalInr: 96500,
        note: "Last verified at 06:00 IST; 12:00 IST audit delayed.",
      },
    ],
    history: [
      {
        timestampIst: "30 Dec 2026 · 06:00 IST",
        lowestExactSource: "Booking.com",
        fullStayInr: 96500,
        varianceLabel: "₹0 (Baseline)",
      },
    ],
  },
  {
    id: "SD-IN-77309",
    hotelSlug: "taj-lake-palace-udaipur",
    hotelName: "Rambagh Palace, Jaipur",
    stayDates: "05–08 Feb 2027",
    nights: 3,
    roomCategory: "Palace Room",
    mealPlan: "Breakfast included",
    bookedSource: "Hotel Direct",
    bookedInr: 142800,
    latestVerifiedInr: null,
    status: "Paused",
    lastCheckIst: "Paused by user",
    nextCheckIst: "Paused",
    cancellationNote: "Free cancellation until 01 Feb 2027",
    latestMatches: [],
    history: [
      {
        timestampIst: "29 Dec 2026 · 18:00 IST",
        lowestExactSource: "Hotel Direct",
        fullStayInr: 142800,
        varianceLabel: "₹0 (Baseline)",
      },
    ],
  },
  {
    id: "SD-IN-64210",
    hotelSlug: "taj-exotica-goa",
    hotelName: "Taj Exotica Resort & Spa, Goa",
    stayDates: "12–15 Dec 2026",
    nights: 3,
    roomCategory: "Garden Villa Room",
    mealPlan: "Breakfast included",
    bookedSource: "Agoda",
    bookedInr: 84400,
    latestVerifiedInr: 78000,
    status: "Completed",
    lastCheckIst: "Stay completed",
    nextCheckIst: "Completed",
    cancellationNote: "Stay completed",
    savedInr: 6400,
    latestMatches: [
      {
        source: "Agoda",
        matchType: "Exact match",
        totalInr: 78000,
        note: "Final verified rate prior to check-in.",
      },
    ],
    history: [
      {
        timestampIst: "11 Dec 2026 · 18:00 IST",
        lowestExactSource: "Agoda",
        fullStayInr: 78000,
        varianceLabel: "-₹6,400",
        isDrop: true,
      },
    ],
  },
];

export const INITIAL_SAVED_SEARCHES: SavedSearch[] = [
  {
    id: "jaipur-heritage",
    title: "Jaipur Heritage Palaces · Breakfast",
    subtitle: "05–08 Feb 2027 · 2 Adults · From ₹1,42,800",
    query: "Jaipur",
  },
];

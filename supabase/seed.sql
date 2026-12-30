-- Seed public Indian hotel catalog & quotes for StayDrop

INSERT INTO public.hotels (
  slug, name, location, city, room_category, meal_plan, cancellation_policy,
  free_cancellation, breakfast_included, pay_at_property, image, image_alt,
  sources_compared, lowest_full_stay_inr, lowest_source, checked_ist, gst_slab,
  stay_dates, guests_label, failed_source
) VALUES
(
  'taj-lake-palace-udaipur',
  'Taj Lake Palace, Udaipur',
  'Pichola, Udaipur, Rajasthan',
  'Udaipur',
  'Luxury Lake View Room',
  'Breakfast included',
  'Free cancellation until 11 Jan',
  TRUE, TRUE, FALSE,
  '/images/hotel_udaipur_palace.jpg',
  'Taj Lake Palace, Udaipur at twilight',
  4, 118400, 'Hotel Direct (IHCL)', '12:00 IST', '18%',
  '14–17 Jan 2027 (3 nights)', '2 Adults, 1 Child (6y)',
  '{"source":"Booking.com","checkedIst":"12:00 IST","reason":"Provider returned a timeout before tax breakdown could be verified.","nextRetryIst":"18:00 IST"}'::jsonb
),
(
  'oberoi-udaivilas-udaipur',
  'The Oberoi Udaivilas, Udaipur',
  'Haridasji Ki Magri, Udaipur, Rajasthan',
  'Udaipur',
  'Premier Room',
  'Breakfast included',
  'Free cancellation until 11 Jan',
  TRUE, TRUE, TRUE,
  '/images/hotel_jaipur_rambagh.jpg',
  'The Oberoi Udaivilas courtyard',
  3, 136200, 'MakeMyTrip', '12:00 IST', '18%',
  '14–17 Jan 2027 (3 nights)', '2 Adults, 1 Child (6y)',
  NULL
),
(
  'oberoi-amarvilas-agra',
  'The Oberoi Amarvilas, Agra',
  'Taj East Gate Road, Agra, Uttar Pradesh',
  'Agra',
  'Premier Room with Balcony',
  'Breakfast included',
  'Free cancellation until 19 Jan',
  TRUE, TRUE, FALSE,
  '/images/hotel_agra_amarvilas.jpg',
  'The Oberoi Amarvilas, Agra',
  3, 96500, 'Booking.com', '12:00 IST', '18%',
  '22–24 Jan 2027 (2 nights)', '2 Adults',
  NULL
),
(
  'taj-exotica-goa',
  'Taj Exotica Resort & Spa, Goa',
  'Benaulim, South Goa',
  'Goa',
  'Garden Villa Room',
  'Breakfast included',
  'Free cancellation until 14 Feb',
  TRUE, TRUE, TRUE,
  '/images/hotel_goa_coastal.jpg',
  'Taj Exotica Resort & Spa, Goa',
  4, 78000, 'Agoda', '12:00 IST', '18%',
  '18–21 Feb 2027 (3 nights)', '2 Adults',
  NULL
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.hotel_quotes (hotel_slug, quote_group, source, terms, total_inr, checked_ist, is_primary, is_stale, stale_label, href)
VALUES
('taj-lake-palace-udaipur', 'equivalent', 'Hotel Direct (IHCL)', 'Breakfast · Free cancellation until 11 Jan', 118400, '12:00 IST', TRUE, FALSE, NULL, 'https://www.tajhotels.com'),
('taj-lake-palace-udaipur', 'equivalent', 'MakeMyTrip', 'Breakfast · Free cancellation until 11 Jan', 124900, '12:00 IST', FALSE, FALSE, NULL, 'https://www.makemytrip.com'),
('taj-lake-palace-udaipur', 'different_terms', 'Agoda', 'Room only (no breakfast) · Non-refundable', 111200, '06:00 IST', FALSE, TRUE, 'Stale quote (06:00 IST)', 'https://www.agoda.com'),
('oberoi-udaivilas-udaipur', 'equivalent', 'MakeMyTrip', 'Breakfast · Free cancellation until 11 Jan', 136200, '12:00 IST', TRUE, FALSE, NULL, 'https://www.makemytrip.com'),
('oberoi-udaivilas-udaipur', 'equivalent', 'Hotel Direct (Oberoi)', 'Breakfast · Free cancellation until 11 Jan', 141000, '12:00 IST', FALSE, FALSE, NULL, 'https://www.oberoihotels.com'),
('oberoi-udaivilas-udaipur', 'different_terms', 'Goibibo', 'Pay at property · Room only', 129500, '12:00 IST', FALSE, FALSE, NULL, 'https://www.goibibo.com'),
('oberoi-amarvilas-agra', 'equivalent', 'Booking.com', 'Breakfast · Free cancellation until 19 Jan', 96500, '12:00 IST', TRUE, FALSE, NULL, 'https://www.booking.com'),
('taj-exotica-goa', 'equivalent', 'Agoda', 'Breakfast · Free cancellation until 14 Feb', 78000, '12:00 IST', TRUE, FALSE, NULL, 'https://www.agoda.com');

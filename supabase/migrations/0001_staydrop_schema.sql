-- StayDrop (India · ₹) — Canonical Supabase PostgreSQL Schema & RLS
-- Aligned with StayDrop_TRD_Reconciled_v1.1 (Sections 6 & 13)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Profiles (1:1 with auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  is_under_18 BOOLEAN NOT NULL DEFAULT FALSE,
  guardian_email TEXT,
  guardian_consent BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Column-level restriction: users cannot update age/guardian/consent fields
REVOKE UPDATE ON public.profiles FROM authenticated, anon;
GRANT UPDATE (full_name, email, updated_at) ON public.profiles TO authenticated;

-- Trigger defense-in-depth on profiles
CREATE OR REPLACE FUNCTION public.guard_profile_columns()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.role() IN ('authenticated', 'anon') THEN
    IF TG_OP = 'INSERT' THEN
      NEW.guardian_consent := FALSE;
    ELSIF TG_OP = 'UPDATE' THEN
      IF NEW.is_under_18 IS DISTINCT FROM OLD.is_under_18
         OR NEW.guardian_email IS DISTINCT FROM OLD.guardian_email
         OR NEW.guardian_consent IS DISTINCT FROM OLD.guardian_consent THEN
        RAISE EXCEPTION 'Insufficient privilege to modify age or guardian consent fields'
          USING ERRCODE = '42501';
      END IF;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_guard_profile_columns ON public.profiles;
CREATE TRIGGER trg_guard_profile_columns
  BEFORE INSERT OR UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.guard_profile_columns();

-- 2. Notification Preferences
CREATE TABLE IF NOT EXISTS public.notification_preferences (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  in_app_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  whatsapp_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  whatsapp_phone TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.notification_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notification preferences"
  ON public.notification_preferences FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own notification preferences"
  ON public.notification_preferences FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own notification preferences"
  ON public.notification_preferences FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Auto-provision profile + notification_preferences on auth.users insert.
-- Sign-up may record is_under_18 and guardian_email, but guardian_consent is ALWAYS FALSE
-- until a verified server-side consent flow completes.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, is_under_18, guardian_email, guardian_consent)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.email,
    COALESCE((NEW.raw_user_meta_data->>'is_under_18')::boolean, FALSE),
    NULLIF(TRIM(COALESCE(NEW.raw_user_meta_data->>'guardian_email', '')), ''),
    FALSE
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.notification_preferences (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 3. Public Hotel Catalog & Normalized Quotes (guest-readable)
CREATE TABLE IF NOT EXISTS public.hotels (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  city TEXT NOT NULL,
  room_category TEXT NOT NULL,
  meal_plan TEXT NOT NULL,
  cancellation_policy TEXT NOT NULL,
  free_cancellation BOOLEAN NOT NULL DEFAULT TRUE,
  breakfast_included BOOLEAN NOT NULL DEFAULT TRUE,
  pay_at_property BOOLEAN NOT NULL DEFAULT FALSE,
  image TEXT NOT NULL,
  image_alt TEXT NOT NULL,
  sources_compared INTEGER NOT NULL DEFAULT 1,
  lowest_full_stay_inr NUMERIC(12, 2) NOT NULL,
  lowest_source TEXT NOT NULL,
  checked_ist TEXT NOT NULL,
  gst_slab TEXT NOT NULL DEFAULT '18%',
  stay_dates TEXT NOT NULL,
  guests_label TEXT NOT NULL,
  failed_source JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.hotels ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Hotels are publicly readable"
  ON public.hotels FOR SELECT
  USING (TRUE);

CREATE TABLE IF NOT EXISTS public.hotel_quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hotel_slug TEXT NOT NULL REFERENCES public.hotels(slug) ON DELETE CASCADE,
  quote_group TEXT NOT NULL CHECK (quote_group IN ('equivalent', 'different_terms')),
  source TEXT NOT NULL,
  terms TEXT NOT NULL,
  total_inr NUMERIC(12, 2) NOT NULL,
  checked_ist TEXT NOT NULL,
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  is_stale BOOLEAN NOT NULL DEFAULT FALSE,
  stale_label TEXT,
  href TEXT NOT NULL
);

ALTER TABLE public.hotel_quotes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Hotel quotes are publicly readable"
  ON public.hotel_quotes FOR SELECT
  USING (TRUE);

-- 4. Saved Hotels & Saved Searches (authenticated user-owned)
CREATE TABLE IF NOT EXISTS public.saved_hotels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  hotel_slug TEXT NOT NULL REFERENCES public.hotels(slug) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, hotel_slug)
);

ALTER TABLE public.saved_hotels ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own saved hotels"
  ON public.saved_hotels FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.saved_searches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  query TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.saved_searches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own saved searches"
  ON public.saved_searches FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 5. Tracked Bookings & IST Price History
-- Unknown cancellation_fee_inr is NULL (real 0 is 0).
-- New bookings have NULL latest_verified_inr until the first server check.
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_code TEXT NOT NULL,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  hotel_slug TEXT NOT NULL,
  hotel_name TEXT NOT NULL,
  stay_dates TEXT NOT NULL,
  checkin_date DATE NOT NULL,
  checkout_date DATE NOT NULL,
  nights INTEGER NOT NULL DEFAULT 1,
  room_category TEXT NOT NULL,
  meal_plan TEXT NOT NULL,
  booked_source TEXT NOT NULL,
  booked_inr NUMERIC(12, 2) NOT NULL,
  latest_verified_inr NUMERIC(12, 2),
  cancellation_fee_inr NUMERIC(12, 2),
  cancellation_note TEXT,
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Paused', 'Completed')),
  last_check_ist TEXT NOT NULL DEFAULT 'Pending 18:00 IST',
  next_check_ist TEXT NOT NULL DEFAULT '18:00 IST',
  drop_inr NUMERIC(12, 2),
  saved_inr NUMERIC(12, 2),
  is_delayed BOOLEAN NOT NULL DEFAULT FALSE,
  delay_message TEXT,
  document_path TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_booking_dates CHECK (checkout_date > checkin_date)
);

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own bookings"
  ON public.bookings FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Column-level restriction: users cannot directly update server-owned price/saving/status fields
REVOKE UPDATE ON public.bookings FROM authenticated, anon;
GRANT UPDATE (
  hotel_name,
  stay_dates,
  checkin_date,
  checkout_date,
  nights,
  room_category,
  meal_plan,
  booked_source,
  booked_inr,
  cancellation_fee_inr,
  cancellation_note,
  status,
  document_path,
  updated_at
) ON public.bookings TO authenticated;

-- Trigger defense-in-depth on bookings: protect server-owned fields on INSERT & UPDATE
CREATE OR REPLACE FUNCTION public.guard_booking_server_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.role() IN ('authenticated', 'anon') THEN
    IF TG_OP = 'INSERT' THEN
      NEW.latest_verified_inr := NULL;
      NEW.drop_inr := NULL;
      NEW.saved_inr := NULL;
      NEW.last_check_ist := 'Pending 18:00 IST';
      NEW.next_check_ist := '18:00 IST';
      NEW.is_delayed := FALSE;
      NEW.delay_message := NULL;
    ELSIF TG_OP = 'UPDATE' THEN
      IF NEW.latest_verified_inr IS DISTINCT FROM OLD.latest_verified_inr
         OR NEW.drop_inr IS DISTINCT FROM OLD.drop_inr
         OR NEW.saved_inr IS DISTINCT FROM OLD.saved_inr
         OR NEW.last_check_ist IS DISTINCT FROM OLD.last_check_ist
         OR NEW.next_check_ist IS DISTINCT FROM OLD.next_check_ist
         OR NEW.is_delayed IS DISTINCT FROM OLD.is_delayed
         OR NEW.delay_message IS DISTINCT FROM OLD.delay_message THEN
        RAISE EXCEPTION 'Insufficient privilege to modify server-owned booking fields'
          USING ERRCODE = '42501';
      END IF;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_guard_booking_server_fields ON public.bookings;
CREATE TRIGGER trg_guard_booking_server_fields
  BEFORE INSERT OR UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.guard_booking_server_fields();

-- Price Checks: users can ONLY read their own; only service_role writes them
CREATE TABLE IF NOT EXISTS public.booking_price_checks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  timestamp_ist TEXT NOT NULL,
  lowest_exact_source TEXT NOT NULL,
  full_stay_inr NUMERIC(12, 2) NOT NULL,
  variance_label TEXT NOT NULL,
  is_drop BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.booking_price_checks ENABLE ROW LEVEL SECURITY;

REVOKE INSERT, UPDATE, DELETE ON public.booking_price_checks FROM authenticated, anon;

CREATE POLICY "Users can read own booking price checks"
  ON public.booking_price_checks FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- 6. Price-Drop Alerts: users can ONLY read and mark is_read; only service_role writes/deletes
CREATE TABLE IF NOT EXISTS public.alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
  booking_code TEXT NOT NULL,
  hotel_name TEXT NOT NULL,
  hotel_slug TEXT NOT NULL,
  original_source TEXT NOT NULL,
  new_source TEXT NOT NULL,
  original_inr NUMERIC(12, 2) NOT NULL,
  new_inr NUMERIC(12, 2) NOT NULL,
  gross_saving_inr NUMERIC(12, 2) NOT NULL,
  cancellation_fee_inr NUMERIC(12, 2),
  checked_ist TEXT NOT NULL,
  term_note TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;

REVOKE INSERT, UPDATE, DELETE ON public.alerts FROM authenticated, anon;
GRANT UPDATE (is_read) ON public.alerts TO authenticated;

CREATE POLICY "Users can read own alerts"
  ON public.alerts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can mark own alerts read"
  ON public.alerts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.guard_alert_updates()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.role() IN ('authenticated', 'anon') THEN
    IF NEW.user_id IS DISTINCT FROM OLD.user_id
       OR NEW.booking_id IS DISTINCT FROM OLD.booking_id
       OR NEW.booking_code IS DISTINCT FROM OLD.booking_code
       OR NEW.hotel_name IS DISTINCT FROM OLD.hotel_name
       OR NEW.hotel_slug IS DISTINCT FROM OLD.hotel_slug
       OR NEW.original_source IS DISTINCT FROM OLD.original_source
       OR NEW.new_source IS DISTINCT FROM OLD.new_source
       OR NEW.original_inr IS DISTINCT FROM OLD.original_inr
       OR NEW.new_inr IS DISTINCT FROM OLD.new_inr
       OR NEW.gross_saving_inr IS DISTINCT FROM OLD.gross_saving_inr
       OR NEW.cancellation_fee_inr IS DISTINCT FROM OLD.cancellation_fee_inr
       OR NEW.checked_ist IS DISTINCT FROM OLD.checked_ist
       OR NEW.term_note IS DISTINCT FROM OLD.term_note THEN
      RAISE EXCEPTION 'Users may only update is_read on alerts'
        USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_guard_alert_updates ON public.alerts;
CREATE TRIGGER trg_guard_alert_updates
  BEFORE UPDATE ON public.alerts
  FOR EACH ROW EXECUTE FUNCTION public.guard_alert_updates();

-- 7. Private Storage Bucket for Booking Confirmation PDFs
INSERT INTO storage.buckets (id, name, public)
VALUES ('booking-documents', 'booking-documents', FALSE)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Users upload own booking documents"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'booking-documents'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users read own booking documents"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'booking-documents'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users delete own booking documents"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'booking-documents'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

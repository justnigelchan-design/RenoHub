-- ============================================================
-- RenoHub Database Schema
-- Run this in: Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- ── Extensions ──────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── Tables ──────────────────────────────────────────────────

-- User profiles (mirrors auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id          UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email       TEXT NOT NULL,
  name        TEXT,
  phone       TEXT,
  role        TEXT NOT NULL DEFAULT 'homeowner'
                CHECK (role IN ('homeowner', 'id', 'admin')),
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Interior Designer profiles
CREATE TABLE IF NOT EXISTS id_profiles (
  id                  UUID REFERENCES profiles(id) ON DELETE CASCADE PRIMARY KEY,
  company_name        TEXT NOT NULL,
  uen                 TEXT NOT NULL UNIQUE,
  years_experience    INTEGER DEFAULT 0,
  projects_completed  INTEGER DEFAULT 0,
  rating              DECIMAL(3,2) DEFAULT 0,
  review_count        INTEGER DEFAULT 0,
  specialties         TEXT[]  DEFAULT '{}',
  certifications      TEXT[]  DEFAULT '{}',
  portfolio_urls      TEXT[]  DEFAULT '{}',
  bio                 TEXT,
  status              TEXT NOT NULL DEFAULT 'pending'
                        CHECK (status IN ('pending', 'approved', 'suspended')),
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

-- Renovation requests
CREATE TABLE IF NOT EXISTS renovation_requests (
  id                    UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  anonymous_id          TEXT UNIQUE,
  homeowner_id          UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  partner_id            UUID REFERENCES profiles(id),
  property_type         TEXT NOT NULL
                          CHECK (property_type IN ('HDB','Condo','Landed','Commercial')),
  property_size         INTEGER NOT NULL,
  budget_min            INTEGER NOT NULL,
  budget_max            INTEGER NOT NULL,
  preferred_styles      TEXT[] DEFAULT '{}',
  renovation_scope      TEXT[] DEFAULT '{}',
  timeline              TEXT NOT NULL,
  special_requirements  TEXT,
  floor_plan_urls       TEXT[] DEFAULT '{}',
  status                TEXT NOT NULL DEFAULT 'active'
                          CHECK (status IN ('draft','active','shortlisted','accepted','completed','closed')),
  created_at            TIMESTAMPTZ DEFAULT NOW(),
  updated_at            TIMESTAMPTZ DEFAULT NOW()
);

-- Quotes
CREATE TABLE IF NOT EXISTS quotes (
  id                    UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  request_id            UUID REFERENCES renovation_requests(id) ON DELETE CASCADE NOT NULL,
  id_profile_id         UUID REFERENCES id_profiles(id) ON DELETE CASCADE NOT NULL,
  total_price           INTEGER NOT NULL,
  timeline_weeks        INTEGER NOT NULL,
  warranty_months       INTEGER NOT NULL DEFAULT 24,
  design_style          TEXT NOT NULL,
  concept_description   TEXT NOT NULL,
  included_works        TEXT[] DEFAULT '{}',
  exclusions            TEXT[] DEFAULT '{}',
  moodboard_urls        TEXT[] DEFAULT '{}',
  status                TEXT NOT NULL DEFAULT 'submitted'
                          CHECK (status IN ('submitted','shortlisted','accepted','rejected')),
  homeowner_note        TEXT,
  partner_note          TEXT,
  submitted_at          TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(request_id, id_profile_id)
);

-- Quote package breakdown
CREATE TABLE IF NOT EXISTS quote_packages (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  quote_id    UUID REFERENCES quotes(id) ON DELETE CASCADE NOT NULL,
  category    TEXT NOT NULL,
  items       TEXT[] DEFAULT '{}',
  price       INTEGER NOT NULL
);

-- Chat messages
CREATE TABLE IF NOT EXISTS chat_messages (
  id           UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  request_id   UUID REFERENCES renovation_requests(id) ON DELETE CASCADE NOT NULL,
  sender_id    UUID REFERENCES profiles(id) NOT NULL,
  sender_type  TEXT NOT NULL CHECK (sender_type IN ('homeowner','partner','id','system')),
  sender_alias TEXT NOT NULL,
  content      TEXT NOT NULL,
  flagged      BOOLEAN DEFAULT FALSE,
  flag_reason  TEXT,
  is_system    BOOLEAN DEFAULT FALSE,
  sent_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Partner invitations
CREATE TABLE IF NOT EXISTS partner_invites (
  id           UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  request_id   UUID REFERENCES renovation_requests(id) ON DELETE CASCADE NOT NULL,
  invited_by   UUID REFERENCES profiles(id) NOT NULL,
  partner_email TEXT NOT NULL,
  status       TEXT DEFAULT 'pending' CHECK (status IN ('pending','accepted','expired')),
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Notifications
CREATE TABLE IF NOT EXISTS notifications (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id     UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  type        TEXT NOT NULL,
  title       TEXT NOT NULL,
  body        TEXT NOT NULL,
  read        BOOLEAN DEFAULT FALSE,
  link_to     TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── Functions & Triggers ─────────────────────────────────────

-- Auto-generate anonymous_id for new requests
CREATE OR REPLACE FUNCTION set_anonymous_id()
RETURNS TRIGGER AS $$
DECLARE
  seq INTEGER;
BEGIN
  SELECT COUNT(*) + 1 INTO seq
  FROM renovation_requests
  WHERE DATE_PART('year', created_at) = DATE_PART('year', NOW());

  NEW.anonymous_id := 'RQ-' || TO_CHAR(NOW(), 'YYYY') || '-' || LPAD(seq::TEXT, 4, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER trigger_set_anonymous_id
BEFORE INSERT ON renovation_requests
FOR EACH ROW WHEN (NEW.anonymous_id IS NULL)
EXECUTE FUNCTION set_anonymous_id();

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER trigger_requests_updated_at
BEFORE UPDATE ON renovation_requests
FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-create profile when a new user signs up
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'role', 'homeowner')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ── Row Level Security ────────────────────────────────────────

ALTER TABLE profiles             ENABLE ROW LEVEL SECURITY;
ALTER TABLE id_profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE renovation_requests  ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes               ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_packages       ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages        ENABLE ROW LEVEL SECURITY;
ALTER TABLE partner_invites      ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications        ENABLE ROW LEVEL SECURITY;

-- profiles
CREATE POLICY "Own profile" ON profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "IDs visible to approved IDs" ON profiles FOR SELECT USING (
  role = 'id' AND EXISTS (SELECT 1 FROM id_profiles WHERE id = auth.uid() AND status = 'approved')
);

-- id_profiles: public read of approved profiles
CREATE POLICY "Approved ID profiles are public" ON id_profiles
  FOR SELECT USING (status = 'approved');
CREATE POLICY "IDs manage own profile" ON id_profiles
  FOR ALL USING (id = auth.uid());

-- renovation_requests
CREATE POLICY "Homeowners see own requests" ON renovation_requests
  FOR SELECT USING (homeowner_id = auth.uid() OR partner_id = auth.uid());
CREATE POLICY "Approved IDs see active requests" ON renovation_requests
  FOR SELECT USING (
    status = 'active'
    AND EXISTS (SELECT 1 FROM id_profiles WHERE id = auth.uid() AND status = 'approved')
  );
CREATE POLICY "Homeowners insert requests" ON renovation_requests
  FOR INSERT WITH CHECK (homeowner_id = auth.uid());
CREATE POLICY "Homeowners update own requests" ON renovation_requests
  FOR UPDATE USING (homeowner_id = auth.uid());

-- quotes
CREATE POLICY "IDs see own quotes" ON quotes
  FOR SELECT USING (id_profile_id = auth.uid());
CREATE POLICY "Homeowners see quotes for their requests" ON quotes
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM renovation_requests r
      WHERE r.id = request_id AND (r.homeowner_id = auth.uid() OR r.partner_id = auth.uid())
    )
  );
CREATE POLICY "Approved IDs submit quotes" ON quotes
  FOR INSERT WITH CHECK (
    id_profile_id = auth.uid()
    AND EXISTS (SELECT 1 FROM id_profiles WHERE id = auth.uid() AND status = 'approved')
  );
CREATE POLICY "Homeowners update quote notes/status" ON quotes
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM renovation_requests r
      WHERE r.id = request_id AND (r.homeowner_id = auth.uid() OR r.partner_id = auth.uid())
    )
  );
CREATE POLICY "IDs update own quotes" ON quotes
  FOR UPDATE USING (id_profile_id = auth.uid());

-- quote_packages
CREATE POLICY "Readable with quote" ON quote_packages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM quotes q
      WHERE q.id = quote_id AND (
        q.id_profile_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM renovation_requests r
          WHERE r.id = q.request_id AND (r.homeowner_id = auth.uid() OR r.partner_id = auth.uid())
        )
      )
    )
  );
CREATE POLICY "IDs insert packages" ON quote_packages
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM quotes q WHERE q.id = quote_id AND q.id_profile_id = auth.uid())
  );

-- chat_messages: only participants (homeowner, partner, shortlisted IDs)
CREATE POLICY "Participants read messages" ON chat_messages
  FOR SELECT USING (
    sender_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM renovation_requests r WHERE r.id = request_id AND (
        r.homeowner_id = auth.uid() OR r.partner_id = auth.uid()
      )
    ) OR
    EXISTS (
      SELECT 1 FROM quotes q
      WHERE q.request_id = request_id
        AND q.id_profile_id = auth.uid()
        AND q.status IN ('shortlisted','accepted')
    )
  );
CREATE POLICY "Participants send messages" ON chat_messages
  FOR INSERT WITH CHECK (sender_id = auth.uid());

-- notifications
CREATE POLICY "Own notifications" ON notifications FOR ALL USING (user_id = auth.uid());

-- partner_invites
CREATE POLICY "Homeowners see own invites" ON partner_invites
  FOR SELECT USING (invited_by = auth.uid());
CREATE POLICY "Homeowners create invites" ON partner_invites
  FOR INSERT WITH CHECK (invited_by = auth.uid());

-- ── Enable Realtime for chat ──────────────────────────────────
ALTER PUBLICATION supabase_realtime ADD TABLE chat_messages;
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;

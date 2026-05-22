-- ============================================================
-- RenoHub Storage Buckets
-- Run this in: Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- Create buckets
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('floor-plans', 'floor-plans', false),
  ('moodboards',  'moodboards',  false),
  ('portfolios',  'portfolios',  true)
ON CONFLICT (id) DO NOTHING;

-- Floor plans: only the homeowner can upload; homeowner + approved IDs can read
CREATE POLICY "Homeowners upload floor plans" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'floor-plans' AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Homeowners read own floor plans" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'floor-plans' AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Approved IDs read floor plans" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'floor-plans'
    AND EXISTS (SELECT 1 FROM public.id_profiles WHERE id = auth.uid() AND status = 'approved')
  );

-- Moodboards: IDs upload their own; homeowners can read
CREATE POLICY "IDs upload moodboards" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'moodboards' AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Anyone reads moodboards" ON storage.objects
  FOR SELECT USING (bucket_id = 'moodboards' AND auth.role() = 'authenticated');

-- Portfolios: public read, IDs upload own
CREATE POLICY "IDs upload portfolios" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'portfolios' AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Public reads portfolios" ON storage.objects
  FOR SELECT USING (bucket_id = 'portfolios');

-- Create reports table
CREATE TABLE public.reports (
  id BIGSERIAL PRIMARY KEY,
  dorm_block VARCHAR(255) NOT NULL,
  incident_date DATE NOT NULL,
  description TEXT NOT NULL,
  code_word VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'new' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on code_word for fast lookups
CREATE INDEX idx_reports_code_word ON public.reports(code_word);

-- Enable Row Level Security (RLS)
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

-- Policy 1: Allow anonymous users (public) to INSERT reports
CREATE POLICY "Allow public to insert reports"
  ON public.reports
  FOR INSERT
  WITH CHECK (true);

-- Policy 2: Allow authenticated users (staff) to SELECT all reports
CREATE POLICY "Allow authenticated users to select reports"
  ON public.reports
  FOR SELECT
  USING (auth.role() = 'authenticated');

-- Policy 3: Allow authenticated users (staff) to UPDATE reports
CREATE POLICY "Allow authenticated users to update reports"
  ON public.reports
  FOR UPDATE
  USING (auth.role() = 'authenticated');

-- Allow public users to SELECT only their own report by code_word
-- (This is handled in the application layer for better UX)

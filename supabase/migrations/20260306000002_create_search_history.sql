-- Create search_history table
CREATE TABLE IF NOT EXISTS public.search_history (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  query text NOT NULL,
  language text NOT NULL DEFAULT 'es',
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Enable RLS
ALTER TABLE public.search_history ENABLE ROW LEVEL SECURITY;

-- Users can only see their own history
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'search_history' AND policyname = 'Users can view own search history'
  ) THEN
    CREATE POLICY "Users can view own search history"
      ON public.search_history FOR SELECT
      USING (auth.uid() = user_id);
  END IF;
END $$;

-- Users can insert their own history
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'search_history' AND policyname = 'Users can insert own search history'
  ) THEN
    CREATE POLICY "Users can insert own search history"
      ON public.search_history FOR INSERT
      WITH CHECK (auth.uid() = user_id);
  END IF;
END $$;

-- Users can delete their own history
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'search_history' AND policyname = 'Users can delete own search history'
  ) THEN
    CREATE POLICY "Users can delete own search history"
      ON public.search_history FOR DELETE
      USING (auth.uid() = user_id);
  END IF;
END $$;

-- Index for fast user-specific queries
CREATE INDEX IF NOT EXISTS search_history_user_id_created_at_idx
  ON public.search_history (user_id, created_at DESC);

CREATE TABLE public.profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_alias text CHECK (display_alias IS NULL OR char_length(display_alias) <= 40),
  language text NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hinglish')),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "MindBridge owners manage their profile" ON public.profiles FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE TABLE public.threads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT 'A new conversation' CHECK (char_length(title) <= 120),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX threads_user_updated_idx ON public.threads (user_id, updated_at DESC);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.threads TO authenticated;
GRANT ALL ON public.threads TO service_role;
ALTER TABLE public.threads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "MindBridge owners manage their threads" ON public.threads FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE TABLE public.messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  thread_id uuid NOT NULL REFERENCES public.threads(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('user', 'assistant')),
  content text NOT NULL CHECK (char_length(content) <= 12000),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX messages_thread_created_idx ON public.messages (thread_id, created_at, id);
CREATE INDEX messages_user_idx ON public.messages (user_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.messages TO authenticated;
GRANT ALL ON public.messages TO service_role;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "MindBridge owners read their messages" ON public.messages FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "MindBridge owners add messages to their threads" ON public.messages FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.threads t WHERE t.id = thread_id AND t.user_id = auth.uid()));
CREATE POLICY "MindBridge owners edit their messages" ON public.messages FOR UPDATE TO authenticated USING (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.threads t WHERE t.id = thread_id AND t.user_id = auth.uid())) WITH CHECK (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.threads t WHERE t.id = thread_id AND t.user_id = auth.uid()));
CREATE POLICY "MindBridge owners delete their messages" ON public.messages FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE TABLE public.mood_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  mood smallint NOT NULL CHECK (mood BETWEEN 1 AND 5),
  sleep_hours numeric(4,1) CHECK (sleep_hours IS NULL OR sleep_hours BETWEEN 0 AND 24),
  trigger_note text CHECK (trigger_note IS NULL OR char_length(trigger_note) <= 2000),
  duration_note text CHECK (duration_note IS NULL OR char_length(duration_note) <= 120),
  occurred_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX mood_logs_user_occurred_idx ON public.mood_logs (user_id, occurred_at DESC);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.mood_logs TO authenticated;
GRANT ALL ON public.mood_logs TO service_role;
ALTER TABLE public.mood_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "MindBridge owners manage their mood logs" ON public.mood_logs FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE TABLE public.memory_facts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  fact text NOT NULL CHECK (char_length(fact) BETWEEN 1 AND 500),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX memory_facts_user_created_idx ON public.memory_facts (user_id, created_at DESC);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.memory_facts TO authenticated;
GRANT ALL ON public.memory_facts TO service_role;
ALTER TABLE public.memory_facts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "MindBridge owners manage their memory facts" ON public.memory_facts FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE TABLE public.guardian_consents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  policy_version text NOT NULL CHECK (char_length(policy_version) <= 40),
  confirmed_by_guardian boolean NOT NULL CHECK (confirmed_by_guardian = true),
  consented_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX guardian_consents_user_idx ON public.guardian_consents (user_id, consented_at DESC);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.guardian_consents TO authenticated;
GRANT ALL ON public.guardian_consents TO service_role;
ALTER TABLE public.guardian_consents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "MindBridge owners read their consent record" ON public.guardian_consents FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "MindBridge owners record guardian permission" ON public.guardian_consents FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id AND confirmed_by_guardian = true);

CREATE OR REPLACE FUNCTION public.create_mindbridge_profile()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id) VALUES (NEW.id) ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.create_mindbridge_profile() FROM PUBLIC;
CREATE TRIGGER mindbridge_create_profile_after_signup
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.create_mindbridge_profile();
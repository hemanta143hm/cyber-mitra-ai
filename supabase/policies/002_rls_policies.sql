-- Cyber Mitra AI - Row Level Security (RLS) Policies

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.support_cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.voice_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_case_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.security_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scan_history ENABLE ROW LEVEL SECURITY;

-- Helper function: Check if current user is an active admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users WHERE id = auth.uid()
  );
$$;

-- Users: own profile read/update
CREATE POLICY "Users read own profile" ON public.users
  FOR SELECT USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- Support Cases: users see own cases; admins see all
CREATE POLICY "Users read own cases" ON public.support_cases
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Users create own cases" ON public.support_cases
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins update cases" ON public.support_cases
  FOR UPDATE USING (public.is_admin());

-- Case Messages
CREATE POLICY "Read case messages" ON public.case_messages
  FOR SELECT USING (
    public.is_admin() OR EXISTS (
      SELECT 1 FROM public.support_cases c WHERE c.id = case_id AND c.user_id = auth.uid()
    )
  );

CREATE POLICY "Insert case messages" ON public.case_messages
  FOR INSERT WITH CHECK (
    public.is_admin() OR EXISTS (
      SELECT 1 FROM public.support_cases c WHERE c.id = case_id AND c.user_id = auth.uid()
    )
  );

-- Evidence & Voice Reports
CREATE POLICY "Read own evidence" ON public.case_evidence
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Insert own evidence" ON public.case_evidence
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Read own voice reports" ON public.voice_reports
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Insert own voice reports" ON public.voice_reports
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Scan History & Notifications
CREATE POLICY "Read own scans" ON public.scan_history
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Insert own scans" ON public.scan_history
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Read own notifications" ON public.notifications
  FOR SELECT USING (auth.uid() = user_id);

-- Admin-only tables
CREATE POLICY "Admin only email logs" ON public.email_logs
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admin only security logs" ON public.security_logs
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admin only audit logs" ON public.admin_audit_logs
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admin only ai analysis" ON public.ai_case_analysis
  FOR SELECT USING (
    public.is_admin() OR EXISTS (
      SELECT 1 FROM public.support_cases c WHERE c.id = case_id AND c.user_id = auth.uid()
    )
  );

-- Private Storage Policies
CREATE POLICY "Users upload own evidence" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id IN ('case-evidence', 'voice-reports', 'profile-files') AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users or admins read private files" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id IN ('case-evidence', 'voice-reports', 'profile-files') AND ((storage.foldername(name))[1] = auth.uid()::text OR public.is_admin()));

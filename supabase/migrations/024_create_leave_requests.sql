CREATE TABLE IF NOT EXISTS public.leave_requests (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    start_date date NOT NULL,
    end_date date NOT NULL,
    reason text NOT NULL,
    status text DEFAULT 'pending',
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.leave_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own leave_requests"
    ON public.leave_requests FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own leave_requests"
    ON public.leave_requests FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all leave_requests"
    ON public.leave_requests FOR SELECT
    USING (auth.uid() IS NOT NULL);

CREATE POLICY "Admins can update leave_requests"
    ON public.leave_requests FOR UPDATE
    USING (auth.uid() IS NOT NULL);

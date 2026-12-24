-- ==============================================================================
-- منصة GlowFit — التدريب والتغذية النسائية
-- سكربت تفعيل الأمان الحقيقي (RLS + Supabase Auth)
-- نفّذيه في Supabase SQL Editor بعد إنشاء حسابات المستخدمين في Supabase Auth
-- ==============================================================================

-- 1. ربط كل سجل مشتركة/كابتن بـ auth.users
ALTER TABLE clients
    ADD COLUMN IF NOT EXISTS auth_user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE SET NULL;

-- 2. دالة مساعدة للتحقق هل المستخدم الحالي أدمن (الكابتن) أم لا
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.clients
        WHERE auth_user_id = auth.uid()
          AND (role = 'admin' OR status = 'admin')
    );
$$;

-- 3. دالة مساعدة لإرجاع client_id للمستخدم الحالي
CREATE OR REPLACE FUNCTION public.current_client_id()
RETURNS TEXT
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
    SELECT id
    FROM public.clients
    WHERE auth_user_id = auth.uid()
    LIMIT 1;
$$;

-- 4. تفعيل Row Level Security على كل الجداول
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE workouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_library ENABLE ROW LEVEL SECURITY;
ALTER TABLE meal_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE measurements ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;

-- 5. حذف أي سياسات قديمة إن وجدت
DROP POLICY IF EXISTS "clients_select_own_or_admin" ON clients;
DROP POLICY IF EXISTS "clients_admin_write" ON clients;
DROP POLICY IF EXISTS "clients_admin_update" ON clients;
DROP POLICY IF EXISTS "clients_admin_delete" ON clients;
DROP POLICY IF EXISTS "workouts_select_own_or_admin" ON workouts;
DROP POLICY IF EXISTS "workouts_update_own_completion_or_admin" ON workouts;
DROP POLICY IF EXISTS "workouts_admin_insert_delete" ON workouts;
DROP POLICY IF EXISTS "workouts_admin_delete" ON workouts;
DROP POLICY IF EXISTS "workout_exercises_select_own_or_admin" ON workout_exercises;
DROP POLICY IF EXISTS "workout_exercises_admin_all" ON workout_exercises;
DROP POLICY IF EXISTS "exercise_library_read_auth" ON exercise_library;
DROP POLICY IF EXISTS "exercise_library_admin_all" ON exercise_library;
DROP POLICY IF EXISTS "meal_plans_select_own_or_admin" ON meal_plans;
DROP POLICY IF EXISTS "meal_plans_admin_all" ON meal_plans;
DROP POLICY IF EXISTS "measurements_select_own_or_admin" ON measurements;
DROP POLICY IF EXISTS "measurements_insert_own_or_admin" ON measurements;
DROP POLICY IF EXISTS "measurements_admin_update_delete" ON measurements;
DROP POLICY IF EXISTS "checkins_select_own_or_admin" ON weekly_checkins;
DROP POLICY IF EXISTS "checkins_insert_own_or_admin" ON weekly_checkins;
DROP POLICY IF EXISTS "checkins_admin_update_delete" ON weekly_checkins;
DROP POLICY IF EXISTS "notifications_select_admin" ON notifications;
DROP POLICY IF EXISTS "notifications_insert_own_or_admin" ON notifications;
DROP POLICY IF EXISTS "notifications_admin_update_delete" ON notifications;
DROP POLICY IF EXISTS "packages_read_auth" ON packages;
DROP POLICY IF EXISTS "packages_admin_all" ON packages;

-- 6. سياسات جدول clients
CREATE POLICY "clients_select_own_or_admin" ON clients
    FOR SELECT USING (public.is_admin() OR auth_user_id = auth.uid());

CREATE POLICY "clients_admin_write" ON clients
    FOR INSERT WITH CHECK (public.is_admin());

CREATE POLICY "clients_admin_update" ON clients
    FOR UPDATE USING (public.is_admin());

CREATE POLICY "clients_admin_delete" ON clients
    FOR DELETE USING (public.is_admin());

-- 7. سياسات جدول workouts
CREATE POLICY "workouts_select_own_or_admin" ON workouts
    FOR SELECT USING (public.is_admin() OR client_id = public.current_client_id());

CREATE POLICY "workouts_admin_insert_delete" ON workouts
    FOR INSERT WITH CHECK (public.is_admin());

CREATE POLICY "workouts_update_own_completion_or_admin" ON workouts
    FOR UPDATE USING (public.is_admin() OR client_id = public.current_client_id());

CREATE POLICY "workouts_admin_delete" ON workouts
    FOR DELETE USING (public.is_admin());

-- 8. سياسات جدول workout_exercises
CREATE POLICY "workout_exercises_select_own_or_admin" ON workout_exercises
    FOR SELECT USING (
        public.is_admin() OR EXISTS (
            SELECT 1 FROM workouts w
            WHERE w.id = workout_exercises.workout_id
              AND w.client_id = public.current_client_id()
        )
    );

CREATE POLICY "workout_exercises_admin_all" ON workout_exercises
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 9. سياسات جدول exercise_library
CREATE POLICY "exercise_library_read_auth" ON exercise_library
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "exercise_library_admin_all" ON exercise_library
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 10. سياسات جدول meal_plans
CREATE POLICY "meal_plans_select_own_or_admin" ON meal_plans
    FOR SELECT USING (public.is_admin() OR client_id = public.current_client_id());

CREATE POLICY "meal_plans_admin_all" ON meal_plans
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 11. سياسات جدول measurements
CREATE POLICY "measurements_select_own_or_admin" ON measurements
    FOR SELECT USING (public.is_admin() OR client_id = public.current_client_id());

CREATE POLICY "measurements_insert_own_or_admin" ON measurements
    FOR INSERT WITH CHECK (public.is_admin() OR client_id = public.current_client_id());

CREATE POLICY "measurements_admin_update_delete" ON measurements
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 12. سياسات جدول weekly_checkins
CREATE POLICY "checkins_select_own_or_admin" ON weekly_checkins
    FOR SELECT USING (public.is_admin() OR client_id = public.current_client_id());

CREATE POLICY "checkins_insert_own_or_admin" ON weekly_checkins
    FOR INSERT WITH CHECK (public.is_admin() OR client_id = public.current_client_id());

CREATE POLICY "checkins_admin_update_delete" ON weekly_checkins
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 13. سياسات جدول notifications
CREATE POLICY "notifications_select_admin" ON notifications
    FOR SELECT USING (public.is_admin() OR client_id = public.current_client_id());

CREATE POLICY "notifications_insert_own_or_admin" ON notifications
    FOR INSERT WITH CHECK (public.is_admin() OR client_id = public.current_client_id());

CREATE POLICY "notifications_admin_update_delete" ON notifications
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 14. سياسات جدول packages
CREATE POLICY "packages_read_auth" ON packages
    FOR SELECT USING (auth.role() = 'authenticated' AND is_active = true OR public.is_admin());

CREATE POLICY "packages_admin_all" ON packages
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 15. بعد ما تربطي كل الحسابات بـ Supabase Auth، نفّذي السطر ده لحذف عمود الباسورد القديم:
-- ALTER TABLE clients DROP COLUMN IF EXISTS password;

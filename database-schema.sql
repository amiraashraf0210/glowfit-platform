-- ==============================================================================
-- منصة كابتن نور تامر - C Nour Tamer
-- سكربت إنشاء وتهيئة قاعدة بيانات Supabase (PostgreSQL)
--
-- طريقة الاستخدام:
-- 1. افتحي لوحة تحكم Supabase لمشروعكِ: https://supabase.com/dashboard
-- 2. توجّهي إلى قسم SQL Editor من القائمة الجانبية اليسرى.
-- 3. اضغطي على "New query"، والصقي هذا الملف بالكامل ثم اضغطي "Run".
-- ==============================================================================

-- 1. جدول المشتركات والكابتن (Clients)
CREATE TABLE IF NOT EXISTS clients (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20),
    level VARCHAR(20) DEFAULT 'Beginner',
    status VARCHAR(20) DEFAULT 'active',
    role VARCHAR(20) DEFAULT 'client',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login TIMESTAMP WITH TIME ZONE,
    age INTEGER,
    height DECIMAL(5,2),
    weight DECIMAL(5,2),
    goal TEXT,
    weekly_workouts INTEGER DEFAULT 3,
    daily_calories INTEGER DEFAULT 1600,
    protein_grams INTEGER DEFAULT 120,
    carbs_grams INTEGER DEFAULT 150,
    fats_grams INTEGER DEFAULT 45,
    water_liters DECIMAL(3,1) DEFAULT 2.5,
    food_preferences TEXT,
    food_allergies TEXT,
    vitamins_supplements TEXT,
    coach_notes TEXT
);

-- 2. جدول أيام التمارين (Workouts)
CREATE TABLE IF NOT EXISTS workouts (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    client_id TEXT REFERENCES clients(id) ON DELETE CASCADE,
    day VARCHAR(30),
    title VARCHAR(150),
    is_visible BOOLEAN DEFAULT true,
    completed_date TEXT,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. جدول حركات التمرين (Workout Exercises)
CREATE TABLE IF NOT EXISTS workout_exercises (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    workout_id TEXT REFERENCES workouts(id) ON DELETE CASCADE,
    exercise_name VARCHAR(150),
    sets INTEGER DEFAULT 3,
    reps VARCHAR(30) DEFAULT '10-12',
    rest_seconds INTEGER DEFAULT 45,
    weight DECIMAL(5,2) DEFAULT 0,
    notes TEXT,
    video_url TEXT,
    video_url_beginner TEXT,
    video_url_intermediate TEXT,
    video_url_advanced TEXT,
    sort_order INTEGER DEFAULT 1
);

-- 4. جدول مكتبة التمارين العامة (Exercise Library)
CREATE TABLE IF NOT EXISTS exercise_library (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    name VARCHAR(150) UNIQUE NOT NULL,
    category VARCHAR(50),
    video_url TEXT,
    video_url_beginner TEXT,
    video_url_intermediate TEXT,
    video_url_advanced TEXT,
    beginner BOOLEAN DEFAULT true,
    intermediate BOOLEAN DEFAULT true,
    advanced BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. جدول خطط الوجبات (Meal Plans)
CREATE TABLE IF NOT EXISTS meal_plans (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    client_id TEXT REFERENCES clients(id) ON DELETE CASCADE,
    meal_type VARCHAR(30),
    meal_name VARCHAR(150),
    description TEXT,
    calories INTEGER DEFAULT 0,
    protein INTEGER DEFAULT 0,
    carbs INTEGER DEFAULT 0,
    fats INTEGER DEFAULT 0,
    sort_order INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. جدول سجل القياسات (Measurements)
CREATE TABLE IF NOT EXISTS measurements (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    client_id TEXT REFERENCES clients(id) ON DELETE CASCADE,
    weight DECIMAL(5,2),
    waist DECIMAL(5,2),
    hips DECIMAL(5,2),
    thighs DECIMAL(5,2),
    arms DECIMAL(5,2),
    chest DECIMAL(5,2),
    custom_fields JSONB DEFAULT '[]'::jsonb,
    inbody_url TEXT,
    measured_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. جدول تقارير المتابعة الأسبوعية (Weekly Check-ins)
CREATE TABLE IF NOT EXISTS weekly_checkins (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    client_id TEXT REFERENCES clients(id) ON DELETE CASCADE,
    week_start DATE DEFAULT CURRENT_DATE,
    adherence_score INTEGER DEFAULT 10,
    hunger_level INTEGER DEFAULT 5,
    energy_level INTEGER DEFAULT 8,
    sleep_quality INTEGER DEFAULT 7,
    challenges TEXT,
    notes TEXT,
    viewed_by_coach BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. جدول الإشعارات (Notifications)
CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    client_id TEXT,
    client_name VARCHAR(100),
    type VARCHAR(50),
    checkin_id TEXT,
    workout_id TEXT,
    inbody_url TEXT,
    message TEXT,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. جدول باقات وخطط الاشتراك (Packages)
CREATE TABLE IF NOT EXISTS packages (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    name VARCHAR(150) NOT NULL,
    badge VARCHAR(100),
    duration_months INTEGER DEFAULT 1,
    duration_days INTEGER DEFAULT 30,
    price DECIMAL(10,2) DEFAULT 0,
    currency VARCHAR(20) DEFAULT 'ج.م',
    description TEXT,
    features JSONB DEFAULT '[]'::jsonb,
    color VARCHAR(30) DEFAULT '#ec6a9c',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ترقية الجداول الموجودة مسبقاً بالحقول المضافة لضمان التوافق التام
ALTER TABLE clients ADD COLUMN IF NOT EXISTS package_id TEXT;
ALTER TABLE clients ADD COLUMN IF NOT EXISTS package_name VARCHAR(150);
ALTER TABLE clients ADD COLUMN IF NOT EXISTS package_price DECIMAL(10,2);
ALTER TABLE clients ADD COLUMN IF NOT EXISTS subscription_start DATE;
ALTER TABLE clients ADD COLUMN IF NOT EXISTS subscription_end DATE;
ALTER TABLE workouts ADD COLUMN IF NOT EXISTS completed_date TEXT;
ALTER TABLE workouts ADD COLUMN IF NOT EXISTS completed_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE workout_exercises ADD COLUMN IF NOT EXISTS video_url_beginner TEXT;
ALTER TABLE workout_exercises ADD COLUMN IF NOT EXISTS video_url_intermediate TEXT;
ALTER TABLE workout_exercises ADD COLUMN IF NOT EXISTS video_url_advanced TEXT;
ALTER TABLE exercise_library ADD COLUMN IF NOT EXISTS video_url_beginner TEXT;
ALTER TABLE exercise_library ADD COLUMN IF NOT EXISTS video_url_intermediate TEXT;
ALTER TABLE exercise_library ADD COLUMN IF NOT EXISTS video_url_advanced TEXT;
ALTER TABLE measurements ADD COLUMN IF NOT EXISTS custom_fields JSONB DEFAULT '[]'::jsonb;
ALTER TABLE measurements ADD COLUMN IF NOT EXISTS inbody_url TEXT;
ALTER TABLE notifications ADD COLUMN IF NOT EXISTS inbody_url TEXT;
ALTER TABLE notifications ADD COLUMN IF NOT EXISTS checkin_id TEXT;
ALTER TABLE notifications ADD COLUMN IF NOT EXISTS workout_id TEXT;

-- تعطيل RLS للسماح بالوصول المباشر عبر مفتاح anonKey من المتصفح
ALTER TABLE clients DISABLE ROW LEVEL SECURITY;
ALTER TABLE workouts DISABLE ROW LEVEL SECURITY;
ALTER TABLE workout_exercises DISABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_library DISABLE ROW LEVEL SECURITY;
ALTER TABLE meal_plans DISABLE ROW LEVEL SECURITY;
ALTER TABLE measurements DISABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_checkins DISABLE ROW LEVEL SECURITY;
ALTER TABLE notifications DISABLE ROW LEVEL SECURITY;
ALTER TABLE packages DISABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- زرع البيانات الافتراضية الأولية (Initial Seed Data)
-- تشمل حساب كابتن نور تامر + المتدربات + التمارين والمكتبة الشاملة
-- ==============================================================================

-- حساب كابتن نور تامر (Coach Admin)
INSERT INTO clients (id, username, password, full_name, email, phone, level, status, role)
VALUES ('coach-admin-id', 'coach', '123', 'كابتن نور تامر', 'coach@nourfitness.com', '01000000000', 'Advanced', 'admin', 'admin')
ON CONFLICT (username) DO NOTHING;

-- حساب المشتركة سارة أحمد
INSERT INTO clients (id, username, password, full_name, email, phone, level, status, role, age, height, weight, goal, weekly_workouts, daily_calories, protein_grams, carbs_grams, fats_grams, water_liters, food_preferences, food_allergies, vitamins_supplements, coach_notes)
VALUES ('client-sara-1', 'sara', '123', 'سارة أحمد', 'sara.ahmed@example.com', '01012345678', 'Beginner', 'active', 'client', 26, 165, 72.5, 'خسارة دهون ونحت قوام (Fat Loss)', 4, 1550, 120, 150, 45, 2.5, 'تفضل الدجاج المشوي، البيض، الشوفان، الفواكه الطازجة، وتتجنب الأطعمة المقلية', 'حساسية خفيفة من الفول السوداني', 'أوميجا 3، فيتامين د3 5000 وحدة، مالتي فيتامين صباحاً', 'ملتزمة جداً ومتحمسة. التركيز في المرحلة الأولى على تقوية عضلات الجلوتس والكور وتحسين اللياقة التنفسية.')
ON CONFLICT (username) DO NOTHING;

-- حساب المشتركة مريم محمود
INSERT INTO clients (id, username, password, full_name, email, phone, level, status, role, age, height, weight, goal, weekly_workouts, daily_calories, protein_grams, carbs_grams, fats_grams, water_liters, food_preferences, food_allergies, vitamins_supplements, coach_notes)
VALUES ('client-mariam-2', 'mariam', '123', 'مريم محمود', 'mariam.m@example.com', '01123456789', 'Intermediate', 'active', 'client', 29, 170, 64.0, 'زيادة كتلة عضلية ورشاقة (Hypertrophy)', 4, 2050, 135, 240, 55, 3.0, 'تفضل المأكولات البحرية واللحم البقري الخالي من الدهن، والأرز البسمتي والبطاطا', 'لا يوجد', 'واي بروتين أيزوليت، كرياتين 5 جم يومياً، زنك وماغنيسيوم قبل النوم', 'المستوى ممتاز والأداء التكنيكي عالي في السكوات والرفعة الميتة.')
ON CONFLICT (username) DO NOTHING;

-- حساب المشتركة ياسمين خالد
INSERT INTO clients (id, username, password, full_name, email, phone, level, status, role, age, height, weight, goal, weekly_workouts, daily_calories, protein_grams, carbs_grams, fats_grams, water_liters, food_preferences, food_allergies, vitamins_supplements, coach_notes)
VALUES ('client-yasmine-3', 'yasmine', '123', 'ياسمين خالد', 'yasmine.k@example.com', '01234567890', 'Advanced', 'active', 'client', 31, 162, 58.5, 'شد ترهلات وقوة بدنية عامة', 3, 1700, 125, 175, 48, 2.8, 'نظام متوازن غني بالخضروات والمشاوي والزبادي اليوناني', 'لاكتوز خفيف (تفضل منتجات خالية من اللاكتوز)', 'فيتامين سي، كولاجين ببتيد صباحاً مع القهوة، أوميجا 3', 'تركيز على التمارين المركبة مع راحة مناسبة لمنع الإجهاد العضلي.')
ON CONFLICT (username) DO NOTHING;

-- مكتبة التمارين العامة
INSERT INTO exercise_library (id, name, category, video_url_beginner, video_url_intermediate, video_url_advanced, video_url, beginner, intermediate, advanced)
VALUES
('el-1', 'Goblet Squat (سكوات)', 'أرجل وجلوتس', 'https://www.youtube.com/watch?v=MeIiIdhvXT4', 'https://www.youtube.com/watch?v=MVMNk0HiTMg', 'https://www.youtube.com/watch?v=bEv6CCg2BC8', 'https://www.youtube.com/watch?v=MeIiIdhvXT4', true, true, true),
('el-2', 'Romanian Deadlift (RDL)', 'أرجل وجلوتس', 'https://www.youtube.com/watch?v=_oyxCn2iSjU', 'https://www.youtube.com/watch?v=JCXUYuzwNrM', 'https://www.youtube.com/watch?v=42bF8mR9xrw', 'https://www.youtube.com/watch?v=JCXUYuzwNrM', true, true, true),
('el-3', 'Hip Thrust (هيب ثرست)', 'أرجل وجلوتس', 'https://www.youtube.com/watch?v=SEdqd1n0cvg', 'https://www.youtube.com/watch?v=LM8XHLYJoYs', 'https://www.youtube.com/watch?v=A8nFGuY77CE', 'https://www.youtube.com/watch?v=SEdqd1n0cvg', true, true, true),
('el-4', 'Bulgarian Split Squats', 'أرجل وجلوتس', 'https://www.youtube.com/watch?v=uL_n_xVp_Y8', 'https://www.youtube.com/watch?v=2C-uNgKwPLE', 'https://www.youtube.com/watch?v=2C-uNgKwPLE', 'https://www.youtube.com/watch?v=2C-uNgKwPLE', false, true, true),
('el-5', 'Lat Pulldown (سحب ظهر)', 'جزء علوي', 'https://www.youtube.com/watch?v=UiJm1P35c_8', 'https://www.youtube.com/watch?v=CAwf7n6Luuc', 'https://www.youtube.com/watch?v=eGo4IYlbE5g', 'https://www.youtube.com/watch?v=CAwf7n6Luuc', true, true, true),
('el-6', 'Dumbbell Shoulder Press', 'جزء علوي', 'https://www.youtube.com/watch?v=qEwKCR5JCog', 'https://www.youtube.com/watch?v=qEwKCR5JCog', 'https://www.youtube.com/watch?v=2yjwXTZQDDI', 'https://www.youtube.com/watch?v=qEwKCR5JCog', true, true, true),
('el-7', 'Plank Hold (بلانك)', 'عضلات البطن والكور', 'https://www.youtube.com/watch?v=kL_N4vUnYB0', 'https://www.youtube.com/watch?v=pSHjTRCQxIw', 'https://www.youtube.com/watch?v=d_kS_jXz9-w', 'https://www.youtube.com/watch?v=pSHjTRCQxIw', true, true, true)
ON CONFLICT (name) DO NOTHING;

-- تمارين سارة أحمد
INSERT INTO workouts (id, client_id, day, title, is_visible)
VALUES 
('w-sara-1', 'client-sara-1', 'اليوم الأول', 'أرجل وجلوتس تركيز سفلي 🔥', true),
('w-sara-2', 'client-sara-1', 'اليوم الثاني', 'جزء علوي وأكتاف وبطن ✨', true),
('w-sara-3', 'client-sara-1', 'اليوم الثالث', 'فول بودي كارديو ومقاومة 💪', true)
ON CONFLICT (id) DO NOTHING;

-- حركات تمارين سارة
INSERT INTO workout_exercises (id, workout_id, exercise_name, sets, reps, rest_seconds, weight, notes, video_url_beginner, video_url_intermediate, video_url_advanced, video_url, sort_order)
VALUES
('we-s-1', 'w-sara-1', 'Goblet Squat (سكوات بالدمبل)', 4, '12-15', 60, 8, 'النزول ببطء في 3 ثواني والصعود مع عصر الجلوتس بالأعلى', 'https://www.youtube.com/watch?v=MeIiIdhvXT4', 'https://www.youtube.com/watch?v=MVMNk0HiTMg', 'https://www.youtube.com/watch?v=bEv6CCg2BC8', 'https://www.youtube.com/watch?v=MeIiIdhvXT4', 1),
('we-s-2', 'w-sara-1', 'Romanian Deadlift (RDL)', 3, '12', 60, 10, 'الحفاظ على استقامة الظهر ودفع الحوض للخلف بالكامل', 'https://www.youtube.com/watch?v=_oyxCn2iSjU', 'https://www.youtube.com/watch?v=JCXUYuzwNrM', 'https://www.youtube.com/watch?v=42bF8mR9xrw', 'https://www.youtube.com/watch?v=JCXUYuzwNrM', 2),
('we-s-3', 'w-sara-1', 'Hip Thrust بالبار أو الدمبل', 4, '15', 45, 12, 'ثبات لمدة ثانيتين في أعلى نقطة لضمان أقصى تفعيل', 'https://www.youtube.com/watch?v=SEdqd1n0cvg', 'https://www.youtube.com/watch?v=LM8XHLYJoYs', 'https://www.youtube.com/watch?v=A8nFGuY77CE', 'https://www.youtube.com/watch?v=SEdqd1n0cvg', 3),
('we-s-4', 'w-sara-2', 'Lat Pulldown سحب ظهر واسع', 3, '12', 45, 25, 'سحب الكوع للأسفل وللداخل مع فتح الصدر', 'https://www.youtube.com/watch?v=UiJm1P35c_8', 'https://www.youtube.com/watch?v=CAwf7n6Luuc', 'https://www.youtube.com/watch?v=eGo4IYlbE5g', 'https://www.youtube.com/watch?v=CAwf7n6Luuc', 1),
('we-s-5', 'w-sara-2', 'Dumbbell Shoulder Press ضغط كتف', 3, '10-12', 45, 5, 'عدم غلق مفاصل الكوع بالكامل في الأعلى لحماية المفاصل', 'https://www.youtube.com/watch?v=qEwKCR5JCog', 'https://www.youtube.com/watch?v=qEwKCR5JCog', 'https://www.youtube.com/watch?v=2yjwXTZQDDI', 'https://www.youtube.com/watch?v=qEwKCR5JCog', 2),
('we-s-6', 'w-sara-2', 'Plank ثبات على الساعدين', 3, '40 ثانية', 30, 0, 'شد عضلات البطن والمؤخرة مع تنفس منتظم', 'https://www.youtube.com/watch?v=kL_N4vUnYB0', 'https://www.youtube.com/watch?v=pSHjTRCQxIw', 'https://www.youtube.com/watch?v=d_kS_jXz9-w', 'https://www.youtube.com/watch?v=pSHjTRCQxIw', 3)
ON CONFLICT (id) DO NOTHING;

-- وجبات سارة
INSERT INTO meal_plans (id, client_id, meal_type, meal_name, description, calories, protein, carbs, fats, sort_order)
VALUES
('mp-1', 'client-sara-1', 'فطار', 'شوفان بالبروتين والتوت والمكسرات', '50 جم شوفان كامل الحبة مغلي بحليب خالي الدسم + 1 سكوب بروتين بودر أو 3 بياض بيض + 10 جم لوز + رشة قرفة وتوت طازج.', 380, 28, 45, 8, 1),
('mp-2', 'client-sara-1', 'سناك 1', 'زبادي يوناني مع بذور الشيا وتفاحة', '150 جم زبادي يوناني قليل الدسم + 1 ملعقة صغيرة بذور شيا + تفاحة خضراء متوسطة.', 180, 15, 22, 3, 2),
('mp-3', 'client-sara-1', 'غداء', 'صدور دجاج مشوية مع أرز بسمتي وخضار سوتيه', '150 جم صدور دجاج متبلة ومطهية إيرفراير أو جريل + 100 جم أرز بسمتي مسلوق + طبق سلطة خضراء كبير بمعلقة زيت زيتون صغيرة + خضار مشوي.', 520, 42, 52, 12, 3),
('mp-4', 'client-sara-1', 'عشاء', 'جبنة قريش بالزعتر وزيت الزيتون وخيار + بيضة مسلوقة', '120 جم جبنة قريش متبلة برشة زعتر وكمون ونصف ملعقة زيت زيتون + 1 بيضة مسلوقة كاملة + خيار وطماطم وخس + شريحة توست بني.', 330, 26, 18, 14, 4)
ON CONFLICT (id) DO NOTHING;

-- قياسات سارة
INSERT INTO measurements (id, client_id, weight, waist, hips, thighs, arms, chest, custom_fields, measured_at)
VALUES
('m-1', 'client-sara-1', 76.0, 84, 106, 62, 31, 94, '[{"name": "البطن السفلية", "value": "88 سم"}, {"name": "محيط السمانة", "value": "37 سم"}]'::jsonb, NOW() - INTERVAL '30 days'),
('m-2', 'client-sara-1', 74.8, 82, 104, 61, 30.5, 93, '[{"name": "البطن السفلية", "value": "85.5 سم"}]'::jsonb, NOW() - INTERVAL '15 days'),
('m-3', 'client-sara-1', 73.2, 79.5, 102.5, 59.5, 29.5, 92, '[{"name": "البطن السفلية", "value": "83 سم"}, {"name": "محيط السمانة", "value": "36 سم"}]'::jsonb, NOW() - INTERVAL '5 days'),
('m-4', 'client-sara-1', 72.5, 78.0, 101.0, 58.0, 29.0, 91, '[{"name": "البطن السفلية", "value": "81.5 سم"}, {"name": "محيط السمانة", "value": "35.5 سم"}]'::jsonb, NOW())
ON CONFLICT (id) DO NOTHING;

-- متابعات أسبوعية لسارة
INSERT INTO weekly_checkins (id, client_id, week_start, adherence_score, hunger_level, energy_level, sleep_quality, challenges, notes, viewed_by_coach)
VALUES
('chk-1', 'client-sara-1', CURRENT_DATE - 7, 9, 4, 8, 8, 'كانت هناك صعوبة خفيفة في شرب 3 لتر ماء في أيام البرد، لكن تم تعويضها بالسوائل الدافئة والشاي الأخضر.', 'أشعر بخفة كبيرة وملابسي أصبحت أوسع عند منطقة الخصر!', true),
('chk-2', 'client-sara-1', CURRENT_DATE, 10, 3, 9, 8, 'لا توجد صعوبات تذكر، ملتزمة بالتمرين والدايت 100% هذا الأسبوع.', 'تم زيادة أوزان السكوات إلى 10 كجم والنزول التكنيكي كان مريح جداً.', false)
ON CONFLICT (id) DO NOTHING;

-- إشعارات الكابتن
INSERT INTO notifications (id, client_id, client_name, type, checkin_id, workout_id, message, is_read, created_at)
VALUES
('notif-1', 'client-sara-1', 'سارة أحمد', 'checkin_submitted', 'chk-2', null, 'سارة أحمد أرسلت تقرير المتابعة الأسبوعي (Check-in) بنسبة التزام 10/10 📋', false, NOW() - INTERVAL '2 hours'),
('notif-2', 'client-mariam-2', 'مريم محمود', 'workout_completed', null, null, 'مريم محمود أتمت بنجاح تمرين: "أرجل وجلوتس تركيز سفلي 🔥"', false, NOW() - INTERVAL '4 hours'),
('notif-3', 'client-sara-1', 'سارة أحمد', 'weight_update', null, null, 'سارة أحمد سجلت وزناً جديداً: 72.5 كجم (نزول -0.7 كجم) 📉', true, NOW() - INTERVAL '1 day')
ON CONFLICT (id) DO NOTHING;

-- باقات الاشتراك الافتراضية
INSERT INTO packages (id, name, badge, duration_months, duration_days, price, currency, description, features, color, is_active)
VALUES
('pkg-bride-1m', 'باقة العروسة - شهر', '👰 باقة العروسة (شهر)', 1, 30, 1500, 'ج.م', 'خطة مكثفة لتنسيق القوام ونحت الخصر قبل الزفاف مع متابعة أسبوعية دقيقة وتعديلات مستمرة.', '["جدول تمارين نحت وشد القوام بمستويات تصاعدية", "نظام غذائي متوازن محسوب السعرات والماكروز", "متابعة قياسات وصور InBody أسبوعية", "دعم فني واستشارات مع كابتن نور"]'::jsonb, '#f28ab3', true),
('pkg-bride-3m', 'باقة العروسة - 3 شهور', '👰 باقة العروسة (3 شهور)', 3, 90, 3500, 'ج.م', 'كورس التحول الشامل للعروس (شد، نحت، خسارة دهون وزيادة حيوية ونضارة) لتكوني في أبهى إطلالة.', '["خطة تدريبية وتغذوية متجددة شهرياً", "متابعة مستمرة لتقارير InBody وتحليل الدهون", "تمارين منزلية أو جيم حسب رغبة العروس", "استشارات أسبوعية مباشرة مع كابتن نور"]'::jsonb, '#ec6a9c', true),
('pkg-sculpt-3m', 'باقة نحت القوام وخسارة الدهون', '🔥 نحت القوام (3 شهور)', 3, 90, 3200, 'ج.م', 'برنامج قوي لحرق الدهون العنيدة، شد الترهلات وبناء تناسق وانحناءات أنثوية جذابة.', '["جدول تدريب مقاومة وكارديو مدروس", "نظام وجبات مرن محسوب الجرامات", "تحديث القياسات والمتابعة كل أسبوعين", "فيديوهات تعليمية عالية الجودة لكل حركة"]'::jsonb, '#ff758c', true),
('pkg-vip-6m', 'باقة VIP التدريب الخاص - 6 شهور', '👑 باقة VIP الشاملة', 6, 180, 6000, 'ج.م', 'أعلى درجات المتابعة الحصرية مع رعاية خاصة وتعديل فوري للبرامج والوجبات.', '["متابعة فردية خاصة ذات أولوية قصوى", "تعديل مستمر على التمارين حسب التطور اليومي", "خطة مكملات وفيتامينات شخصية متكاملة", "تواصل مباشر مع كابتن نور تامر"]'::jsonb, '#e5b567', true)
ON CONFLICT (id) DO NOTHING;

-- تحديث باقات المشتركات الافتراضية
UPDATE clients SET package_id = 'pkg-bride-1m', package_name = 'باقة العروسة - شهر', package_price = 1500, subscription_start = CURRENT_DATE - 10, subscription_end = CURRENT_DATE + 20 WHERE id = 'client-sara-1';
UPDATE clients SET package_id = 'pkg-sculpt-3m', package_name = 'باقة نحت القوام وخسارة الدهون', package_price = 3200, subscription_start = CURRENT_DATE - 25, subscription_end = CURRENT_DATE + 65 WHERE id = 'client-mariam-2';
UPDATE clients SET package_id = 'pkg-vip-6m', package_name = 'باقة VIP التدريب الخاص - 6 شهور', package_price = 6000, subscription_start = CURRENT_DATE - 40, subscription_end = CURRENT_DATE + 140 WHERE id = 'client-yasmine-3';


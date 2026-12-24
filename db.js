// C Nour Tamer - Unified Database & State Engine (db.js)
// Hybrid Architecture: Cloud Supabase (PostgreSQL) + LocalStorage Fallback
// Supports multi-level videos (Beginner, Intermediate, Advanced) with in-app embedding
// Supports standard + custom measurements for both Coach and Client

const _now = Date.now();
const _day = 86400000;
const _isoDaysAgo = (d) => new Date(_now - d * _day).toISOString();
const _dateDaysFromNow = (d) => new Date(_now + d * _day).toISOString().split('T')[0];

const MOCK_DATA = {
    clients: [
        {
            id: "coach-admin-id",
            username: "coach",
            password: "123",
            full_name: "كابتن نور تامر",
            email: "coach@nourfitness.com",
            phone: "01000000000",
            level: "Advanced",
            status: "admin",
            role: "admin",
            created_at: "2026-01-01T00:00:00.000Z",
            last_login: _isoDaysAgo(0)
        },
        {
            id: "client-sara-1",
            username: "sara",
            password: "123",
            full_name: "سارة أحمد",
            email: "sara.ahmed@example.com",
            phone: "01012345678",
            level: "Beginner",
            status: "active",
            role: "client",
            age: 26,
            height: 165,
            weight: 72.5,
            goal: "خسارة دهون ونحت قوام (Fat Loss)",
            weekly_workouts: 4,
            daily_calories: 1550,
            protein_grams: 120,
            carbs_grams: 150,
            fats_grams: 45,
            water_liters: 2.5,
            food_preferences: "الدجاج المشوي، البيض، الشوفان، الفواكه الطازجة",
            food_allergies: "حساسية خفيفة من الفول السوداني",
            vitamins_supplements: "أوميجا 3، فيتامين د3 5000 وحدة، مالتي فيتامين صباحاً",
            coach_notes: "ملتزمة جداً ومتحمسة. التركيز على الجلوتس والكور وتحسين اللياقة.",
            package_id: "pkg-bride-1m",
            package_name: "باقة العروسة - شهر",
            package_price: 1500,
            subscription_start: _dateDaysFromNow(-12),
            subscription_end: _dateDaysFromNow(18),
            created_at: _isoDaysAgo(45),
            last_login: _isoDaysAgo(0)
        },
        {
            id: "client-mariam-2",
            username: "mariam",
            password: "123",
            full_name: "مريم محمود",
            email: "mariam.m@example.com",
            phone: "01123456789",
            level: "Intermediate",
            status: "active",
            role: "client",
            age: 29,
            height: 170,
            weight: 64.0,
            goal: "زيادة كتلة عضلية ورشاقة (Hypertrophy)",
            weekly_workouts: 4,
            daily_calories: 2050,
            protein_grams: 135,
            carbs_grams: 240,
            fats_grams: 55,
            water_liters: 3.0,
            food_preferences: "المأكولات البحرية واللحم البقري الخالي من الدهن والأرز البسمتي",
            food_allergies: "لا يوجد",
            vitamins_supplements: "واي بروتين أيزوليت، كرياتين 5 جم يومياً، ماغنيسيوم قبل النوم",
            coach_notes: "المستوى ممتاز والأداء التكنيكي عالي في السكوات والرفعة الميتة.",
            package_id: "pkg-sculpt-3m",
            package_name: "باقة نحت القوام وخسارة الدهون",
            package_price: 3200,
            subscription_start: _dateDaysFromNow(-25),
            subscription_end: _dateDaysFromNow(65),
            created_at: _isoDaysAgo(60),
            last_login: _isoDaysAgo(1)
        },
        {
            id: "client-yasmine-3",
            username: "yasmine",
            password: "123",
            full_name: "ياسمين خالد",
            email: "yasmine.k@example.com",
            phone: "01234567890",
            level: "Advanced",
            status: "active",
            role: "client",
            age: 31,
            height: 162,
            weight: 58.5,
            goal: "شد ترهلات وقوة بدنية عامة",
            weekly_workouts: 3,
            daily_calories: 1700,
            protein_grams: 125,
            carbs_grams: 175,
            fats_grams: 48,
            water_liters: 2.8,
            food_preferences: "المشاوي والزبادي اليوناني والخضروات",
            food_allergies: "لاكتوز خفيف",
            vitamins_supplements: "فيتامين سي، كولاجين ببتيد صباحاً، أوميجا 3",
            coach_notes: "تركيز على التمارين المركبة مع راحة مناسبة لمنع الإجهاد العضلي.",
            package_id: "pkg-vip-6m",
            package_name: "باقة VIP التدريب الخاص - 6 شهور",
            package_price: 6000,
            subscription_start: _dateDaysFromNow(-40),
            subscription_end: _dateDaysFromNow(140),
            created_at: _isoDaysAgo(90),
            last_login: _isoDaysAgo(2)
        },
        {
            id: "client-nada-4",
            username: "nada",
            password: "123",
            full_name: "ندى حسن",
            email: "nada.h@example.com",
            phone: "01555123456",
            level: "Beginner",
            status: "active",
            role: "client",
            age: 24,
            height: 160,
            weight: 68.0,
            goal: "تنسيق القوام قبل الزفاف",
            weekly_workouts: 4,
            daily_calories: 1480,
            protein_grams: 115,
            carbs_grams: 140,
            fats_grams: 42,
            water_liters: 2.5,
            food_preferences: "السمك المشوي والسلطات والبطاطا الحلوة",
            food_allergies: "لا يوجد",
            vitamins_supplements: "مالتي فيتامين، أوميجا 3",
            coach_notes: "عروسة - الموعد المستهدف بعد شهرين ونصف.",
            package_id: "pkg-bride-3m",
            package_name: "باقة العروسة - 3 شهور",
            package_price: 3500,
            subscription_start: _dateDaysFromNow(-85),
            subscription_end: _dateDaysFromNow(5),
            created_at: _isoDaysAgo(85),
            last_login: _isoDaysAgo(0)
        }
    ],
    workouts: [
        { id: "w-sara-1", client_id: "client-sara-1", day: "اليوم الأول", title: "أرجل وجلوتس تركيز سفلي 🔥", is_visible: true, completed_date: _dateDaysFromNow(-1), completed_at: _isoDaysAgo(1), created_at: _isoDaysAgo(20) },
        { id: "w-sara-2", client_id: "client-sara-1", day: "اليوم الثاني", title: "جزء علوي وأكتاف وبطن ✨", is_visible: true, completed_date: null, completed_at: null, created_at: _isoDaysAgo(20) },
        { id: "w-sara-3", client_id: "client-sara-1", day: "اليوم الثالث", title: "فول بودي كارديو ومقاومة 💪", is_visible: true, completed_date: null, completed_at: null, created_at: _isoDaysAgo(20) },
        { id: "w-mariam-1", client_id: "client-mariam-2", day: "اليوم الأول", title: "قوة سفلية وسكوات", is_visible: true, completed_date: _dateDaysFromNow(0), completed_at: _isoDaysAgo(0), created_at: _isoDaysAgo(14) },
        { id: "w-mariam-2", client_id: "client-mariam-2", day: "اليوم الثاني", title: "ظهر وذراعين وكور", is_visible: true, completed_date: null, completed_at: null, created_at: _isoDaysAgo(14) },
        { id: "w-yasmine-1", client_id: "client-yasmine-3", day: "اليوم الأول", title: "تمارين مركبة شد شامل", is_visible: true, completed_date: _dateDaysFromNow(-2), completed_at: _isoDaysAgo(2), created_at: _isoDaysAgo(10) }
    ],
    workout_exercises: [
        { id: "we-s-1", workout_id: "w-sara-1", exercise_name: "Goblet Squat (سكوات بالدمبل)", sets: 4, reps: "12-15", rest_seconds: 60, weight: 8, notes: "النزول ببطء في 3 ثواني والصعود مع عصر الجلوتس", video_url_beginner: "https://www.youtube.com/watch?v=MeIiIdhvXT4", video_url_intermediate: "https://www.youtube.com/watch?v=MVMNk0HiTMg", video_url_advanced: "https://www.youtube.com/watch?v=bEv6CCg2BC8", video_url: "https://www.youtube.com/watch?v=MeIiIdhvXT4", sort_order: 1 },
        { id: "we-s-2", workout_id: "w-sara-1", exercise_name: "Romanian Deadlift (RDL)", sets: 3, reps: "12", rest_seconds: 60, weight: 10, notes: "الحفاظ على استقامة الظهر ودفع الحوض للخلف", video_url_beginner: "https://www.youtube.com/watch?v=_oyxCn2iSjU", video_url_intermediate: "https://www.youtube.com/watch?v=JCXUYuzwNrM", video_url_advanced: "https://www.youtube.com/watch?v=42bF8mR9xrw", video_url: "https://www.youtube.com/watch?v=JCXUYuzwNrM", sort_order: 2 },
        { id: "we-s-3", workout_id: "w-sara-1", exercise_name: "Hip Thrust (هيب ثرست)", sets: 4, reps: "15", rest_seconds: 45, weight: 12, notes: "ثبات ثانيتين في أعلى نقطة", video_url_beginner: "https://www.youtube.com/watch?v=SEdqd1n0cvg", video_url_intermediate: "https://www.youtube.com/watch?v=LM8XHLYJoYs", video_url_advanced: "https://www.youtube.com/watch?v=A8nFGuY77CE", video_url: "https://www.youtube.com/watch?v=SEdqd1n0cvg", sort_order: 3 },
        { id: "we-s-4", workout_id: "w-sara-2", exercise_name: "Lat Pulldown (سحب ظهر)", sets: 3, reps: "12", rest_seconds: 45, weight: 25, notes: "سحب الكوع للأسفل مع فتح الصدر", video_url_beginner: "https://www.youtube.com/watch?v=UiJm1P35c_8", video_url_intermediate: "https://www.youtube.com/watch?v=CAwf7n6Luuc", video_url_advanced: "https://www.youtube.com/watch?v=eGo4IYlbE5g", video_url: "https://www.youtube.com/watch?v=CAwf7n6Luuc", sort_order: 1 },
        { id: "we-s-5", workout_id: "w-sara-2", exercise_name: "Plank Hold (بلانك)", sets: 3, reps: "40 ثانية", rest_seconds: 30, weight: 0, notes: "شد البطن مع تنفس منتظم", video_url_beginner: "https://www.youtube.com/watch?v=kL_N4vUnYB0", video_url_intermediate: "https://www.youtube.com/watch?v=pSHjTRCQxIw", video_url_advanced: "https://www.youtube.com/watch?v=d_kS_jXz9-w", video_url: "https://www.youtube.com/watch?v=pSHjTRCQxIw", sort_order: 2 },
        { id: "we-m-1", workout_id: "w-mariam-1", exercise_name: "Bulgarian Split Squats", sets: 4, reps: "10", rest_seconds: 60, weight: 10, notes: "التحكم في التوازن والنزول العميق", video_url_beginner: "https://www.youtube.com/watch?v=uL_n_xVp_Y8", video_url_intermediate: "https://www.youtube.com/watch?v=2C-uNgKwPLE", video_url_advanced: "https://www.youtube.com/watch?v=2C-uNgKwPLE", video_url: "https://www.youtube.com/watch?v=2C-uNgKwPLE", sort_order: 1 }
    ],
    exercise_library: [
        { id: "el-1", name: "Goblet Squat (سكوات)", category: "أرجل وجلوتس", video_url_beginner: "https://www.youtube.com/watch?v=MeIiIdhvXT4", video_url_intermediate: "https://www.youtube.com/watch?v=MVMNk0HiTMg", video_url_advanced: "https://www.youtube.com/watch?v=bEv6CCg2BC8", video_url: "https://www.youtube.com/watch?v=MeIiIdhvXT4", beginner: true, intermediate: true, advanced: true },
        { id: "el-2", name: "Romanian Deadlift (RDL)", category: "أرجل وجلوتس", video_url_beginner: "https://www.youtube.com/watch?v=_oyxCn2iSjU", video_url_intermediate: "https://www.youtube.com/watch?v=JCXUYuzwNrM", video_url_advanced: "https://www.youtube.com/watch?v=42bF8mR9xrw", video_url: "https://www.youtube.com/watch?v=JCXUYuzwNrM", beginner: true, intermediate: true, advanced: true },
        { id: "el-3", name: "Hip Thrust (هيب ثرست)", category: "أرجل وجلوتس", video_url_beginner: "https://www.youtube.com/watch?v=SEdqd1n0cvg", video_url_intermediate: "https://www.youtube.com/watch?v=LM8XHLYJoYs", video_url_advanced: "https://www.youtube.com/watch?v=A8nFGuY77CE", video_url: "https://www.youtube.com/watch?v=SEdqd1n0cvg", beginner: true, intermediate: true, advanced: true },
        { id: "el-4", name: "Bulgarian Split Squats", category: "أرجل وجلوتس", video_url_beginner: "https://www.youtube.com/watch?v=uL_n_xVp_Y8", video_url_intermediate: "https://www.youtube.com/watch?v=2C-uNgKwPLE", video_url_advanced: "https://www.youtube.com/watch?v=2C-uNgKwPLE", video_url: "https://www.youtube.com/watch?v=2C-uNgKwPLE", beginner: false, intermediate: true, advanced: true },
        { id: "el-5", name: "Lat Pulldown (سحب ظهر)", category: "جزء علوي", video_url_beginner: "https://www.youtube.com/watch?v=UiJm1P35c_8", video_url_intermediate: "https://www.youtube.com/watch?v=CAwf7n6Luuc", video_url_advanced: "https://www.youtube.com/watch?v=eGo4IYlbE5g", video_url: "https://www.youtube.com/watch?v=CAwf7n6Luuc", beginner: true, intermediate: true, advanced: true },
        { id: "el-6", name: "Dumbbell Shoulder Press", category: "جزء علوي", video_url_beginner: "https://www.youtube.com/watch?v=qEwKCR5JCog", video_url_intermediate: "https://www.youtube.com/watch?v=qEwKCR5JCog", video_url_advanced: "https://www.youtube.com/watch?v=2yjwXTZQDDI", video_url: "https://www.youtube.com/watch?v=qEwKCR5JCog", beginner: true, intermediate: true, advanced: true },
        { id: "el-7", name: "Plank Hold (بلانك)", category: "عضلات البطن والكور", video_url_beginner: "https://www.youtube.com/watch?v=kL_N4vUnYB0", video_url_intermediate: "https://www.youtube.com/watch?v=pSHjTRCQxIw", video_url_advanced: "https://www.youtube.com/watch?v=d_kS_jXz9-w", video_url: "https://www.youtube.com/watch?v=pSHjTRCQxIw", beginner: true, intermediate: true, advanced: true }
    ],
    meal_plans: [
        { id: "mp-1", client_id: "client-sara-1", meal_type: "فطار", meal_name: "شوفان بالبروتين والتوت", description: "50 جم شوفان بحليب خالي الدسم + 3 بياض بيض + 10 جم لوز + رشة قرفة.", calories: 380, protein: 28, carbs: 45, fats: 8, sort_order: 1 },
        { id: "mp-2", client_id: "client-sara-1", meal_type: "سناك 1", meal_name: "زبادي يوناني مع تفاحة", description: "150 جم زبادي يوناني قليل الدسم + بذور شيا + تفاحة خضراء.", calories: 180, protein: 15, carbs: 22, fats: 3, sort_order: 2 },
        { id: "mp-3", client_id: "client-sara-1", meal_type: "غداء", meal_name: "صدور دجاج مشوية وأرز بسمتي", description: "150 جم صدور دجاج مشوية + 100 جم أرز بسمتي + سلطة خضراء.", calories: 520, protein: 42, carbs: 52, fats: 12, sort_order: 3 },
        { id: "mp-4", client_id: "client-sara-1", meal_type: "عشاء", meal_name: "جبنة قريش وبيضة مسلوقة", description: "120 جم جبنة قريش + بيضة مسلوقة + خضار + شريحة توست بني.", calories: 330, protein: 26, carbs: 18, fats: 14, sort_order: 4 }
    ],
    measurements: [
        { id: "m-1", client_id: "client-sara-1", weight: 76.0, waist: 84, hips: 106, thighs: 62, arms: 31, chest: 94, custom_fields: [{ name: "البطن السفلية", value: "88 سم" }], measured_at: _isoDaysAgo(30) },
        { id: "m-2", client_id: "client-sara-1", weight: 74.8, waist: 82, hips: 104, thighs: 61, arms: 30.5, chest: 93, custom_fields: [{ name: "البطن السفلية", value: "85.5 سم" }], measured_at: _isoDaysAgo(15) },
        { id: "m-3", client_id: "client-sara-1", weight: 72.5, waist: 78.0, hips: 101.0, thighs: 58.0, arms: 29.0, chest: 91, custom_fields: [{ name: "البطن السفلية", value: "81.5 سم" }], measured_at: _isoDaysAgo(1) },
        { id: "m-4", client_id: "client-mariam-2", weight: 62.5, waist: 70, hips: 96, thighs: 56, arms: 28, chest: 88, custom_fields: [], measured_at: _isoDaysAgo(21) },
        { id: "m-5", client_id: "client-mariam-2", weight: 64.0, waist: 70.5, hips: 98, thighs: 57.5, arms: 29, chest: 89, custom_fields: [], measured_at: _isoDaysAgo(2) },
        { id: "m-6", client_id: "client-nada-4", weight: 71.0, waist: 79, hips: 102, thighs: 59, arms: 29, chest: 90, custom_fields: [], measured_at: _isoDaysAgo(30) },
        { id: "m-7", client_id: "client-nada-4", weight: 68.0, waist: 75, hips: 99, thighs: 57, arms: 28, chest: 88, custom_fields: [], measured_at: _isoDaysAgo(0) }
    ],
    weekly_checkins: [
        { id: "chk-1", client_id: "client-sara-1", week_start: _dateDaysFromNow(-7), adherence_score: 9, hunger_level: 4, energy_level: 8, sleep_quality: 8, challenges: "صعوبة خفيفة في شرب الماء أيام البرد", notes: "ملابسي أصبحت أوسع عند الخصر!", viewed_by_coach: true, created_at: _isoDaysAgo(7) },
        { id: "chk-2", client_id: "client-sara-1", week_start: _dateDaysFromNow(0), adherence_score: 10, hunger_level: 3, energy_level: 9, sleep_quality: 8, challenges: "لا توجد صعوبات تذكر", notes: "ملتزمة بالتمرين والدايت 100% وزودت أوزان السكوات.", viewed_by_coach: false, created_at: _isoDaysAgo(0) },
        { id: "chk-3", client_id: "client-mariam-2", week_start: _dateDaysFromNow(0), adherence_score: 9, hunger_level: 5, energy_level: 9, sleep_quality: 7, challenges: "ضغط شغل يومين لكن عوضت التمرين", notes: "زيادة ملحوظة في القوة وأداء الهيب ثرست.", viewed_by_coach: false, created_at: _isoDaysAgo(1) },
        { id: "chk-4", client_id: "client-nada-4", week_start: _dateDaysFromNow(0), adherence_score: 8, hunger_level: 6, energy_level: 7, sleep_quality: 7, challenges: "تجهيزات الفرح أخذت وقت لكن مكملة", notes: "نزلت 3 كجم من أول الشهر!", viewed_by_coach: false, created_at: _isoDaysAgo(0) }
    ],
    notifications: [
        { id: "notif-1", client_id: "client-sara-1", client_name: "سارة أحمد", type: "checkin_submitted", checkin_id: "chk-2", workout_id: null, message: "سارة أحمد أرسلت تقرير المتابعة الأسبوعي (Check-in) بنسبة التزام 10/10 📋", is_read: false, created_at: new Date(_now - 2 * 3600000).toISOString() },
        { id: "notif-2", client_id: "client-mariam-2", client_name: "مريم محمود", type: "workout_completed", checkin_id: null, workout_id: "w-mariam-1", message: "مريم محمود أتمت بنجاح تمرين: \"قوة سفلية وسكوات\" 🔥", is_read: false, created_at: new Date(_now - 5 * 3600000).toISOString() },
        { id: "notif-3", client_id: "client-nada-4", client_name: "ندى حسن", type: "weight_update", checkin_id: null, workout_id: null, message: "ندى حسن سجلت وزناً جديداً: 68.0 كجم (نزول -3.0 كجم عن الشهر الماضي) 📉", is_read: false, created_at: new Date(_now - 8 * 3600000).toISOString() },
        { id: "notif-4", client_id: "client-yasmine-3", client_name: "ياسمين خالد", type: "workout_completed", checkin_id: null, workout_id: "w-yasmine-1", message: "ياسمين خالد أتمت تمرين: \"تمارين مركبة شد شامل\" 💪", is_read: true, created_at: _isoDaysAgo(2) }
    ],
    packages: [
        {
            id: "pkg-bride-1m",
            name: "باقة العروسة - شهر",
            badge: "👰 باقة العروسة (شهر)",
            duration_months: 1,
            duration_days: 30,
            price: 1500,
            currency: "ج.م",
            description: "خطة مكثفة لتنسيق القوام ونحت الخصر قبل الزفاف مع متابعة أسبوعية دقيقة وتعديلات مستمرة.",
            features: [
                "جدول تمارين نحت وشد القوام بمستويات تصاعدية",
                "نظام غذائي متوازن محسوب السعرات والماكروز",
                "متابعة قياسات أسبوعية",
                "دعم واستشارات مع كابتن نور"
            ],
            color: "#f28ab3",
            is_active: true,
            created_at: "2026-08-01T00:00:00.000Z"
        },
        {
            id: "pkg-bride-3m",
            name: "باقة العروسة - 3 شهور",
            badge: "👰 باقة العروسة (3 شهور)",
            duration_months: 3,
            duration_days: 90,
            price: 3500,
            currency: "ج.م",
            description: "كورس التحول الشامل للعروس (شد، نحت، خسارة دهون وزيادة حيوية ونضارة) لتكوني في أبهى إطلالة.",
            features: [
                "خطة تدريبية وتغذوية متجددة شهرياً",
                "متابعة مستمرة لتقارير القياسات",
                "تمارين منزلية أو جيم حسب رغبة العروس",
                "استشارات مباشرة مع كابتن نور"
            ],
            color: "#ec6a9c",
            is_active: true,
            created_at: "2026-08-01T00:00:00.000Z"
        },
        {
            id: "pkg-sculpt-3m",
            name: "باقة نحت القوام وخسارة الدهون",
            badge: "🔥 نحت القوام (3 شهور)",
            duration_months: 3,
            duration_days: 90,
            price: 3200,
            currency: "ج.م",
            description: "برنامج قوي لحرق الدهون العنيدة، شد الترهلات وبناء تناسق أنثوي جذاب.",
            features: [
                "جدول تدريب مقاومة وكارديو مدروس",
                "نظام وجبات مرن محسوب الجرامات",
                "تحديث القياسات والمتابعة كل أسبوعين",
                "فيديوهات تعليمية عالية الجودة لكل حركة"
            ],
            color: "#ff758c",
            is_active: true,
            created_at: "2026-08-01T00:00:00.000Z"
        },
        {
            id: "pkg-vip-6m",
            name: "باقة VIP التدريب الخاص - 6 شهور",
            badge: "👑 باقة VIP الشاملة",
            duration_months: 6,
            duration_days: 180,
            price: 6000,
            currency: "ج.م",
            description: "أعلى درجات المتابعة الحصرية مع رعاية خاصة وتعديل فوري للبرامج والوجبات.",
            features: [
                "متابعة فردية خاصة ذات أولوية قصوى",
                "تعديل مستمر على التمارين حسب التطور اليومي",
                "خطة مكملات وفيتامينات شخصية متكاملة",
                "تواصل مباشر مع كابتن نور تامر"
            ],
            color: "#e5b567",
            is_active: true,
            created_at: "2026-08-01T00:00:00.000Z"
        }
    ]
};

// Database Management Class
class GymStore {
    constructor() {
        this.storageKey = 'nour_gym_data_v4';
        this.currentUserKey = 'currentUser';
        this.supabase = null;
        this.isCloudActive = false;
        this.ready = this.init();
    }

    async init() {
        // 1. Initial Local Setup (Guarantees immediate zero-delay data availability)
        let local = null;
        try {
            local = JSON.parse(localStorage.getItem(this.storageKey));
        } catch (e) {}

        if (!local) {
            localStorage.setItem(this.storageKey, JSON.stringify(MOCK_DATA));
        } else {
            let changed = false;
            for (const key of Object.keys(MOCK_DATA)) {
                if (!local[key] || !Array.isArray(local[key])) {
                    local[key] = MOCK_DATA[key];
                    changed = true;
                }
            }
            if (!local.packages || local.packages.length === 0) {
                local.packages = MOCK_DATA.packages;
                changed = true;
            }
            if (changed) {
                localStorage.setItem(this.storageKey, JSON.stringify(local));
            }
        }

        // 2. Cloud Supabase Connection Check
        const cfg = window.SUPABASE_CONFIG;
        const hasValidConfig = Boolean(cfg && cfg.url && cfg.url.trim() && cfg.anonKey && cfg.anonKey.trim());

        if (hasValidConfig && window.supabase && typeof window.supabase.createClient === 'function') {
            try {
                this.supabase = window.supabase.createClient(cfg.url.trim(), cfg.anonKey.trim());
                console.log('⚡ Supabase Client initialized! Fetching cloud data...');
                const success = await this.syncFromCloud(true);
                if (success) {
                    console.log('🟢 Supabase Connected & Synchronized successfully.');
                }
            } catch (err) {
                console.warn('⚠️ Supabase connection error, falling back to local data:', err);
                this.isCloudActive = false;
            }
        } else {
            console.log('ℹ️ Running in Local Mode (Supabase keys not configured yet). Using Local Storage.');
            this.isCloudActive = false;
        }

        return this;
    }

    _safeCloud(queryPromise) {
        if (!queryPromise) return;
        return Promise.resolve(queryPromise).catch(err => {
            console.warn('⚠️ Supabase op notice:', err?.message || err);
        });
    }

    // ---------------- CLOUD SYNCHRONIZATION METHODS ----------------
    async syncFromCloud(isInitial = false) {
        if (!this.supabase) return false;
        try {
            const [
                resClients,
                resWorkouts,
                resExercises,
                resLib,
                resMeals,
                resMeasures,
                resCheckins,
                resNotifs
            ] = await Promise.all([
                this.supabase.from('clients').select('id, username, full_name, email, phone, level, status, role, created_at, last_login, age, height, weight, goal, weekly_workouts, daily_calories, protein_grams, carbs_grams, fats_grams, water_liters, food_preferences, food_allergies, vitamins_supplements, coach_notes, package_id, package_name, package_price, subscription_start, subscription_end'),
                this.supabase.from('workouts').select('id, client_id, day, title, is_visible, completed_date, completed_at, created_at'),
                this.supabase.from('workout_exercises').select('id, workout_id, exercise_name, sets, reps, rest_seconds, weight, notes, video_url, video_url_beginner, video_url_intermediate, video_url_advanced, sort_order'),
                this.supabase.from('exercise_library').select('id, name, category, video_url, video_url_beginner, video_url_intermediate, video_url_advanced, beginner, intermediate, advanced, created_at'),
                this.supabase.from('meal_plans').select('id, client_id, meal_type, meal_name, description, calories, protein, carbs, fats, sort_order, created_at'),
                this.supabase.from('measurements').select('id, client_id, weight, waist, hips, thighs, arms, chest, custom_fields, inbody_url, measured_at'),
                this.supabase.from('weekly_checkins').select('id, client_id, week_start, adherence_score, hunger_level, energy_level, sleep_quality, challenges, notes, viewed_by_coach, created_at'),
                this.supabase.from('notifications').select('id, client_id, client_name, type, checkin_id, workout_id, inbody_url, message, is_read, created_at')
            ]);

            if (resClients.error) {
                console.warn('⚠️ Supabase sync error (table query failed):', resClients.error.message);
                this.isCloudActive = false;
                return false;
            }

            const existingClients = this.getData().clients || [];
            const cloudClients = (resClients.data || []).map(cc => {
                const localC = existingClients.find(c => c.id === cc.id);
                return {
                    ...cc,
                    package_id: cc.package_id || localC?.package_id || null,
                    package_name: cc.package_name || localC?.package_name || null,
                    package_price: (cc.package_price !== undefined && cc.package_price !== null) ? cc.package_price : (localC?.package_price ?? null),
                    subscription_start: cc.subscription_start || localC?.subscription_start || null,
                    subscription_end: cc.subscription_end || localC?.subscription_end || null
                };
            });

            // Safe fetch for packages (gracefully handles if table does not exist in cloud yet)
            let cloudPackages = null;
            try {
                const resPackages = await this.supabase.from('packages').select('id, name, badge, duration_months, duration_days, price, currency, description, features, color, is_active, created_at');
                if (resPackages && !resPackages.error && Array.isArray(resPackages.data) && resPackages.data.length > 0) {
                    cloudPackages = resPackages.data.map(p => {
                        let feat = p.features;
                        if (typeof feat === 'string') {
                            try { feat = JSON.parse(feat); } catch (e) { feat = []; }
                        }
                        return { ...p, features: feat || [] };
                    });
                }
            } catch (pkgErr) {
                console.warn('ℹ️ Cloud packages table not yet initialized, using local packages store.');
            }

            if (!cloudPackages || cloudPackages.length === 0) {
                cloudPackages = (this.getData().packages && this.getData().packages.length > 0) ? this.getData().packages : MOCK_DATA.packages;
            }

            const cloudData = {
                clients: cloudClients,
                workouts: resWorkouts.data || [],
                workout_exercises: resExercises.data || [],
                exercise_library: resLib.data || [],
                meal_plans: resMeals.data || [],
                measurements: (() => {
                    const cloudNotifs = resNotifs.data || [];
                    const findInbodyUrl = (clientId, measuredAt) => {
                        const measDate = new Date(measuredAt).toISOString().split('T')[0];
                        const notif = cloudNotifs.find(n => {
                            if (n.client_id !== clientId) return false;
                            const notifDate = new Date(n.created_at).toISOString().split('T')[0];
                            return notifDate === measDate && n.message && n.message.includes('[تقرير:');
                        });
                        if (notif) {
                            const match = notif.message.match(/\[تقرير:\s*(https?:\/\/[^\]]+)\]/);
                            if (match) return match[1].trim();
                        }
                        return null;
                    };

                    return (resMeasures.data || []).map(m => {
                        const localM = (this.getData().measurements || []).find(lm => lm.id === m.id);
                        let customFields = m.custom_fields || localM?.custom_fields;
                        if (typeof customFields === 'string') {
                            try { customFields = JSON.parse(customFields); } catch (e) { customFields = []; }
                        }
                        const inbodyUrl = m.inbody_url || localM?.inbody_url || findInbodyUrl(m.client_id, m.measured_at) || null;
                        return {
                            ...m,
                            inbody_url: inbodyUrl,
                            custom_fields: customFields || []
                        };
                    });
                })(),
                weekly_checkins: resCheckins.data || [],
                notifications: resNotifs.data || [],
                packages: cloudPackages
            };

            this.saveData(cloudData);
            this.isCloudActive = true;
            window.dispatchEvent(new CustomEvent('supabase:sync', { detail: { isConnected: true } }));
            return true;
        } catch (e) {
            console.warn('⚠️ syncFromCloud exception:', e);
            this.isCloudActive = false;
            return false;
        }
    }

    async uploadLocalDataToCloud() {
        if (!this.supabase) {
            alert('يرجى وضع بيانات SUPABASE_CONFIG أولاً في supabase-config.js');
            return false;
        }
        try {
            const data = this.getData();
            if (data.clients?.length) {
                await this.supabase.from('clients').upsert(data.clients, { onConflict: 'id' });
            }
            if (data.workouts?.length) {
                await this.supabase.from('workouts').upsert(data.workouts, { onConflict: 'id' });
            }
            if (data.workout_exercises?.length) {
                await this.supabase.from('workout_exercises').upsert(data.workout_exercises, { onConflict: 'id' });
            }
            if (data.exercise_library?.length) {
                await this.supabase.from('exercise_library').upsert(data.exercise_library, { onConflict: 'id' });
            }
            if (data.meal_plans?.length) {
                await this.supabase.from('meal_plans').upsert(data.meal_plans, { onConflict: 'id' });
            }
            if (data.measurements?.length) {
                await this.supabase.from('measurements').upsert(data.measurements, { onConflict: 'id' });
            }
            if (data.weekly_checkins?.length) {
                await this.supabase.from('weekly_checkins').upsert(data.weekly_checkins, { onConflict: 'id' });
            }
            if (data.notifications?.length) {
                await this.supabase.from('notifications').upsert(data.notifications, { onConflict: 'id' });
            }
            if (data.packages?.length) {
                try {
                    await this.supabase.from('packages').upsert(data.packages, { onConflict: 'id' });
                } catch (pe) {
                    console.warn('Cloud packages upsert failed:', pe);
                }
            }

            this.isCloudActive = true;
            console.log('✅ Local data uploaded to Supabase Cloud successfully!');
            window.dispatchEvent(new CustomEvent('supabase:sync', { detail: { isConnected: true } }));
            return true;
        } catch (e) {
            console.error('❌ uploadLocalDataToCloud failed:', e);
            return false;
        }
    }

    isCloudConnected() {
        return this.isCloudActive;
    }

    getData() {
        try {
            return JSON.parse(localStorage.getItem(this.storageKey)) || MOCK_DATA;
        } catch (e) {
            return MOCK_DATA;
        }
    }

    saveData(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    resetToMockData() {
        localStorage.setItem(this.storageKey, JSON.stringify(MOCK_DATA));
        console.log('🔄 Data reset to mock demo data.');
        if (this.isCloudActive) {
            this.uploadLocalDataToCloud().then();
        }
    }

    // ---------------- VIDEO EMBEDDING HELPER ----------------
    getVideoEmbedUrl(url) {
        if (!url || typeof url !== 'string') return null;
        const clean = url.trim();
        if (!clean) return null;

        const shortMatch = clean.match(/youtu\.be\/([a-zA-Z0-9_-]+)/i);
        if (shortMatch) {
            return `https://www.youtube.com/embed/${shortMatch[1]}?autoplay=1&rel=0`;
        }

        const watchMatch = clean.match(/[?&]v=([a-zA-Z0-9_-]+)/i);
        if (watchMatch) {
            return `https://www.youtube.com/embed/${watchMatch[1]}?autoplay=1&rel=0`;
        }

        const shortsMatch = clean.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/i);
        if (shortsMatch) {
            return `https://www.youtube.com/embed/${shortsMatch[1]}?autoplay=1&rel=0`;
        }

        if (clean.includes('youtube.com/embed/')) {
            return clean;
        }

        return clean;
    }

    getVideoThumbnailUrl(url) {
        if (!url || typeof url !== 'string') return null;
        const clean = url.trim();
        if (!clean) return null;

        const shortMatch = clean.match(/youtu\.be\/([a-zA-Z0-9_-]+)/i);
        if (shortMatch) return `https://img.youtube.com/vi/${shortMatch[1]}/hqdefault.jpg`;

        const watchMatch = clean.match(/[?&]v=([a-zA-Z0-9_-]+)/i);
        if (watchMatch) return `https://img.youtube.com/vi/${watchMatch[1]}/hqdefault.jpg`;

        const shortsMatch = clean.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/i);
        if (shortsMatch) return `https://img.youtube.com/vi/${shortsMatch[1]}/hqdefault.jpg`;

        const embedMatch = clean.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/i);
        if (embedMatch) return `https://img.youtube.com/vi/${embedMatch[1]}/hqdefault.jpg`;

        return null;
    }

    // ---------------- AUTHENTICATION ----------------
    async login(username, password) {
        const cleanUser = (username || '').trim().toLowerCase();
        const cleanPass = (password || '').trim();

        // 1. If Supabase is active, check cloud credentials first
        if (this.isCloudActive && this.supabase) {
            try {
                const { data, error } = await this.supabase
                    .from('clients')
                    .select('id, username, password, full_name, email, phone, level, status, role, created_at, last_login, age, height, weight, goal, weekly_workouts, daily_calories, protein_grams, carbs_grams, fats_grams, water_liters, food_preferences, food_allergies, vitamins_supplements, coach_notes, package_id, package_name, package_price, subscription_start, subscription_end')
                    .ilike('username', cleanUser);

                if (!error && data && data.length > 0) {
                    const user = data.find(c => c.password === cleanPass);
                    if (user) {
                        const now = new Date().toISOString();
                        user.last_login = now;
                        this.updateClient(user.id, { last_login: now });
                        const sessionUser = { ...user };
                        delete sessionUser.password;
                        this.setCurrentUser(sessionUser);
                        return sessionUser;
                    }
                }
            } catch (cloudErr) {
                console.warn('Cloud login query failed, checking local store:', cloudErr);
            }
        }

        // 2. Local Fallback Verification
        const data = this.getData();
        const user = data.clients.find(c =>
            c.username.toLowerCase() === cleanUser && c.password === cleanPass
        );

        if (!user) {
            throw new Error('اسم المستخدم أو كلمة المرور غير صحيحة');
        }

        user.last_login = new Date().toISOString();
        this.updateClient(user.id, { last_login: user.last_login });

        const sessionUser = { ...user };
        delete sessionUser.password;
        this.setCurrentUser(sessionUser);

        return sessionUser;
    }

    getCurrentUser() {
        try {
            const u = localStorage.getItem(this.currentUserKey);
            return u ? JSON.parse(u) : null;
        } catch (e) {
            return null;
        }
    }

    setCurrentUser(user) {
        localStorage.setItem(this.currentUserKey, JSON.stringify(user));
    }

    logout() {
        localStorage.removeItem(this.currentUserKey);
        window.location.href = 'login.html';
    }

    requireAuth(requiredRole = null) {
        const user = this.getCurrentUser();
        if (!user) {
            window.location.replace('login.html');
            return null;
        }

        if (requiredRole === 'admin') {
            if (user.role !== 'admin' && user.status !== 'admin') {
                window.location.replace('client-dashboard.html');
                return null;
            }
        }
        return user;
    }

    // ---------------- CLIENTS CRUD ----------------
    getClients(includeAdmins = false) {
        const data = this.getData();
        if (includeAdmins) return data.clients;
        return data.clients.filter(c => c.status !== 'admin' && c.role !== 'admin');
    }

    getClient(id) {
        const data = this.getData();
        return data.clients.find(c => c.id === id) || null;
    }

    createClient(clientData) {
        const data = this.getData();
        const cleanUsername = clientData.username.trim().toLowerCase();

        if (data.clients.some(c => c.username.toLowerCase() === cleanUsername)) {
            throw new Error('اسم المستخدم هذا مستخدم بالفعل، برجاء اختيار اسم آخر');
        }

        const newClient = {
            id: 'client-' + Date.now(),
            username: cleanUsername,
            password: clientData.password.trim(),
            full_name: clientData.full_name.trim(),
            email: clientData.email || '',
            phone: clientData.phone || '',
            level: clientData.level || 'Beginner',
            status: 'active',
            role: 'client',
            age: clientData.age ? parseInt(clientData.age) : null,
            height: clientData.height ? parseFloat(clientData.height) : null,
            weight: clientData.weight ? parseFloat(clientData.weight) : null,
            goal: clientData.goal || 'خسارة دهون ولياقة',
            weekly_workouts: clientData.weekly_workouts ? parseInt(clientData.weekly_workouts) : 3,
            daily_calories: clientData.daily_calories ? parseInt(clientData.daily_calories) : 1600,
            protein_grams: clientData.protein_grams ? parseInt(clientData.protein_grams) : 120,
            carbs_grams: clientData.carbs_grams ? parseInt(clientData.carbs_grams) : 150,
            fats_grams: clientData.fats_grams ? parseInt(clientData.fats_grams) : 45,
            water_liters: clientData.water_liters ? parseFloat(clientData.water_liters) : 2.5,
            food_preferences: clientData.food_preferences || '',
            food_allergies: clientData.food_allergies || '',
            vitamins_supplements: clientData.vitamins_supplements || '',
            coach_notes: clientData.coach_notes || '',
            package_id: clientData.package_id || null,
            package_name: clientData.package_name || '',
            package_price: clientData.package_price ? parseFloat(clientData.package_price) : null,
            subscription_start: clientData.subscription_start || null,
            subscription_end: clientData.subscription_end || null,
            created_at: new Date().toISOString(),
            last_login: null
        };

        data.clients.push(newClient);

        let initialMeasurement = null;
        if (newClient.weight) {
            initialMeasurement = {
                id: 'm-' + Date.now(),
                client_id: newClient.id,
                weight: newClient.weight,
                waist: 0,
                hips: 0,
                thighs: 0,
                arms: 0,
                chest: 0,
                custom_fields: [],
                measured_at: new Date().toISOString()
            };
            data.measurements.push(initialMeasurement);
        }

        this.saveData(data);

        // Async Cloud Sync
        if (this.isCloudActive && this.supabase) {
            this._safeCloud(
                Promise.resolve(this.supabase.from('clients').insert([newClient])).then(() => {
                    if (initialMeasurement) {
                        this._safeCloud(this.supabase.from('measurements').insert([initialMeasurement]));
                    }
                })
            );
        }

        return newClient;
    }

    updateClient(id, updates) {
        const data = this.getData();
        const idx = data.clients.findIndex(c => c.id === id);
        if (idx === -1) return null;

        data.clients[idx] = { ...data.clients[idx], ...updates };
        this.saveData(data);

        const current = this.getCurrentUser();
        if (current && current.id === id) {
            const updated = { ...data.clients[idx] };
            delete updated.password;
            this.setCurrentUser(updated);
        }

        // Async Cloud Sync
        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('clients').update(updates).eq('id', id));
        }

        return data.clients[idx];
    }

    deleteClient(id) {
        const data = this.getData();
        data.clients = data.clients.filter(c => c.id !== id);
        data.workouts = data.workouts.filter(w => w.client_id !== id);
        data.meal_plans = data.meal_plans.filter(m => m.client_id !== id);
        data.measurements = data.measurements.filter(m => m.client_id !== id);
        data.weekly_checkins = data.weekly_checkins.filter(ch => ch.client_id !== id);
        data.notifications = data.notifications.filter(n => n.client_id !== id);
        this.saveData(data);

        // Async Cloud Sync (Cascade delete handled automatically if foreign keys set)
        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('clients').delete().eq('id', id));
        }

        return true;
    }

    toggleClientStatus(id) {
        const data = this.getData();
        const client = data.clients.find(c => c.id === id);
        if (client) {
            client.status = (client.status === 'paused' || client.status === 'suspended') ? 'active' : 'paused';
            client.account_status = client.status;
            this.saveData(data);

            if (this.isCloudActive && this.supabase) {
                this._safeCloud(this.supabase.from('clients').update({ status: client.status }).eq('id', id));
            }
            return client;
        }
        return null;
    }

    // ---------------- WORKOUTS & EXERCISES ----------------
    getWorkouts(clientId) {
        const data = this.getData();
        return data.workouts.filter(w => w.client_id === clientId);
    }

    getWorkout(workoutId) {
        const data = this.getData();
        return data.workouts.find(w => w.id === workoutId);
    }

    addWorkout(workoutData) {
        const data = this.getData();
        const newWorkout = {
            id: 'w-' + Date.now(),
            client_id: workoutData.client_id,
            day: workoutData.day || 'اليوم الأول',
            title: workoutData.title || 'تمرينة جديدة',
            is_visible: workoutData.is_visible !== undefined ? workoutData.is_visible : true,
            created_at: new Date().toISOString()
        };
        data.workouts.push(newWorkout);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('workouts').insert([newWorkout]));
        }

        return newWorkout;
    }

    updateWorkout(id, updates) {
        const data = this.getData();
        const idx = data.workouts.findIndex(w => w.id === id);
        if (idx !== -1) {
            data.workouts[idx] = { ...data.workouts[idx], ...updates };
            this.saveData(data);

            if (this.isCloudActive && this.supabase) {
                this._safeCloud(this.supabase.from('workouts').update(updates).eq('id', id));
            }
            return data.workouts[idx];
        }
        return null;
    }

    deleteWorkout(id) {
        const data = this.getData();
        data.workouts = data.workouts.filter(w => w.id !== id);
        data.workout_exercises = data.workout_exercises.filter(we => we.workout_id !== id);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('workouts').delete().eq('id', id));
        }
    }

    completeWorkout(workoutId, clientId = null) {
        const data = this.getData();
        const workout = data.workouts.find(w => w.id === workoutId);
        if (workout) {
            const today = new Date().toLocaleDateString('en-CA');
            workout.completed_date = today;
            workout.completed_at = new Date().toISOString();
            
            const targetClientId = clientId || workout.client_id;
            const client = data.clients.find(c => c.id === targetClientId);
            const clientName = client ? client.full_name : 'العميلة';

            if (!data.notifications) data.notifications = [];
            const notif = {
                id: 'notif-' + Date.now(),
                client_id: targetClientId,
                client_name: clientName,
                type: 'workout_completed',
                workout_id: workoutId,
                message: `${clientName} أتمت بنجاح تمرين: "${workout.title}" 🔥`,
                is_read: false,
                created_at: new Date().toISOString()
            };
            data.notifications.unshift(notif);
            
            this.saveData(data);

            if (this.isCloudActive && this.supabase) {
                this._safeCloud(this.supabase.from('workouts').update({
                    completed_date: workout.completed_date,
                    completed_at: workout.completed_at
                }).eq('id', workoutId));

                this._safeCloud(this.supabase.from('notifications').insert([notif]));
            }

            return workout;
        }
        return null;
    }

    getWorkoutExercises(workoutId) {
        const data = this.getData();
        return data.workout_exercises
            .filter(we => we.workout_id === workoutId)
            .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
    }

    addWorkoutExercise(exerciseData) {
        const data = this.getData();
        const currentCount = data.workout_exercises.filter(we => we.workout_id === exerciseData.workout_id).length;

        const newEx = {
            id: 'we-' + Date.now(),
            workout_id: exerciseData.workout_id,
            exercise_name: exerciseData.exercise_name || 'تمرين جديد',
            sets: exerciseData.sets ? parseInt(exerciseData.sets) : 3,
            reps: exerciseData.reps || '10-12',
            rest_seconds: exerciseData.rest_seconds ? parseInt(exerciseData.rest_seconds) : 45,
            weight: exerciseData.weight ? parseFloat(exerciseData.weight) : 0,
            notes: exerciseData.notes || '',
            video_url_beginner: exerciseData.video_url_beginner || '',
            video_url_intermediate: exerciseData.video_url_intermediate || exerciseData.video_url || '',
            video_url_advanced: exerciseData.video_url_advanced || '',
            video_url: exerciseData.video_url_intermediate || exerciseData.video_url || '',
            sort_order: currentCount + 1
        };
        data.workout_exercises.push(newEx);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('workout_exercises').insert([newEx]));
        }

        return newEx;
    }

    deleteWorkoutExercise(id) {
        const data = this.getData();
        data.workout_exercises = data.workout_exercises.filter(we => we.id !== id);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('workout_exercises').delete().eq('id', id));
        }
    }

    // ---------------- EXERCISE LIBRARY ----------------
    getExerciseLibrary() {
        const data = this.getData();
        return data.exercise_library || [];
    }

    getExercises() {
        return this.getExerciseLibrary();
    }

    addExerciseToLibrary(exData) {
        const data = this.getData();
        const newEx = {
            id: 'el-' + Date.now(),
            name: exData.name,
            category: exData.category || 'أخرى',
            beginner: exData.beginner !== undefined ? exData.beginner : true,
            intermediate: exData.intermediate !== undefined ? exData.intermediate : true,
            advanced: exData.advanced !== undefined ? exData.advanced : true,
            video_url_beginner: exData.video_url_beginner || '',
            video_url_intermediate: exData.video_url_intermediate || exData.video_url || '',
            video_url_advanced: exData.video_url_advanced || '',
            video_url: exData.video_url_intermediate || exData.video_url || '',
            created_at: new Date().toISOString()
        };
        data.exercise_library.push(newEx);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('exercise_library').insert([newEx]));
        }

        return newEx;
    }

    updateExerciseLibrary(id, updates) {
        const data = this.getData();
        const idx = data.exercise_library.findIndex(e => e.id === id);
        if (idx !== -1) {
            data.exercise_library[idx] = { ...data.exercise_library[idx], ...updates };
            this.saveData(data);

            if (this.isCloudActive && this.supabase) {
                this._safeCloud(this.supabase.from('exercise_library').update(updates).eq('id', id));
            }
            return data.exercise_library[idx];
        }
        return null;
    }

    deleteExerciseFromLibrary(id) {
        const data = this.getData();
        data.exercise_library = (data.exercise_library || []).filter(e => e.id !== id);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('exercise_library').delete().eq('id', id));
        }
        return true;
    }

    // ---------------- MEAL PLANS ----------------
    getMealPlan(clientId) {
        const data = this.getData();
        return data.meal_plans
            .filter(mp => mp.client_id === clientId)
            .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
    }

    addMeal(mealData) {
        const data = this.getData();
        const newMeal = {
            id: 'mp-' + Date.now(),
            client_id: mealData.client_id,
            meal_type: mealData.meal_type || 'وجبة',
            meal_name: mealData.meal_name || 'وجبة جديدة',
            description: mealData.description || '',
            calories: mealData.calories ? parseInt(mealData.calories) : 0,
            protein: mealData.protein ? parseInt(mealData.protein) : 0,
            carbs: mealData.carbs ? parseInt(mealData.carbs) : 0,
            fats: mealData.fats ? parseInt(mealData.fats) : 0,
            sort_order: (data.meal_plans.filter(m => m.client_id === mealData.client_id).length) + 1,
            created_at: new Date().toISOString()
        };
        data.meal_plans.push(newMeal);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('meal_plans').insert([newMeal]));
        }

        return newMeal;
    }

    deleteMeal(id) {
        const data = this.getData();
        data.meal_plans = data.meal_plans.filter(mp => mp.id !== id);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('meal_plans').delete().eq('id', id));
        }
    }

    // ---------------- MEASUREMENTS (STANDARD + CUSTOM) ----------------
    getMeasurements(clientId) {
        const data = this.getData();
        const notifs = (data.notifications || []).filter(n => n.client_id === clientId);
        return (data.measurements || [])
            .filter(m => m.client_id === clientId)
            .map(m => {
                if (!m.inbody_url && notifs.length > 0) {
                    const mDate = new Date(m.measured_at).toISOString().split('T')[0];
                    const matched = notifs.find(n => {
                        const nDate = new Date(n.created_at).toISOString().split('T')[0];
                        return (nDate === mDate || (m.weight && n.message && n.message.includes(m.weight + ' كجم'))) &&
                               (n.type === 'inbody_uploaded' || (n.message && n.message.includes('[تقرير:')));
                    }) || notifs.find(n => n.type === 'inbody_uploaded' || (n.message && n.message.includes('[تقرير:')));
                    if (matched) {
                        const match = (matched.message || '').match(/\[تقرير:\s*(https?:\/\/[^\]]+)\]/);
                        if (match) m.inbody_url = match[1].trim();
                        else if (matched.inbody_url) m.inbody_url = matched.inbody_url;
                    }
                }
                return m;
            })
            .sort((a, b) => new Date(b.measured_at) - new Date(a.measured_at));
    }

    addMeasurement(clientId, mData) {
        const data = this.getData();
        const customFields = Array.isArray(mData.custom_fields) ? mData.custom_fields : [];

        const newM = {
            id: 'm-' + Date.now(),
            client_id: clientId,
            weight: parseFloat(mData.weight) || 0,
            waist: parseFloat(mData.waist) || 0,
            hips: parseFloat(mData.hips) || 0,
            thighs: parseFloat(mData.thighs) || 0,
            arms: parseFloat(mData.arms) || 0,
            chest: parseFloat(mData.chest) || 0,
            custom_fields: customFields,
            inbody_url: mData.inbody_url || null,
            measured_at: mData.measured_at || new Date().toISOString()
        };
        data.measurements.unshift(newM);

        const client = data.clients.find(c => c.id === clientId);
        if (client && newM.weight) {
            client.weight = newM.weight;
        }

        const clientName = client ? client.full_name : 'عميلة';
        let notif = null;
        if (newM.inbody_url) {
            notif = {
                id: 'notif-' + Date.now(),
                client_id: clientId,
                client_name: clientName,
                type: 'inbody_uploaded',
                inbody_url: newM.inbody_url,
                message: `${clientName} سجّلت قياسات جديدة وأرفقت تقرير InBody حديث 📄⚖️`,
                is_read: false,
                created_at: new Date().toISOString()
            };
            if (!data.notifications) data.notifications = [];
            data.notifications.unshift(notif);
        }

        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            const baseRow = {
                id: newM.id,
                client_id: newM.client_id,
                weight: newM.weight,
                waist: newM.waist,
                hips: newM.hips,
                thighs: newM.thighs,
                arms: newM.arms,
                chest: newM.chest,
                measured_at: newM.measured_at
            };

            // Attempt full insert first (if inbody_url / custom_fields columns exist in Supabase)
            Promise.resolve(this.supabase.from('measurements').insert([newM])).then(res => {
                if (res && res.error) {
                    console.warn('ℹ️ measurements table using base schema fallback:', res.error.message);
                    return Promise.resolve(this.supabase.from('measurements').insert([baseRow]));
                }
            }).catch(() => {
                return Promise.resolve(this.supabase.from('measurements').insert([baseRow])).catch(() => {});
            }).then(() => {
                if (client && newM.weight) {
                    this._safeCloud(this.supabase.from('clients').update({ weight: newM.weight }).eq('id', clientId));
                }
            });

            if (notif) {
                const cloudNotif = {
                    id: notif.id,
                    client_id: notif.client_id,
                    client_name: notif.client_name,
                    type: notif.type,
                    message: notif.inbody_url ? `${notif.message} [تقرير: ${notif.inbody_url}]` : notif.message,
                    is_read: false,
                    created_at: notif.created_at
                };
                this._safeCloud(this.supabase.from('notifications').insert([cloudNotif]));
            }
        }

        return newM;
    }

    // ---------------- CHECK-INS ----------------
    getCheckins(clientId) {
        const data = this.getData();
        const checkins = data.weekly_checkins || [];
        if (clientId) {
            return checkins
                .filter(c => c.client_id === clientId)
                .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        }
        return checkins.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    getWeeklyCheckins(clientId) {
        return this.getCheckins(clientId);
    }

    addCheckin(clientId, checkinData) {
        const data = this.getData();
        const client = data.clients.find(c => c.id === clientId);
        const clientName = client ? client.full_name : 'عميلة';

        const newChk = {
            id: 'chk-' + Date.now(),
            client_id: clientId,
            week_start: checkinData.week_start || new Date().toISOString().split('T')[0],
            adherence_score: parseInt(checkinData.adherence_score) || 10,
            hunger_level: parseInt(checkinData.hunger_level) || 5,
            energy_level: parseInt(checkinData.energy_level) || 8,
            sleep_quality: parseInt(checkinData.sleep_quality) || 7,
            challenges: checkinData.challenges || '',
            notes: checkinData.notes || '',
            created_at: new Date().toISOString(),
            viewed_by_coach: false
        };

        data.weekly_checkins.unshift(newChk);

        const notif = {
            id: 'notif-' + Date.now(),
            client_id: clientId,
            client_name: clientName,
            type: 'checkin_submitted',
            checkin_id: newChk.id,
            message: `${clientName} أرسلت تقرير المتابعة الأسبوعي (Check-in) بنسبة التزام ${newChk.adherence_score}/10 📋`,
            is_read: false,
            created_at: new Date().toISOString()
        };

        data.notifications.unshift(notif);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('weekly_checkins').insert([newChk]));
            this._safeCloud(this.supabase.from('notifications').insert([notif]));
        }

        return newChk;
    }

    logWorkoutCompletion(clientId, workoutTitle) {
        const data = this.getData();
        const client = data.clients.find(c => c.id === clientId);
        const clientName = client ? client.full_name : 'العميلة';

        const notif = {
            id: 'notif-' + Date.now(),
            client_id: clientId,
            client_name: clientName,
            type: 'workout_completed',
            message: `${clientName} أتمت بنجاح تمرين: "${workoutTitle}" 🔥`,
            is_read: false,
            created_at: new Date().toISOString()
        };

        data.notifications.unshift(notif);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('notifications').insert([notif]));
        }
    }

    // ---------------- NOTIFICATIONS ----------------
    getNotifications() {
        const data = this.getData();
        return data.notifications || [];
    }

    markCheckinViewed(checkinId) {
        const data = this.getData();
        const ch = (data.weekly_checkins || []).find(c => c.id === checkinId);
        if (ch) {
            ch.viewed_by_coach = true;
            this.saveData(data);

            if (this.isCloudActive && this.supabase) {
                this._safeCloud(this.supabase.from('weekly_checkins').update({ viewed_by_coach: true }).eq('id', checkinId));
            }
        }
    }

    markNotificationRead(id) {
        const data = this.getData();
        const notif = data.notifications.find(n => n.id === id);
        if (notif) {
            notif.is_read = true;
            this.saveData(data);

            if (this.isCloudActive && this.supabase) {
                this._safeCloud(this.supabase.from('notifications').update({ is_read: true }).eq('id', id));
            }
        }
    }

    markAllNotificationsRead() {
        const data = this.getData();
        data.notifications.forEach(n => n.is_read = true);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('notifications').update({ is_read: true }).eq('is_read', false));
        }
    }

    // ---------------- PACKAGES & SUBSCRIPTIONS ----------------
    getPackages() {
        const data = this.getData();
        return data.packages || [];
    }

    getPackage(id) {
        const pkgs = this.getPackages();
        return pkgs.find(p => p.id === id) || null;
    }

    addPackage(packageData) {
        const data = this.getData();
        if (!data.packages) data.packages = [];

        let featList = [];
        if (Array.isArray(packageData.features)) {
            featList = packageData.features;
        } else if (typeof packageData.features === 'string') {
            featList = packageData.features.split('\n').map(s => s.trim()).filter(Boolean);
        }

        const newPkg = {
            id: 'pkg-' + Date.now(),
            name: (packageData.name || '').trim(),
            badge: (packageData.badge || packageData.name || '').trim(),
            duration_months: parseInt(packageData.duration_months) || 1,
            duration_days: parseInt(packageData.duration_days) || 30,
            price: packageData.price ? parseFloat(packageData.price) : 0,
            currency: packageData.currency || 'ج.م',
            description: (packageData.description || '').trim(),
            features: featList,
            color: packageData.color || '#ec6a9c',
            is_active: true,
            created_at: new Date().toISOString()
        };

        data.packages.unshift(newPkg);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('packages').insert([newPkg]));
        }

        return newPkg;
    }

    updatePackage(id, updates) {
        const data = this.getData();
        if (!data.packages) data.packages = [];
        const idx = data.packages.findIndex(p => p.id === id);
        if (idx === -1) return null;

        if (updates.features && typeof updates.features === 'string') {
            updates.features = updates.features.split('\n').map(s => s.trim()).filter(Boolean);
        }

        data.packages[idx] = { ...data.packages[idx], ...updates };
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('packages').update(updates).eq('id', id));
        }

        return data.packages[idx];
    }

    deletePackage(id) {
        const data = this.getData();
        if (!data.packages) return true;
        data.packages = data.packages.filter(p => p.id !== id);
        this.saveData(data);

        if (this.isCloudActive && this.supabase) {
            this._safeCloud(this.supabase.from('packages').delete().eq('id', id));
        }

        return true;
    }

    assignClientPackage(clientId, packageId, startDateStr, customPrice) {
        const client = this.getClient(clientId);
        if (!client) throw new Error('العميلة غير موجودة');

        if (!packageId) {
            return this.updateClient(clientId, {
                package_id: null,
                package_name: null,
                package_price: null,
                subscription_start: null,
                subscription_end: null
            });
        }

        const pkg = this.getPackage(packageId);
        if (!pkg) throw new Error('الباقة المحددة غير موجودة');

        let startDate = new Date();
        if (startDateStr) {
            const parts = startDateStr.split('-');
            if (parts.length === 3) {
                startDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
            } else {
                startDate = new Date(startDateStr);
            }
        }

        const y = startDate.getFullYear();
        const m = String(startDate.getMonth() + 1).padStart(2, '0');
        const d = String(startDate.getDate()).padStart(2, '0');
        const startISO = `${y}-${m}-${d}`;

        const endDate = new Date(startDate.getTime());
        endDate.setDate(endDate.getDate() + (pkg.duration_days || 30));
        const ey = endDate.getFullYear();
        const em = String(endDate.getMonth() + 1).padStart(2, '0');
        const ed = String(endDate.getDate()).padStart(2, '0');
        const endISO = `${ey}-${em}-${ed}`;

        const updates = {
            package_id: pkg.id,
            package_name: pkg.name,
            package_price: customPrice !== undefined && customPrice !== null && customPrice !== '' ? parseFloat(customPrice) : pkg.price,
            subscription_start: startISO,
            subscription_end: endISO
        };

        return this.updateClient(clientId, updates);
    }

    getClientSubscriptionInfo(client) {
        if (!client) return { hasPackage: false };

        if (!client.package_id && !client.package_name) {
            return {
                hasPackage: false,
                status: 'none',
                label: 'بدون باقة',
                daysLeft: 0,
                totalDays: 0,
                progressPercent: 0,
                startDate: null,
                endDate: null
            };
        }

        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        let endDate = null;
        if (client.subscription_end) {
            const parts = client.subscription_end.split('-');
            if (parts.length === 3) {
                endDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
            } else {
                endDate = new Date(client.subscription_end);
            }
        }

        let startDate = null;
        if (client.subscription_start) {
            const parts = client.subscription_start.split('-');
            if (parts.length === 3) {
                startDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
            } else {
                startDate = new Date(client.subscription_start);
            }
        }

        const msPerDay = 1000 * 60 * 60 * 24;
        let daysLeft = 30;
        let totalDays = 30;

        if (endDate) {
            const diffMs = endDate.getTime() - today.getTime();
            daysLeft = Math.round(diffMs / msPerDay);
        }

        if (startDate && endDate) {
            totalDays = Math.max(1, Math.round((endDate.getTime() - startDate.getTime()) / msPerDay));
        }

        const daysElapsed = Math.max(0, totalDays - Math.max(0, daysLeft));
        const progressPercent = Math.min(100, Math.max(0, Math.round((daysElapsed / totalDays) * 100)));

        let status = 'active';
        let label = 'نشط';
        let badgeClass = 'status-active';

        if (daysLeft < 0) {
            status = 'expired';
            label = 'منتهي';
            badgeClass = 'status-expired';
        } else if (daysLeft <= 7) {
            status = 'expiring';
            label = 'قارب على الانتهاء';
            badgeClass = 'status-expiring';
        }

        let daysText = '';
        if (daysLeft < 0) {
            daysText = `منتهي منذ ${Math.abs(daysLeft)} يوم`;
        } else if (daysLeft === 0) {
            daysText = 'ينتهي اليوم';
        } else {
            daysText = `متبقي ${daysLeft} يوم`;
        }

        return {
            hasPackage: true,
            packageId: client.package_id,
            packageName: client.package_name || 'باقة معتمدة',
            price: client.package_price,
            startDate: client.subscription_start,
            endDate: client.subscription_end,
            daysLeft,
            daysText,
            totalDays,
            daysElapsed,
            progressPercent,
            status,
            label,
            badgeClass
        };
    }
}

// Global Singleton Instance
window.DB = new GymStore();

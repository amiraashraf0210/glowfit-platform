/**
 * منصة GlowFit — التدريب والتغذية النسائية
 * إعدادات الاتصال السحابي (Supabase + Google Drive)
 * 
 * ١. إعدادات Supabase (قاعدة البيانات الأساسية):
 * - Project URL و anon key من لوحة تحكم Supabase (Settings -> API).
 * 
 * ٢. إعدادات Google Drive (لحفظ صور وتقارير InBody تلقائياً):
 * - رابط Web app URL الناتج من نشر كود `google-drive-script.gs` على script.google.com.
 * - عند ترك الرابط فارغاً، ستعمل المنصة تلقائياً بنظام حفظ الصور محلياً كنسخة مضغوطة.
 */

window.SUPABASE_CONFIG = {
    // تم ربط رابط مشروعكِ ومفتاح الوصول السحابي بنجاح:
    url: 'https://wsbpwywllxwzhsapngtc.supabase.co',

    // مفتاح anon public السحابي:
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndzYnB3eXdsbHh3emhzYXBuZ3RjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgzNzYwOTAsImV4cCI6MjEwMzk1MjA5MH0.N4LKZhYGhPXHd3IUeBowidEMZ-2ijS2JQ8brPdbGU_4'
};

window.GOOGLE_DRIVE_CONFIG = {
    // تم ربط رابط Google Apps Script Web App الخاص بالكابتن بنجاح:
    scriptUrl: 'https://script.google.com/macros/s/AKfycbxHkMx7OYbX1r-3XqX8bR_yBVQJCBBF6_Xt8mAqC7m5NBKcT71BLHVReamFHL-hzYFA4Q/exec'
};

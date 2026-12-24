/**
 * نسخة نموذجية لإعدادات الاتصال السحابي
 * انسخي الملف باسم supabase-config.js وضعي القيم الخاصة بمشروعك.
 * تنبيه: لا تضعي SERVICE_ROLE_KEY أبداً في كود الواجهة الأمامية!
 */

window.SUPABASE_CONFIG = {
    url: 'https://YOUR_PROJECT_REF.supabase.co',
    anonKey: 'YOUR_SUPABASE_ANON_PUBLIC_KEY'
};

window.GOOGLE_DRIVE_CONFIG = {
    scriptUrl: '',
    // اختياري: يجب أن يطابق UPLOAD_SECRET في Script Properties داخل Apps Script
    uploadSecret: ''
};

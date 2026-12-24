# منصة GlowFit — التدريب والتغذية النسائية

منصة متابعة وتدريب رياضي وغذائي للمشتركات، مبنية بـ HTML/CSS/JS ومربوطة بـ Supabase و Google Drive (اختياري).

## التشغيل محلياً (Local)

لأن المشروع ملفات Static، شغّليه بسيرفر محلي بسيط (ماتفتحيش `login.html` بـ `file://`):

### الطريقة 1: باستخدام Node
```bash
npx serve .
```
ثم افتحي الرابط اللي يظهر في التيرمينال (غالباً `http://localhost:3000`).

### الطريقة 2: باستخدام VS Code
ثبّتي إضافة **Live Server**، واضغطي كليك يمين على `login.html` ← **Open with Live Server**.

### بيانات الدخول الافتراضية (للتجربة المحلية)
- **الكابتن (Admin):** اسم المستخدم `coach` | كلمة المرور `123`
- **مشتركة تجريبية:** `sara` أو `mariam` أو `yasmine` أو `nada` | كلمة المرور `123`

> غيّري كلمة مرور الكابتن فوراً قبل أي استخدام حقيقي!

## الرفع على GitHub

```bash
git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git
git branch -M main
git push -u origin main
```

## النشر على Vercel

1. ادخلي على [vercel.com](https://vercel.com) ← **Add New Project**.
2. اختاري الـ Repository اللي رفعتيه على GitHub.
3. سيبي الـ Framework Preset على **Other** واضغطي **Deploy**.
4. ملف `vercel.json` هيحوّل الرابط الرئيسي `/` تلقائياً إلى `/login.html` ويضيف الـ Security Headers.

## تفعيل الأمان الحقيقي في الإنتاج (Production)

1. نفّذي `supabase-rls-secure.sql` في **Supabase SQL Editor** بعد إنشاء حسابات المستخدمين في **Supabase Auth**.
2. في `google-drive-script.gs`: ضيفي Script Property باسم `UPLOAD_SECRET` في إعدادات Apps Script لمنع أي رفع غير مصرح به.
3. لتخزين صور **InBody** الخاصة بالمشتركات بأعلى خصوصية، يُنصح باستخدام **Supabase Storage Private Bucket** مع Signed URLs بدلاً من روابط Google Drive العامة.
4. لا تضعي أبداً `SERVICE_ROLE_KEY` داخل كود الواجهة الأمامية.

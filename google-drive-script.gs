/**
 * ==============================================================================
 * منصة كابتن نور تامر - C Nour Tamer
 * كود Google Apps Script لرفع تقارير InBody وصور المشتركات تلقائياً في Google Drive
 * ==============================================================================
 * 
 * خطوات التفعيل في دقيقتين فقط:
 * 1. افتحي الرابط: https://script.google.com وسجلي بحساب Google الخاص بكِ (كابتن نور).
 * 2. اضغطي على "New project" (مشروع جديد).
 * 3. امسحي الكود الموجود والصقي هذا الكود بالكامل مكانه.
 * 4. اضغطي على زر "Deploy" (نشر) بالأعلى واختر "New deployment" (نشر جديد).
 * 5. اضغطي على أيقونة الترس بجانب "Select type" واختر "Web app" (تطبيق ويب).
 * 6. في حقل "Execute as" اختر: "Me" (حسابكِ).
 * 7. في حقل "Who has access" اختر: "Anyone" (أي شخص). **(مهم جداً لكي يتمكن المتصفح من إرسال الصور)**
 * 8. اضغطي "Deploy" وامنحي الصلاحيات لحسابكِ (Authorize access).
 * 9. انسخي الرابط المعطى "Web app URL" وضعيه داخل ملف `supabase-config.js` في `GOOGLE_DRIVE_CONFIG.scriptUrl`.
 * 
 * مبروك! سيقوم هذا السكربت تلقائياً بإنشاء مجلد رئيسي باسم:
 * "C Nour Tamer - متابعات المشتركات و InBody"
 * وداخله مجلد منفصل باسم كل مشتركة يتم حفظ تقاريرها بداخله تلقائياً.
 */

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ status: "error", message: "No post data received" });
    }

    var requestData = JSON.parse(e.postData.contents);

    // 0. التحقق من المفتاح السري (Secret Token) لمنع أي رفع عشوائي غير مصرح به
    // ضيفيه من Project Settings -> Script Properties باسم: UPLOAD_SECRET
    var expectedSecret = PropertiesService.getScriptProperties().getProperty('UPLOAD_SECRET');
    if (expectedSecret && requestData.uploadSecret !== expectedSecret) {
      return jsonResponse({ status: "error", message: "Unauthorized" });
    }

    var clientName = String(requestData.clientName || "مشتركة").trim().replace(/[\\/:*?"<>|]/g, '_');
    var base64Data = requestData.base64Data; // data:image/jpeg;base64,...
    var fileType = String(requestData.fileType || "InBody").replace(/[^a-zA-Z0-9_-]/g, '');
    var timeStamp = Utilities.formatDate(new Date(), "GMT+2", "yyyy-MM-dd_HH-mm");
    var fileName = fileType + "_" + timeStamp + ".jpg";

    if (!base64Data) {
      return jsonResponse({ status: "error", message: "Base64 data missing" });
    }

    // 1. البحث عن المجلد الرئيسي أو إنشائه في Google Drive
    var rootFolderName = "C Nour Tamer - متابعات المشتركات و InBody";
    var rootFolders = DriveApp.getFoldersByName(rootFolderName);
    var rootFolder = rootFolders.hasNext() ? rootFolders.next() : DriveApp.createFolder(rootFolderName);

    // 2. البحث عن مجلد باسم المشتركة أو إنشائه
    var clientFolders = rootFolder.getFoldersByName(clientName);
    var clientFolder = clientFolders.hasNext() ? clientFolders.next() : rootFolder.createFolder(clientName);

    // 3. فك تشفير الصورة وحفظها داخل مجلد المشتركة
    var commaIndex = base64Data.indexOf('base64,');
    var rawBase64 = commaIndex > -1 ? base64Data.substring(commaIndex + 7) : base64Data;
    var contentType = "image/jpeg";
    if (base64Data.indexOf('image/png') > -1) contentType = "image/png";
    if (base64Data.indexOf('image/webp') > -1) contentType = "image/webp";

    var decodedBytes = Utilities.base64Decode(rawBase64);
    var blob = Utilities.newBlob(decodedBytes, contentType, fileName);
    var file = clientFolder.createFile(blob);

    // الخيار الآمن لخصوصية المشتركات: PRIVATE (الكابتن فقط تشوف الملف داخل Drive)
    // ملاحظة: لو محتاجة عرض الصورة داخل المنصة يفضل نقل صور InBody إلى Supabase Storage Private Bucket مع Signed URLs
    file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);

    var fileId = file.getId();
    var viewUrl = file.getUrl();
    var directImageUrl = "https://lh3.googleusercontent.com/d/" + fileId;

    return jsonResponse({
      status: "success",
      fileId: fileId,
      fileName: fileName,
      clientName: clientName,
      viewUrl: viewUrl,
      directImageUrl: directImageUrl
    });

  } catch (err) {
    console.error("Upload error:", err);
    return jsonResponse({
      status: "error",
      message: "حدث خطأ أثناء رفع الملف، يرجى المحاولة لاحقاً."
    });
  }
}

// دالة مساعدة لتسهيل فحص الرابط والتأكد من أنه يعمل
function doGet(e) {
  return jsonResponse({
    status: "ok",
    message: "Google Drive Upload Webhook for C Nour Tamer is active and ready!"
  });
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

# دليل تفعيل إشعارات Firebase Cloud Messaging (FCM) — ABYSS VOID v3.2

تم تجهيز ملف `firebase-messaging-sw.js` بالفعل ببيانات مشروعك على Firebase (`nnnnnn-91740`) وتعديل حفظ الاشتراك تلقائياً في Firestore.

## الخطوة 1: استخراج مفتاح VAPID (مجاني)
1. افتح [Firebase Console](https://console.firebase.google.com/) وادخل إلى مشروعك **`nnnnnn-91740`**.
2. اذهب إلى **Project settings** (أيقونة الترس) ← تبويب **Cloud Messaging**.
3. انزل إلى قسم **Web configuration** ← **Web Push certificates**.
4. اضغط **Generate key pair** ثم انسخ المفتاح الطويل (**Key pair**).

## الخطوة 2: تفعيل الإشعارات داخل التطبيق
1. ارفع محتويات مجلد التطبيق على استضافة **HTTPS** (مثل **GitHub Pages** أو **Cloudflare Pages** أو **Vercel**).
2. افتح التطبيق ← **الإعدادات** ← **الإشعارات و Web Push**.
3. الصق مفتاح **VAPID Key** في الخانة المخصصة ثم اضغط **تفعيل Web Push**.
4. سيُحفظ اشتراك الجهاز تلقائياً داخل Firestore في المسار:
   `artifacts/abyssal-chat-app/public/data/push_subscriptions/{userKey}`

## الخطوة 3: إرسال الإشعار عند وصول رسالة جديدة (والتطبيق مقفول)
يمكنك ربط إرسال الإشعار بأي خادم خفيف يقرأ `push_subscriptions` عند إضافة رسالة جديدة في `artifacts/abyssal-chat-app/public/data/messages/{msgId}` (مثل **Cloudflare Workers** أو **Firebase Cloud Functions** باستخدام مكتبة `web-push` أو `firebase-admin`).

## ملاحظة مهمة حول الصوت المخصص والتطبيق مقفول
- عندما يكون التطبيق **مفتوحاً أو في تبويب في الخلفية**: يعمل صوت الأنمي الذي اخترته داخل التطبيق.
- عندما يكون التطبيق **مغلقاً تماماً**: أنظمة **Android Chrome** و **iOS Safari** تشغّل **صوت الإشعار الافتراضي للنظام** فقط لأسباب أمنية في المتصفحات.
- لتشغيل صوت مخصص حتى والموبايل مقفول والتطبيق مغلق تماماً: يمكن تحويل هذا المشروع إلى **تطبيق أندرويد APK عبر Capacitor** مع **Notification Channel** مدمج فيها ملف الصوت.

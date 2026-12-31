# مذاكرة IT | IT Study Platform

منصة تعليمية تفاعلية لمراجعة مادة **Information Technology (IT)** عبر اختبارات اختيار من متعدد (MCQ) باللغة الإنجليزية مع شروحات فورية بالعربية والإنجليزية وتتبع لتقدم الطالب عبر `LocalStorage`.

## هيكل المشروع

```text
mozakara-it/
├── index.html            # الصفحة الرئيسية وواجهات الاختبار والنتائج
├── css/
│   └── styles.css        # الهوية البصرية البرتقالية الهادئة والتصميم المتجاوب (RTL + LTR)
└── js/
    ├── data/
    │   ├── registry.js   # مدير السيشنات المركزي (التحقق من البنية وتوزيع الصعوبة)
    │   ├── session1.js   # أسئلة IT Session 1 (الصفحات 1 – 24، 10 أسئلة: 5 Easy, 3 Medium, 2 Hard)
    │   ├── session2.js   # أسئلة IT Session 2 (الصفحات 25 – 40، 10 أسئلة: 5 Easy, 3 Medium, 2 Hard)
    │   ├── session3.js   # أسئلة IT Session 3 (Operating Systems، 20 سؤال: 10 Easy, 5 Medium, 5 Hard)
    │   ├── session4.js   # أسئلة IT Session 4 (Data Communications، 10 أسئلة: 5 Easy, 3 Medium, 2 Hard)
    │   ├── session5.js   # أسئلة IT Session 5 (Web Programming Lecture 1، 10 أسئلة: 5 Easy, 3 Medium, 2 Hard)
    │   ├── session6.js   # أسئلة IT Session 6 (Web Programming Lecture 2، 10 أسئلة: 5 Easy, 3 Medium, 2 Hard)
    │   ├── session7.js   # أسئلة IT Session 7 (CH03-IT Lecture 02: Data Comm & Networking، 10 أسئلة: 5 Easy, 3 Medium, 2 Hard)
    │   ├── session8.js   # أسئلة IT Session 8 (Computer Architecture، 30 سؤال: 15 Easy, 7 Medium, 8 Hard)
    │   └── web-essays.js # أسئلة برمجة الويب المقالية (السؤال الأول HTML + الثاني HTML & CSS + الثالث سكاشن 1-3)
    ├── storage.js        # حفظ واسترجاع أعلى النتائج وتاريخ آخر محاولة عبر LocalStorage
    └── app.js            # محرك الاختبار ولوحة النتائج والمراجعة
```

## التشغيل

افتح ملف `index.html` مباشرة في أي متصفح (Chrome / Edge / Firefox)، أو استضف المجلد على أي خادم ملفات ثابتة (GitHub Pages / Vercel / Netlify / EdgeOne).

## إضافة Session جديدة (Session 3, Session 4, ...)

لا تحتاج لتعديل أي جزء من واجهة الموقع:

1. أنشئ ملفاً جديداً داخل `js/data/` مثل `session3.js` بنفس بنية `session1.js`:
   ```js
   window.SessionRegistry.register({
     id: "session-3",
     number: 3,
     badge: "Session 03",
     title: "IT Session 3",
     topic: "عنوان موضوع السيشن",
     description: "وصف مختصر لمحتوى السيشن.",
     questions: [
       {
         id: 1,
         question: "Question in English?",
         options: ["Option A", "Option B", "Option C", "Option D"],
         correctAnswer: 0,
         difficulty: "Easy",
         explanation_ar: "الشرح بالعربي مع **إبراز المصطلحات**.",
         explanation_en: "English explanation with **highlighted terms**."
       }
     ]
   });
   ```
2. أضف السطر التالي داخل `index.html` بعد `session2.js`:
   ```html
   <script src="js/data/session3.js"></script>
   ```
وستظهر السيشن الجديدة تلقائياً في الصفحة الرئيسية والاختبارات ولوحة النتائج وحفظ التقدم.

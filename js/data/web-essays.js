/**
 * Web Programming Essay Questions — أسئلة برمجة الويب (أسئلة مقالية تطبيقية)
 *
 * لإضافة سؤال مقالي جديد لاحقاً:
 * أضف عنصراً جديداً عبر window.WebEssayRegistry.register({ ... })
 * وسيظهر تلقائياً داخل قسم «أسئلة برمجة الويب».
 */
(function (global) {
  "use strict";

  const essays = [];

  global.WebEssayRegistry = {
    register(essay) {
      if (!essay || !essay.id || !essay.title) {
        throw new Error("Essay requires id and title.");
      }
      essays.push(Object.freeze(essay));
    },
    getAll() {
      return [...essays];
    }
  };

  global.WebEssayRegistry.register({
    id: "web-essay-1",
    number: 1,
    badge: "Essay Question 01",
    level: "تطبيقي — HTML فقط",
    totalPoints: 30,
    title: "مشروع تطبيقي: إنشاء صفحة متجر إلكتروني (Khaled Store) باستخدام HTML",
    titleEn: "Build an Online Store Web Page (Khaled Store) Using Pure HTML",
    scenario:
      "مطلوب منك تصميم وبناء صفحة ويب كاملة لمتجر إلكتروني باسم **Khaled Store** يعرض منتجاً واحداً مميزاً (مثل سماعة لاسلكية أو لابتوب) باستخدام **HTML فقط**. فكّر في الوسوم والسمات المناسبة لتنفيذ كل جزء من المواصفات التالية بوضوح وتنظيم سليم:",
    parts: [
      {
        id: "part-1",
        number: 1,
        points: 4,
        title: "الهيكل الأساسي وتعليقات الصفحة",
        requirements: [
          "ابدأ بكتابة البنية القياسية الكاملة لملف HTML مع تحديد لغة الصفحة بالإنجليزية ودعم ترميز الحروف العالمي.",
          "اجعل عنوان الصفحة الذي يظهر في تبويب المتصفح باسم **Khaled Store**.",
          "أضف تعليقات برمجية داخل الكود لتنظيم وتوضيح أقسام الصفحة (مثل قسم بيانات الصفحة وقسم المحتوى الأساسي) دون أن تظهر للمستخدم."
        ]
      },
      {
        id: "part-2",
        number: 2,
        points: 5,
        title: "العناوين وتنظيم المحتوى",
        requirements: [
          "ضع عنواناً رئيسياً واضحاً لاسم المتجر في أعلى الصفحة.",
          "قسّم محتوى الصفحة باستخدام مستويات عناوين متدرّجة من الأكبر إلى الأصغر (عنوان لقسم العروض، اسم المنتج، المواصفات، تفاصيل الشحن، وملاحظة صغيرة للضمان).",
          "استخدم فواصل سطور مناسبة للفصل بين العناصر عند الحاجة."
        ]
      },
      {
        id: "part-3",
        number: 3,
        points: 4,
        title: "الوصف النصي وإبراز الكلمات",
        requirements: [
          "اكتب فقرة تعريفية مختصرة تشرح فكرة المتجر وتفاصيل المنتج المعروض.",
          "أبرز كلمة أو معلومة مهمة داخل النص (مثل اسم المتجر أو ميزة أساسية) بشكل **عريض وبارز**.",
          "اجعل جملة العرض الترويجي أو الملاحظة الخاصة تظهر بشكل **مائل** للفت الانتباه."
        ]
      },
      {
        id: "part-4",
        number: 4,
        points: 6,
        title: "عرض صورة المنتج",
        requirements: [
          "أضف صورة واضحة للمنتج داخل الصفحة بعرض مناسب.",
          "تأكّد من إضافة وصف نصي بديل للصورة بحيث يظهر للمستخدم تلقائياً إذا تعذّر تحميلها أو عند استخدام قارئات الشاشة."
        ]
      },
      {
        id: "part-5",
        number: 5,
        points: 6,
        title: "عرض فيديو تعريفي للمنتج",
        requirements: [
          "أضف فيديو يستعرض المنتج بحجم مناسب داخل الصفحة.",
          "احرص على إتاحة أدوات التحكم للمستخدم (التشغيل، الإيقاف المؤقت، والتحكم في الصوت).",
          "حدّد مصدر ملف الفيديو ونوعه بشكل سليم، مع رسالة نصية بديلة تظهر فقط إذا كان المتصفح لا يدعم تشغيل الفيديو."
        ]
      },
      {
        id: "part-6",
        number: 6,
        points: 5,
        title: "الروابط والأزرار التفاعلية",
        requirements: [
          "أضف رابطاً قابلاً للنقر ينقل الزائر إلى صفحة عرض جميع المنتجات، واجعل تلميحاً نصياً يظهر عند الوقوف عليه بالماوس.",
          "أضف أسفل الرابط زرّين واضحين للمستخدم: زر **Buy Now** (شراء الآن) وزر **Add to Cart** (إضافة إلى السلة)."
        ]
      }
    ],
    importantNote:
      "ملاحظة مفيدة عند المراجعة: السمة `alt` تُستخدم مع وسم الصور **`<img>`** فقط لعرض النص البديل، أما مع وسم الروابط **`<a>`** فنستخدم السمة **`title`** لإظهار تلميح عند الوقوف بالماوس.",
    tagsSummary: [
      { tag: "<img>", role: "عرض الصور داخل الصفحة (يستخدم src لمسار الصورة، alt للنص البديل، و width للعرض)." },
      { tag: "<video>", role: "عرض الفيديو مع controls لإظهار أزرار التحكم ووسم <source> لتحديد الملف ونوعه." },
      { tag: "<button>", role: "إنشاء أزرار تفاعلية واضحة مثل Buy Now و Add to Cart." },
      { tag: "<a href=\"...\">", role: "إنشاء رابط تشعبي ينقل المستخدم لصفحة أخرى (يستخدم href للعنوان و title للتلميح)." },
      { tag: "<h1> – <h6>", role: "مستويات العناوين المتدرّجة من العنوان الرئيسي الأكبر <h1> حتى الأصغر <h6>." },
      { tag: "<p> / <br>", role: "<p> لكتابة الفقرات النصية، و <br> للنزول إلى سطر جديد." },
      { tag: "<strong> / <em>", role: "<strong> للتوكيد القوي (خط عريض)، و <em> للتوكيد المائل." },
      { tag: "<!-- ... -->", role: "تعليقات لتنظيم الكود يتجاهلها المتصفح ولا تظهر في الصفحة." }
    ],
    starterTemplate: `<!-- اكتب كود صفحة Khaled Store الكامل هنا باستخدام HTML -->\n`,
    modelCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Khaled Store</title>
</head>
<!-- نهاية معلومات الصفحة وبداية المحتوى الأساسي -->
<body>
  <!-- قسم العناوين والنصوص -->
  <h1>Khaled Store</h1>
  <br>
  <h2>Featured Product &amp; Special Offer</h2>

  <p>
    Welcome to <strong>Khaled Store</strong>, your place for modern tech accessories.
    <em>Limited-time offer available this week!</em>
  </p>

  <h3>Wireless Pro Headphones</h3>
  <h4>Key Specifications</h4>
  <p>
    Clear stereo sound, <strong>30-hour battery life</strong>, and lightweight comfort for daily study.
  </p>
  <h5>Fast Delivery Within 48 Hours</h5>
  <br>
  <h6>Warranty: 12 months official store guarantee.</h6>
  <br>

  <!-- قسم صورة المنتج -->
  <h3>Product Image</h3>
  <img src="product.jpg" alt="Wireless Pro Headphones from Khaled Store" width="320">
  <br><br>

  <!-- قسم الفيديو التعريفي -->
  <h3>Product Demo Video</h3>
  <video width="400" controls>
    <source src="product-demo.mp4" type="video/mp4">
    Your browser does not support the video tag.
  </video>
  <br><br>

  <!-- قسم الروابط والأزرار -->
  <a href="https://example.com/products" title="Browse all products in Khaled Store">
    View All Products
  </a>
  <br><br>

  <button type="button">Buy Now</button>
  <button type="button">Add to Cart</button>
</body>
<!-- نهاية المحتوى الأساسي -->
</html>`
  });
})(window);

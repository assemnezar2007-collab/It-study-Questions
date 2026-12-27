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
    level: "تطبيقي شامل — HTML",
    totalPoints: 30,
    title: "تصميم صفحة متجر إلكتروني متكاملة (Khaled Store) باستخدام HTML",
    titleEn: "Design a Complete Online Store Web Page (Khaled Store) Using HTML",
    scenario:
      "مطلوب منك كمطور ويب مبتدئ كتابة كود HTML كامل لبناء صفحة رئيسية لمتجر إلكتروني باسم **Khaled Store** يعرض منتجاً مميزاً (مثل سماعة أو لابتوب)، بحيث تكون الصفحة منظّمة وسليمة برمجياً وتنفّذ جميع المواصفات المقسّمة في الأجزاء الستة التالية بدقة.",
    focusTags: [
      "<!DOCTYPE html>",
      "<head> & <body>",
      "<!-- Comments -->",
      "<h1> – <h6>",
      "<p> & <br>",
      "<em> & <strong>",
      "style=\"color: red;\"",
      "<a href=\"...\">",
      "<img src=\"...\" alt=\"...\">",
      "<video controls>",
      "<button>"
    ],
    parts: [
      {
        id: "part-1",
        number: 1,
        points: 4,
        title: "الجزء الأول: البنية الأساسية وإعدادات الصفحة (Document Structure & Head)",
        tags: ["<!DOCTYPE html>", "<html lang=\"en\">", "<head>", "<meta charset=\"UTF-8\">", "<title>", "<style>", "<!-- -->"],
        requirements: [
          "ابدأ المستند بتعريف نوع الصفحة `<!DOCTYPE html>` ثم افتح الوسم الجذري `<html lang=\"en\">`.",
          "أنشئ قسم `<head>` وضع بداخله ترميز الأحرف `<meta charset=\"UTF-8\">`، وعنوان الصفحة `<title>Khaled Store</title>`، ووسم `<style></style>` جاهز لإضافة تنسيقات CSS لاحقاً.",
          "أضف **تعليقين برمجيين** باستخدام `<!-- ... -->`: الأول بعد `<head>` يوضح أنه قسم معلومات الموقع، والثاني يوضح أن `<body>` يحتوي على المحتوى الأساسي (النصوص والصور والفيديوهات)."
        ]
      },
      {
        id: "part-2",
        number: 2,
        points: 5,
        title: "الجزء الثاني: تدرّج العناوين والتنسيق المباشر (Headings & Inline Style)",
        tags: ["<h1>", "<h2 style=\"color: red;\">", "<h3>", "<h4>", "<h5>", "<h6>", "<br>"],
        requirements: [
          "داخل `<body>`، أضف تعليقاً بعنوان `<!-- النصوص والعناوين -->` ثم اكتب اسم المتجر الرئيسي باستخدام `<h1>`.",
          "أضف عنواناً لقسم العروض باستخدام `<h2>` وطبّق عليه **لون خط أحمر** باستخدام التنسيق المباشر `style=\"color: red;\"`.",
          "استخدم باقي مستويات العناوين (`<h3>` لاسم المنتج، `<h4>` للمواصفات، `<h5>` لتفاصيل الشحن، `<h6>` لملاحظة الضمان) مع استخدام وسم `<br>` للانتقال إلى سطر جديد عند الحاجة."
        ]
      },
      {
        id: "part-3",
        number: 3,
        points: 4,
        title: "الجزء الثالث: الفقرات وتنسيق النصوص (Paragraphs & Emphasis)",
        tags: ["<p>", "<strong>", "<em>", "<br>"],
        requirements: [
          "اكتب فقرة تعريفية واضحة عن المتجر أو المنتج باستخدام وسم `<p>`.",
          "أبرز كلمة مهمة (مثل السعر أو نسبة الخصم) باستخدام وسم `<strong>` لإظهار توكيد قوي (خط عريض).",
          "أبرز جملة ترويجية أو ملاحظة خاصة (مثل عرض لفترة محدودة) باستخدام وسم `<em>` لإظهار توكيد مائل."
        ]
      },
      {
        id: "part-4",
        number: 4,
        points: 6,
        title: "الجزء الرابع: عرض صورة المنتج — تركيز على وسم الصورة (<img> Tag)",
        tags: ["<img>", "src", "alt", "width"],
        requirements: [
          "أضف صورة للمنتج داخل الصفحة باستخدام وسم `<img>` (وسم مفرد لا يحتاج وسم إغلاق).",
          "حدّد مسار الصورة باستخدام السمة الإجبارية `src` (مثل `src=\"product.jpg\"`).",
          "اكتب نصاً بديلاً وصفياً واضحاً داخل السمة `alt` (مثل `alt=\"Wireless Headphones from Khaled Store\"`)، واشرح في تعليق أو بوضوح أهمية `alt` عند فشل تحميل الصورة أو لقارئات الشاشة، وحدّد عرض الصورة باستخدام `width` (مثل `width=\"320\"`)."
        ]
      },
      {
        id: "part-5",
        number: 5,
        points: 6,
        title: "الجزء الخامس: عرض فيديو تعريفي للمنتج — تركيز على وسم الفيديو (<video> Tag)",
        tags: ["<video>", "controls", "width", "<source>", "type"],
        requirements: [
          "أضف فيديو يعرض تفاصيل المنتج باستخدام وسم `<video>`.",
          "استخدم السمة `controls` لإظهار أزرار التشغيل والإيقاف والصوت للمستخدم، وحدّد العرض مثل `width=\"400\"`.",
          "أضف داخله وسم `<source src=\"product-demo.mp4\" type=\"video/mp4\">`، واكتب رسالة نصية بديلة داخل `<video>...</video>` تظهر إذا كان المتصفح لا يدعم تشغيل الفيديو."
        ]
      },
      {
        id: "part-6",
        number: 6,
        points: 5,
        title: "الجزء السادس: الروابط والأزرار التفاعلية — تركيز على (<a> & <button>)",
        tags: ["<a>", "href", "title", "<button>", "type=\"button\""],
        requirements: [
          "أضف رابطاً باستخدام وسم `<a>` يوجّه المستخدم إلى صفحة تفاصيل أو موقع خارجي عبر السمة `href` (مثل `href=\"https://example.com\"`)، وأضف سمة `title` ليظهر تلميح عند الوقوف بالماوس على الرابط.",
          "أضف زرّين واضحين باستخدام وسم `<button>`: الأول للشراء الفوري (`Buy Now`) والثاني للإضافة إلى السلة (`Add to Cart`) مع تحديد `type=\"button\"`، وافصل بينهما وبين الرابط بشكل منظم باستخدام `<br>`."
        ]
      }
    ],
    importantNote:
      "ملاحظة برمجية مهمة: السمة `alt` تُستخدم مع وسم الصور **`<img>`** فقط ولا تُستخدم مع وسم الروابط **`<a>`**؛ إذا أردت إظهار تلميح نصي عند الوقوف بالماوس على الرابط `<a>` استخدم السمة **`title`** بدلاً من `alt`.",
    tagsSummary: [
      { tag: "<img>", role: "عرض الصور داخل الصفحة (يتطلب src للرابط و alt للنص البديل، ويدعم width/height)." },
      { tag: "<video>", role: "عرض الفيديوهات مع controls لإظهار أزرار التحكم ووسم <source> لتحديد الملف ونوعه." },
      { tag: "<button>", role: "إنشاء أزرار تفاعلية قابلة للنقر مثل Buy Now أو Add to Cart أو Submit." },
      { tag: "<a href=\"...\">", role: "إنشاء رابط تشعبي ينقل المستخدم لصفحة أخرى (يستخدم href للعنوان و title للتلميح)." },
      { tag: "<h1> – <h6>", role: "العناوين بتدرّج الأهمية من الأكبر <h1> حتى الأصغر <h6>." },
      { tag: "<p> / <br>", role: "<p> لكتابة فقرة نصية، و <br> للنزول إلى سطر جديد." },
      { tag: "<strong> / <em>", role: "<strong> للتوكيد القوي (عريض)، و <em> للتوكيد المائل." },
      { tag: "<!-- ... -->", role: "تعليقات توضيحية في الكود يتجاهلها المتصفح ولا تظهر للمستخدم." }
    ],
    starterTemplate: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Khaled Store</title>
  <style></style>
</head>
<!-- اكتب حلك داخل body وفق الأجزاء الستة -->
<body>

</body>
</html>`,
    modelCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Khaled Store</title>
  <style>
    /* يمكن إضافة تنسيقات CSS هنا لاحقاً */
  </style>
</head>
<!-- معلومات عن website داخل head، والمحتوى الأساسي داخل body -->
<body>
  <!-- النصوص والعناوين -->
  <h1>Welcome to Khaled Store</h1>
  <br>
  <h2 style="color: red;">Special Deals &amp; Featured Product</h2>

  <p>
    Welcome to <strong>Khaled Store</strong>, your trusted online shop for modern tech accessories.
    <em>Limited-time discount available this week!</em>
  </p>

  <h3>Wireless Pro Headphones</h3>
  <h4>Product Highlights</h4>
  <p>
    Enjoy crystal-clear sound, <strong>30-hour battery life</strong>, and comfortable design for daily study and work.
  </p>
  <h5>Fast Delivery Within 48 Hours</h5>
  <br>
  <h6>Warranty: 12 months official store guarantee.</h6>
  <br>

  <!-- الصور (Tag img) -->
  <h3>Product Image</h3>
  <img src="product.jpg" alt="Wireless Pro Headphones from Khaled Store" width="320">
  <br><br>

  <!-- الفيديوهات (Tag video) -->
  <h3>Product Demo Video</h3>
  <video width="400" controls>
    <source src="product-demo.mp4" type="video/mp4">
    Your browser does not support the video tag.
  </video>
  <br><br>

  <!-- الروابط والأزرار (Tags a & button) -->
  <a href="https://example.com/products" title="Browse all products in Khaled Store">
    View More Products
  </a>
  <br><br>

  <button type="button">Buy Now</button>
  <button type="button">Add to Cart</button>
</body>
<!-- نهاية المحتوى الأساسي: النصوص والصور والفيديوهات والأزرار -->
</html>`
  });
})(window);

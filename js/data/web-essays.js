/**
 * Web Programming Essay Questions — أسئلة برمجة الويب (أسئلة مقالية تطبيقية)
 *
 * لإضافة سؤال مقالي جديد لاحقاً:
 * أضف عنصراً جديداً عبر window.WebEssayRegistry.register({ ... })
 * وسيظهر تلقائياً كبطاقة مستقلة داخل قائمة «أسئلة برمجة الويب».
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
    },
    getById(id) {
      return essays.find((e) => e.id === id) || null;
    }
  };

  /* ==================== ESSAY QUESTION 1 (Pure HTML) ==================== */
  global.WebEssayRegistry.register({
    id: "web-essay-1",
    number: 1,
    cardLabel: "السؤال الأول",
    badge: "Essay Question 01",
    level: "HTML فقط",
    totalPoints: 30,
    title: "إنشاء صفحة متجر إلكتروني (Khaled Store) باستخدام HTML",
    titleEn: "Build an Online Store Web Page (Khaled Store) Using Pure HTML",
    cardDescription:
      "مشروع عملي لتطبيق أساسيات HTML فقط: الهيكل القياسي، العناوين المتدرّجة، الفقرات والتوكيد، الصور بالنص البديل، الفيديو بأدوات التحكم، الروابط والأزرار.",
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

  /* ==================== ESSAY QUESTION 2 (HTML + CSS) ==================== */
  global.WebEssayRegistry.register({
    id: "web-essay-2",
    number: 2,
    cardLabel: "السؤال الثاني",
    badge: "Essay Question 02",
    level: "HTML + CSS شامل",
    totalPoints: 40,
    title: "بناء وتنسيق صفحة موقع متكامل (Khaled Academy) باستخدام HTML و CSS",
    titleEn: "Build & Style a Complete Web Page (Khaled Academy) Using HTML & All 3 CSS Methods",
    cardDescription:
      "مشروع شامل يربط بين أساسيات HTML (المحاضرة الأولى) وطرق كتابة CSS الثلاث (Inline Style و Internal Style Tag و External Stylesheet) مع اختبار الأولوية وإعادة الاستخدام.",
    scenario:
      "مطلوب منك تطوير صفحة ويب كاملة لأكاديمية أو متجر باسم **Khaled Academy** تجمع فيها بين **بنية HTML الأساسية** (العناوين، الفقرات، الصور، الفيديو، الروابط، والأزرار) وبين **طرق ربط وتنسيق CSS الثلاث** بحيث تختار الطريقة الأنسب لكل جزء وفق حجم الاستخدام والأولوية:",
    parts: [
      {
        id: "part-1",
        number: 1,
        points: 6,
        title: "الهيكل الأساسي لـ HTML وربط ملف التنسيق الخارجي",
        requirements: [
          "أنشئ البنية القياسية الكاملة لصفحة HTML5 (`index.html`) مع تحديد لغة الصفحة وترميز الحروف وعنوان التبويب **Khaled Academy**.",
          "اربط الصفحة بملف تنسيقات خارجي منفصل باسم `style.css` باعتباره الطريقة الأفضل والاحترافية للمشاريع التي تضم أكثر من صفحة."
        ]
      },
      {
        id: "part-2",
        number: 2,
        points: 8,
        title: "التنسيق العام وشريط التنقل عبر ملف CSS الخارجي (External Stylesheet)",
        requirements: [
          "في ملف `style.css`، وحّد مظهر الصفحة بالكامل بتحديد لون خلفية فاتح، ونوع خط مناسب (مثل `Cairo`)، ولون نص أساسي مريح للعين.",
          "أنشئ شريط تنقل علوي يضم 3 روابط (**الرئيسية**، **الخدمات**، **تواصل معنا**) ونسّقه من الملف الخارجي بخلفية داكنة ونص أبيض وترتيب أفقي متباعد بمسافات منتظمة ليكون موحّداً في كل صفحات الموقع."
        ]
      },
      {
        id: "part-3",
        number: 3,
        points: 8,
        title: "ربط محتوى HTML الأساسي (نصوص، صورة، فيديو، ورابط)",
        requirements: [
          "أضف عنواناً رئيسياً وعناوين فرعية متدرّجة لتنظيم محتوى الصفحة، وفقرة وصفية تتضمن كلمة بارزة بخط عريض وملاحظة مائلة.",
          "أضف صورة تعبّر عن الكورس مع نص بديل واضح، وفيديو تعريفياً مزوّداً بأدوات التحكم ورسالة بديلة، ورابطاً خارجياً يظهر له تلميح عند الوقوف بالماوس."
        ]
      },
      {
        id: "part-4",
        number: 4,
        points: 7,
        title: "تنسيق العناوين وبطاقة العرض عبر التنسيق الداخلي (Internal Style Tag)",
        requirements: [
          "داخل قسم الرأس في صفحة HTML نفسها، أضف تنسيقات داخلية تخص هذه الصفحة فقط لتنسيق كل العناوين الرئيسية تلقائياً (لون نص، خلفية فاتحة، مسافة داخلية، وحواف دائرية).",
          "أنشئ بطاقة **«عرض خاص — خصم 20% اليوم»** ونسّقها باستخدام **Class** مميز (مثل `card`) بخلفية دافئة فاتحة وحواف دائرية ومسافة داخلية ولون خط برتقالي."
        ]
      },
      {
        id: "part-5",
        number: 5,
        points: 6,
        title: "التعديل السريع وأولوية التنسيق عبر (Inline Style)",
        requirements: [
          "أضف زرّاً واضحاً بعنوان **اشترك الآن** وطبّق عليه تنسيقاً مباشراً على العنصر نفسه (خلفية برتقالية، نص أبيض، حواف دائرية، ومسافة داخلية).",
          "طبّق تنسيقاً مباشراً على أحد العناوين لتغيير لونه، وتحقّق عملياً لماذا يتغلّب التنسيق المباشر على التنسيق الداخلي والخارجي."
        ]
      },
      {
        id: "part-6",
        number: 6,
        points: 5,
        title: "مقارنة سريعة بين الطرق الثلاث (إجابة نظرية في تعليق)",
        requirements: [
          "أضف تعليقاً مختصراً في نهاية الكود يوضّح الفرق بين **Inline Style** و **Style Tag** و **External CSS** من حيث: **الأولوية**، **مدى إعادة الاستخدام** (عنصر واحد / صفحة واحدة / كل الموقع)، و**أفضل استخدام** لكل طريقة."
        ]
      }
    ],
    importantNote:
      "تذكّر قاعدة الأولوية وإعادة الاستخدام: يمتلك **Inline Style** الأولوية **الأعلى** لكنه يخص عنصراً واحداً فقط؛ بينما **Style Tag** أولويته **متوسطة** لصفحة واحدة؛ أما **External Stylesheet** فأولويته **عادية** لكنه **الأفضل للمشاريع الاحترافية** لأنه يوحّد التنسيق عبر كل صفحات الموقع ويسهّل الصيانة.",
    tagsSummary: [
      { tag: "<link rel=\"stylesheet\" href=\"style.css\">", role: "الطريقة الثالثة (External): ربط ملف CSS خارجي داخل <head> لتنسيق كل صفحات الموقع (الأفضل للمشاريع)." },
      { tag: "<style> ... </style>", role: "الطريقة الثانية (Internal): كتابة قواعد CSS داخل <head> لتنسيق صفحة واحدة (مثل تنسيق كل h1 أو كلاس .card)." },
      { tag: "style=\"...\"", role: "الطريقة الأولى (Inline): سمة مباشرة داخل العنصر لتعديل سريع على عنصر واحد ولها الأولوية الأعلى." },
      { tag: ".card / .navbar", role: "محددات Class في CSS لتطبيق تنسيق منظم وقابل لإعادة الاستخدام على بطاقات أو شريط تنقل." },
      { tag: "display: flex; gap: 24px;", role: "ترتيب روابط شريط التنقل أفقياً مع مسافات متساوية بين العناصر." },
      { tag: "padding / border-radius", role: "إضافة مسافات داخلية مريحة وحواف دائرية أنيقة للأزرار والبطاقات والعناوين." },
      { tag: "<img> / <video>", role: "عرض الصورة (مع src و alt) وعرض الفيديو (مع controls و <source>) داخل بنية HTML." },
      { tag: "<a> / <button>", role: "الربط بين الصفحات عبر <a href title> وإضافة أزرار تفاعلية مثل «اشترك الآن»." }
    ],
    starterTemplate: `<!-- اكتب كود index.html هنا (يمكنك وضع تنسيقات style.css داخل <style> مؤقتاً لتجربتها في المعاينة الحية) -->\n`,
    modelCode: `/* ================= 1) ملف style.css (External Stylesheet) ================= */
body {
  background: #f8fafc;
  font-family: 'Cairo', sans-serif;
  color: #0f172a;
  margin: 0;
}

.navbar {
  background: #0f172a;
  color: #ffffff;
  padding: 16px 32px;
  display: flex;
  gap: 24px;
}

.navbar a {
  color: #ffffff;
  text-decoration: none;
}

/* ================= 2) ملف index.html ================= */
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>Khaled Academy</title>

  <!-- الطريقة الثالثة: ربط ملف CSS الخارجي (لكل الموقع) -->
  <link rel="stylesheet" href="style.css">

  <!-- الطريقة الثانية: Style Tag (لتنسيق هذه الصفحة فقط) -->
  <style>
    h1 {
      color: #0f172a;
      background: #ccfbf1;
      padding: 12px 20px;
      border-radius: 8px;
    }

    .card {
      background: #fff7ed;
      padding: 24px;
      border-radius: 12px;
      color: #ea580c;
    }
  </style>
</head>
<body>
  <!-- شريط التنقل الموحد من External CSS -->
  <nav class="navbar">
    <a href="#home" title="الانتقال إلى الصفحة الرئيسية">الرئيسية</a>
    <a href="#courses" title="عرض الكورسات المتاحة">الخدمات</a>
    <a href="#contact" title="التواصل مع الأكاديمية">تواصل معنا</a>
  </nav>

  <!-- العناوين والفقرات (HTML) -->
  <h1>مرحباً بك في Khaled Academy</h1>
  <!-- الطريقة الأولى (Inline Style) لتغيير لون عنوان واحد بأولوية أعلى -->
  <h2 style="color: #0d9488;">مرحباً بك في عالم الويب</h2>

  <p>
    تعلّم أساسيات <strong>HTML و CSS</strong> خطوة بخطوة لبناء صفحات ويب احترافية.
    <em>التطبيق العملي هو أسرع طريق للإتقان!</em>
  </p>

  <!-- بطاقة العرض الخاص باستخدام Class من Style Tag -->
  <div class="card">
    <h3>عرض خاص</h3>
    <p>خصم 20% اليوم على كورس برمجة الويب للمبتدئين.</p>
  </div>
  <br>

  <!-- صورة وفيديو (ربط محتوى المحاضرة الأولى) -->
  <img src="web-course.jpg" alt="صورة كورس برمجة الويب في Khaled Academy" width="320">
  <br><br>

  <video width="400" controls>
    <source src="intro.mp4" type="video/mp4">
    متصفحك لا يدعم تشغيل الفيديو.
  </video>
  <br><br>

  <!-- رابط وزر منسّق مباشرةً باستخدام Inline Style -->
  <a href="https://example.com/courses" title="تصفح جميع الكورسات">تصفح جميع الكورسات</a>
  <br><br>

  <button type="button" style="background: #ea580c; color: #ffffff; padding: 12px 24px; border: none; border-radius: 8px;">
    اشترك الآن
  </button>

  <!--
    مقارنة الطرق الثلاث:
    1) Inline Style: الأولوية الأعلى | إعادة الاستخدام: عنصر واحد | أفضل استخدام: تعديلات سريعة.
    2) Style Tag (Internal): الأولوية متوسطة | إعادة الاستخدام: صفحة واحدة | أفضل استخدام: صفحات الهبوط الصغيرة.
    3) External CSS: الأولوية عادية | إعادة الاستخدام: كل الموقع | أفضل استخدام: المشاريع الاحترافية (الأفضل للتنظيم والصيانة).
  -->
</body>
</html>`
  });
  /* ==================== ESSAY QUESTION 3 (HTML Sections 1, 2 & 3 — Simplified) ==================== */
  global.WebEssayRegistry.register({
    id: "web-essay-3",
    number: 3,
    cardLabel: "السؤال الثالث",
    badge: "Essay Question 03",
    level: "HTML أساسيات — السكاشن 1 و 2 و 3",
    totalPoints: 20,
    pdfUrl: "Web_Programming_Sections_1_2_3_Question.pdf",
    title: "سؤال تطبيقي بسيط: إنشاء صفحة (My Web Page) بأساسيات HTML",
    titleEn: "Simple HTML Practice (Sections 1, 2 & 3): Create My Web Page",
    cardDescription:
      "تدريب سهل ومباشر يختبر المفاهيم الأساسية فقط في السكاشن الثلاثة الأولى: الهيكل الأساسي، عنوان وفقرة، تنسيق بسيط وصورة، رابط وقائمة، وجدول صغير.",
    scenario:
      "مطلوب منك كتابة كود HTML **بسيط** لصفحة ويب شخصية تطبّق فيها أهم المفاهيم الأساسية من **السكاشن الثلاثة الأولى** فقط. نفّذ الأجزاء الأربعة التالية بهدوء وبأبسط طريقة:",
    parts: [
      {
        id: "part-1",
        number: 1,
        points: 5,
        title: "الهيكل الأساسي للصفحة (Section 1)",
        requirements: [
          "اكتب البنية الأساسية لملف HTML واجعل عنوان الصفحة في تبويب المتصفح **My Web Page**.",
          "ضع عنواناً رئيسياً باسم **Welcome to My Page** وأسفله فقرة تعريفية قصيرة عن نفسك أو اهتماماتك."
        ]
      },
      {
        id: "part-2",
        number: 2,
        points: 5,
        title: "تنسيق بسيط وصورة (Section 2)",
        requirements: [
          "داخل الفقرة، اجعل كلمة مهمة بخط **عريض** وكلمة أخرى بخط **مائل**، ثم أضف خطاً فاصلاً أفقياً تحت الفقرة.",
          "أضف تعليقاً برمجياً بسيطاً لا يظهر في المتصفح، ثم أضف صورة واحدة مع نص بديل يظهر إذا لم تتحمّل الصورة."
        ]
      },
      {
        id: "part-3",
        number: 3,
        points: 5,
        title: "رابط وقائمة (Section 3)",
        requirements: [
          "أضف رابطاً قابلاً للنقر ينقل المستخدم إلى موقع Google.",
          "أنشئ قائمة غير مرتّبة بنقاط تحتوي على 3 مواد تذاكرها أو 3 هوايات (مثل: HTML و CSS و Networking)."
        ]
      },
      {
        id: "part-4",
        number: 4,
        points: 5,
        title: "جدول صغير (Section 3)",
        requirements: [
          "أنشئ جدولاً بسيطاً بحدود ظاهرة يتكون من عمودين: **Name** و **Age**.",
          "أضف صفّين فقط للبيانات (مثلاً: Ahmed / 22 و Ali / 30)."
        ]
      }
    ],
    importantNote:
      "فكرة السؤال: مش مطلوب منك حفظ خصائص كتير أو تعقيد الكود — المهم تتأكد إنك فاهم **الوسوم الأساسية**: الهيكل (`html / head / title / body`)، النص (`h1 / p / b / i / hr`)، الصورة (`img src alt`)، الرابط (`a href`)، القائمة (`ul / li`)، والجدول (`table / tr / th / td`).",
    tagsSummary: [
      { tag: "<html> <head> <title> <body>", role: "الهيكل الأساسي لأي صفحة HTML." },
      { tag: "<h1> / <p>", role: "عنوان رئيسي للصفحة وفقرة نصية." },
      { tag: "<b> / <i> / <hr>", role: "نص عريض، نص مائل، وخط فاصل أفقي." },
      { tag: "<!-- ... -->", role: "تعليق برمجي لا يظهر في المتصفح." },
      { tag: "<img src alt>", role: "عرض صورة مع نص بديل عند حدوث خطأ." },
      { tag: "<a href=\"...\">", role: "رابط تشعبي ينقل إلى صفحة أخرى." },
      { tag: "<ul> / <li>", role: "قائمة غير مرتّبة بنقاط وعناصرها." },
      { tag: "<table> <tr> <th> <td>", role: "جدول بسيط بصفوف وعناوين وخلايا بيانات." }
    ],
    starterTemplate: `<!-- اكتب كود صفحة My Web Page البسيط هنا -->\n`,
    modelCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Web Page</title>
</head>
<body>
  <h1>Welcome to My Page</h1>
  <p>
    Hello! I am an <b>IT student</b> learning <i>web programming</i> step by step.
  </p>
  <hr>

  <!-- Image Section -->
  <img src="photo.jpg" alt="My Photo" width="200">
  <br><br>

  <!-- Link & List -->
  <a href="https://www.google.com">Visit Google</a>

  <h3>My Subjects</h3>
  <ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>Networking</li>
  </ul>

  <!-- Simple Table -->
  <h3>Students</h3>
  <table border="1" cellpadding="8">
    <tr>
      <th>Name</th>
      <th>Age</th>
    </tr>
    <tr>
      <td>Ahmed</td>
      <td>22</td>
    </tr>
    <tr>
      <td>Ali</td>
      <td>30</td>
    </tr>
  </table>
</body>
</html>`
  });
})(window);

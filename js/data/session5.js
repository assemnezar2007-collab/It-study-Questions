/**
 * IT Session 5 — Question Bank (Web Programming — Lecture 1)
 * Source: Web Programming Lecture 1 (Dr. Abeer Saber, Pages 1–18)
 * Difficulty Distribution: 5 Easy · 3 Medium · 2 Hard (10 MCQ Questions)
 */
(function () {
  "use strict";

  window.SessionRegistry.register({
    id: "session-5",
    number: 5,
    badge: "Session 05",
    title: "IT Session 5",
    topic: "برمجة الويب وأساسيات HTML — Web Programming (Lecture 1)",
    description:
      "تغطي مفهوم Internet و ISP و World Wide Web و HTTP و URL، المتصفحات، أنواع المواقع، مقدمة HTML وامتدادات الملفات ومحررات WYSIWYG، بنية الصفحة (<head> و <body>)، والتاجات والسمات الأساسية.",
    sourceNote: "Web Programming — Lecture 1 (Pages 1 to 18)",
    questions: [
      {
        id: 1,
        question: "What is an Internet Service Provider (ISP)?",
        options: [
          "A company that has a permanent connection to the Internet backbone",
          "A markup tag used to display images on a web page",
          "A collection of related web pages stored on one computer",
          "A text editor used to format HTML indentation"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "**مزوّد خدمة الإنترنت (ISP — Internet Service Provider)** هو **شركة تمتلك اتصالاً دائماً (Permanent connection)** بالعمود الفقري للإنترنت (**Internet backbone**) لتوصيل الأفراد والمؤسسات بالإنترنت.",
        explanation_en:
          "An **Internet Service Provider (ISP)** is a **company that has a permanent connection to the Internet backbone**."
      },
      {
        id: 2,
        question: "Which protocol is a set of rules for exchanging text, graphics, sound, and other multimedia files on the World Wide Web?",
        options: [
          "Uniform Resource Locator (URL)",
          "Hypertext Transfer Protocol (HTTP)",
          "Hyper Text Markup Language (HTML)",
          "WYSIWYG Protocol"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "**بروتوكول نقل النص الفائق (HTTP — Hypertext Transfer Protocol)** هو **مجموعة القواعد** المسؤولة عن تبادل النصوص والرسومات والصوت وملفات الوسائط المتعددة عبر **World Wide Web**.",
        explanation_en:
          "**Hypertext Transfer Protocol (HTTP)** is the **set of rules** for exchanging text, graphics, sound, and other multimedia files on the **World Wide Web**."
      },
      {
        id: 3,
        question: "What does URL stand for, and what does it represent?",
        options: [
          "Universal Rendering Language — the styling code of a browser",
          "User Request Link — the home page of a private intranet",
          "Uniform Resource Locator — the address of a document or other file accessible on the Internet",
          "Unified Router Line — a high-speed cable in the Internet backbone"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "**URL** اختصار لـ **Uniform Resource Locator**، وهو **عنوان المستند أو الملف** الذي يمكن الوصول إليه عبر الإنترنت (مثل `http://www.scsite.com/html4e/index.htm`).",
        explanation_en:
          "**URL** stands for **Uniform Resource Locator**, which is the **address of a document or other file accessible on the Internet**."
      },
      {
        id: 4,
        question: "Which file extension must an HTML file have?",
        options: [
          ".doc or .docx",
          ".css or .js",
          ".txt or .pdf",
          ".htm or .html"
        ],
        correctAnswer: 3,
        difficulty: "Easy",
        explanation_ar:
          "لكي يتعرف المتصفح على ملف صفحة الويب، يجب أن ينتهي ملف **HTML** بالامتداد **`.htm`** أو **`.html`**.",
        explanation_en:
          "An **HTML** file must have either an **`.htm`** or **`.html`** file extension."
      },
      {
        id: 5,
        question: "HTML describes the structure of a web page using which two main sections inside <html>...</html>?",
        options: [
          "<head> and <body>",
          "<title> and <p>",
          "<em> and <strong>",
          "<href> and <alt>"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "تصف **HTML** بنية المستند داخل `<html>...</html>` باستخدام قسمين رئيسيين هما: **`<head>`** (رأس الصفحة ومعلوماتها مثل `<title>`) و**`<body>`** (جسم الصفحة والمحتوى الظاهر للمستخدم).",
        explanation_en:
          "**HTML** describes page structure using two main sections inside `<html>...</html>`: **`<head>`** (the HTML header) and **`<body>`** (the HTML body containing visible content)."
      },
      {
        id: 6,
        question: "How do plain text editors (such as NotePad or NotePad++) differ from WYSIWYG HTML editors (such as Dreamweaver or FrontPage)?",
        options: [
          "Plain text editors can only save .pdf files, whereas WYSIWYG editors only open URLs.",
          "Plain text editors let you write HTML code directly as text, whereas WYSIWYG ('What You See Is What You Get') editors provide visual HTML editing.",
          "WYSIWYG editors cannot generate HTML tags, whereas plain text editors run as web browsers.",
          "Plain text editors automatically publish websites to the Internet backbone without an ISP."
        ],
        correctAnswer: 1,
        difficulty: "Medium",
        explanation_ar:
          "يمكن إنشاء صفحات **HTML** باستخدام **محررات النصوص (Text Editors)** مثل NotePad و NotePad++ لكتابة الكود مباشرة، أو باستخدام **محررات HTML المرئية (WYSIWYG — What You See Is What You Get)** مثل FrontPage و Dreamweaver و Visual Studio التي تعرض التصميم بصرياً أثناء التعديل.",
        explanation_en:
          "HTML pages can be created with **text editors** (like NotePad, NotePad++, PSPad) by writing raw markup, or with **WYSIWYG ('What You See Is What You Get') HTML editors** (such as FrontPage, Dreamweaver, or Visual Studio) that edit pages visually."
      },
      {
        id: 7,
        question: "Which group of HTML tags is used respectively for a hyperlink, an image, a line break, and strongly emphasized text?",
        options: [
          "<head>, <body>, <title>, and <p>",
          "<img>, <a>, <em>, and <html />",
          "<a>, <img>, <br />, and <strong>",
          "<p>, <br />, <em>, and <head>"
        ],
        correctAnswer: 2,
        difficulty: "Medium",
        explanation_ar:
          "تُستخدم الوسوم البسيطة كالتالي: **`<a>`** للروابط التشعبية (**Hyperlink**)، و**`<img>`** لعرض الصور (**Image**)، و**`<br />`** لبدء سطر جديد (**New line**)، و**`<strong>`** لإبراز النص بتوكيد أقوى (**More emphasized**)، بينما `<em>` للتوكيد العادي.",
        explanation_en:
          "In HTML, **`<a>`** creates a **hyperlink**, **`<img>`** embeds an **image**, **`<br />`** inserts a **new line**, and **`<strong>`** marks **more emphasized** text (while `<em>` marks emphasized text)."
      },
      {
        id: 8,
        question: "Among common HTML attributes (id, style, class, title), which attribute displays a hint when hovered with the mouse, and which attribute must be unique in the document?",
        options: [
          "class displays a hover hint, and style must be unique in the document.",
          "title displays a hover hint, and id must be unique in the document.",
          "alt displays a hover hint on all tags, and title must be unique in the document.",
          "id displays a hover hint, and class must be unique in the document."
        ],
        correctAnswer: 1,
        difficulty: "Medium",
        explanation_ar:
          "السمات المشتركة لأغلب عناصر HTML هي `id` و `style` و `class` و `title`؛ حيث يُعرض محتوى السمة **`title`** كتلميح (**Hint**) عند الوقوف بالماوس على العنصر، بينما يجب أن تكون السمة **`id`** **فريدة (Unique)** داخل المستند بالكامل.",
        explanation_en:
          "Of the common attributes (`id`, `style`, `class`, `title`), the content of **`title`** is displayed as a **hint** when hovered with the mouse, and **`id`** must be **unique in the document**."
      },
      {
        id: 9,
        question: "Why is indenting nested block elements and adding extra whitespace in HTML source code harmless to how the page renders, and when can formatting be sacrificed?",
        options: [
          "Because HTML files do not allow line breaks; formatting is sacrificed only to add more images.",
          "Because browsers display every extra space as a new paragraph; formatting is sacrificed for security.",
          "Because browsers ignore HTML tags when formatted; formatting is sacrificed to enable HTTP.",
          "Because browsers ignore multiple whitespaces in the page source (making formatting great for readability and debugging), while formatting can be sacrificed for performance reasons."
        ],
        correctAnswer: 3,
        difficulty: "Hard",
        explanation_ar:
          "تنسيق كود **HTML** (بدء كل عنصر Block في سطر جديد وإزاحة العناصر المتداخلة) يزيد من سهولة القراءة وتسهيل اكتشاف الأخطاء (**Debugging**)، وهو غير ضار بالعرض لأن **المتصفحات تتجاهل المسافات البيضاء المتعددة (Multiple whitespaces)** في الكود المصدري، ولكن يمكن التضحية بالتنسيق **لأسباب تتعلق بالأداء (Performance reasons)** لتقليل حجم الملف.",
        explanation_en:
          "Formatting HTML code (putting block elements on new lines and indenting nested elements) improves readability and debugging, and is harmless because **browsers ignore multiple whitespaces** in the page source; however, formatting can be **sacrificed for performance reasons**."
      },
      {
        id: 10,
        question: "A company builds a private web site specifically for select business partners to access inventory updates and product specifications, and designs its first document with linked multimedia pages exchanged over HTTP. Which site type and opening document term apply?",
        options: [
          "Intranet (for employees only) and Web Browser",
          "Internet (public access for anyone) and URL",
          "Extranet (private access for select business partners) and Home Page (first document users see)",
          "Extranet (public access for anyone) and Internet Backbone"
        ],
        correctAnswer: 2,
        difficulty: "Hard",
        explanation_ar:
          "وفقاً لجدول أنواع المواقع: الموقع الخاص (**Private**) المخصص لـ **شركاء الأعمال المحددين (Select business partners)** لمشاركة تحديثات المخزون ومواصفات المنتجات هو **Extranet**، كما أن أول مستند يراه المستخدم عند دخول الموقع يُسمى **الصفحة الرئيسية (Home Page)**.",
        explanation_en:
          "According to the Web Site Types table, a **private** site for **select business partners** to share inventory updates and product specifications is an **Extranet**, and the **first document** users see when accessing a Web site is the **Home Page**."
      }
    ]
  });
})();

/**
 * IT Session 6 — Question Bank (Web Programming — Lecture 2)
 * Source: Web Programming Lecture 2 (Pages 1–23)
 * Difficulty Distribution: 5 Easy · 3 Medium · 2 Hard (10 MCQ Questions)
 */
(function () {
  "use strict";

  window.SessionRegistry.register({
    id: "session-6",
    number: 6,
    badge: "Session 06",
    title: "IT Session 6",
    topic: "تطبيقات الويب، الصفحات الثابتة والديناميكية، وبنية HTML5 — Web Programming (Lecture 2)",
    description:
      "تغطي الفرق بين Web Page و Web Site و Web Application، الصفحات الثابتة (Static) والديناميكية (Dynamic)، آلية عمل الويب و DNS، مميزات وتحديات تقنيات الويب، وأساسيات HTML5.",
    sourceNote: "Web Programming — Lecture 2 (Pages 1 to 23)",
    questions: [
      {
        id: 1,
        question: "What is a Web Application?",
        options: [
          "A single offline document stored on a local hard drive",
          "A set of web pages that are generated in response to user requests, such as search engines and online stores",
          "A physical server that translates domain names into IP addresses",
          "A text file whose content can never change based on user parameters"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "**تطبيق الويب (Web Application)** هو **مجموعة من صفحات الويب التي يتم توليدها استجابةً لطلبات المستخدم (Generated in response to user requests)**، ومن أمثلته محركات البحث (**Search engines**)، المتاجر الإلكترونية (**Online stores**)، المواقع الإخبارية، والألعاب.",
        explanation_en:
          "A **Web Application** is a **set of web pages generated in response to user requests**, such as **search engines**, **online stores**, **news sites**, and **games**."
      },
      {
        id: 2,
        question: "Which statement accurately describes a Static Web Page?",
        options: [
          "An HTML document stored in a file (.htm or .html) that does not change in response to user input",
          "An HTML page generated dynamically by a web application based on browser parameters",
          "A database table stored on the client computer's browser",
          "A protocol that browsers and web servers use to communicate"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "**صفحة الويب الثابتة (Static Web Page)** هي مستند **HTML** محفوظ داخل ملف (بامتداد `.htm` أو `.html`) **لا يتغير استجابةً لمدخلات المستخدم (Does not change in response to user input)**.",
        explanation_en:
          "A **Static Web Page** is an HTML document stored in a file (with `.htm` or `.html` extension) that **does not change in response to user input**."
      },
      {
        id: 3,
        question: "In the 'How the web works' architecture, what is the role of the DNS Server (e.g., google.com = 64.233.187.99)?",
        options: [
          "Formatting and displaying HTML headings inside the browser window",
          "Storing all product photos and user passwords for the website",
          "Mapping a domain name (such as google.com) to its IP address so the request reaches the web server",
          "Replacing the need for HTTP between the browser and the server"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "في آلية عمل الويب، يقوم **خادم الـ DNS (DNS Server)** بربط اسم النطاق (مثل `google.com`) بعنوان الـ **IP** الخاص بالخادم (مثل `64.233.187.99`) ليتمكن المتصفح من الوصول إلى **Web Server**.",
        explanation_en:
          "In the web architecture, the **DNS Server** resolves a domain name (such as `google.com`) to its **IP address** (`64.233.187.99`) so the client's request can reach the **Web Server**."
      },
      {
        id: 4,
        question: "What does the <!DOCTYPE html> declaration at the top of a page tell the web browser?",
        options: [
          "To save the page automatically as a PDF document",
          "To connect directly to a remote database without a web server",
          "To treat every space in the file as a visible blank line",
          "To interpret the code as HTML5"
        ],
        correctAnswer: 3,
        difficulty: "Easy",
        explanation_ar:
          "تعليمة **`<!DOCTYPE html>`** في بداية الصفحة تُخبر المتصفح بأن يفسّر الكود المكتوب وفق معيار **HTML5**.",
        explanation_en:
          "The **`<!DOCTYPE html>`** declaration instructs the web browser to **interpret the code as HTML5**."
      },
      {
        id: 5,
        question: "Where is the text placed inside the HTML <title> element displayed?",
        options: [
          "Inside the main paragraph area of the <body>",
          "In the web browser's title bar and when bookmarking a page",
          "Only inside the web server's database logs",
          "Hidden permanently so the user never sees it"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "يصف وسم **`<title>`** (الموجود داخل `<head>`) عنوان الصفحة، ويظهر في **شريط عنوان المتصفح (Title bar)** وكذلك عند **حفظ الصفحة في المفضلة (Bookmarking a page)**.",
        explanation_en:
          "The **`<title>`** element describes the title of the page and is displayed in the **web browser's title bar** and **when bookmarking a page**."
      },
      {
        id: 6,
        question: "How does a web server respond differently when serving a Static Web Page versus a Dynamic Web Page?",
        options: [
          "For both static and dynamic pages, the browser reads files directly from the server's hard disk without HTTP.",
          "For a static page, a web application generates new HTML from parameters; for a dynamic page, the server sends a fixed file from disk.",
          "For a static page, the web server retrieves an existing HTML file from disk and sends an HTTP response; for a dynamic page, a web application generates new HTML based on parameters sent from the browser.",
          "Static pages only work on search engines, whereas dynamic pages cannot use HTML."
        ],
        correctAnswer: 2,
        difficulty: "Medium",
        explanation_ar:
          "في **الصفحات الثابتة (Static)** يستقبل **Web Server** طلب **HTTP** ثم يجلب ملف الـ HTML المخزن على القرص (**Disk**) ويعيده في رد HTTP. أما في **الصفحات الديناميكية (Dynamic)** مثل محركات البحث، فيتغيّر المحتوى بناءً على **المعاملات (Parameters)** المرسلة من المتصفح، ويقوم **تطبيق الويب** بتوليد كود HTML جديد وإرساله للمتصفح.",
        explanation_en:
          "For a **static web page**, the web server receives an **HTTP request**, retrieves the stored HTML file from **disk**, and returns it in an **HTTP response**. For a **dynamic web page** (such as a search engine), a web application **generates new HTML** according to **parameters** sent from the browser."
      },
      {
        id: 7,
        question: "Which two benefits of web technologies explain why server updates reach users immediately without reinstalling client software, and why the same app works on Windows, Linux/UNIX, and Mac?",
        options: [
          "Rapid Software Distribution and Platform Independence",
          "Security Risks and Browser Compatibility",
          "Less Expensive Infrastructure and Security Risks",
          "Static Rendering and Local Database Storage"
        ],
        correctAnswer: 0,
        difficulty: "Medium",
        explanation_ar:
          "**التوزيع السريع للبرمجيات (Rapid Software Distribution)** يعني عدم الحاجة لتوزيع تحديثات على أجهزة العملاء لأن تحديث الخادم يظهر فوراً عند إعادة تحميل الصفحة، بينما **الاستقلالية عن المنصة (Platform Independence)** تعني إمكانية الوصول لتطبيق الويب عبر المتصفحات على أي نظام تشغيل (**Windows / Linux / Mac**) لأنه يستقبل HTML فقط.",
        explanation_en:
          "**Rapid Software Distribution** means updates made on the server are instantly visible when users reload the page without distributing client software, and **Platform Independence** allows web apps to run on **Windows, Linux/UNIX, Mac**, and wireless devices because browsers receive standard HTML."
      },
      {
        id: 8,
        question: "In Basic HTML, what does HTML define (as opposed to presentation), and what kind of elements are <p> and <h1>–<h6>?",
        options: [
          "HTML defines visual presentation only, and <p> and <h1>–<h6> are placed inside <head>.",
          "HTML defines the content and structure of information on a page (not presentation), and both <p> and <h1>–<h6> are block elements placed within <body>.",
          "HTML preserves every multiple space as layout padding, and <h1>–<h6> cannot appear inside <body>.",
          "HTML defines database tables, and <p> is used only for bookmarking titles."
        ],
        correctAnswer: 1,
        difficulty: "Medium",
        explanation_ar:
          "تحدّد **HTML** **المحتوى والبنية (Content and structure)** للمعلومات في الصفحة، وهي تختلف عن **العرض/المظهر (Presentation)**. كما أن وسم الفقرة **`<p>`** ووسوم العناوين **`<h1>` – `<h6>`** هي **عناصر كتلية (Block elements)** تُوضع داخل **`<body>`**.",
        explanation_en:
          "**HTML** defines the **content and structure** of information on a page (which is **not the same as presentation**), and both **`<p>`** and **`<h1>`–`<h6>`** are **block elements** placed within **`<body>`**."
      },
      {
        id: 9,
        question: "Why do web applications achieve 'Low Network Usage' compared to traditional desktop client/server database applications?",
        options: [
          "Because web applications do not use the Internet or HTTP to send requests.",
          "Because every user installs a complete local copy of the company's database on their desktop.",
          "Because web browsers compress operating systems before downloading them.",
          "Because the browser does not access the database directly over the network; it sends only brief instructions to the server, which retrieves database data and sends back only the composed HTML page."
        ],
        correctAnswer: 3,
        difficulty: "Hard",
        explanation_ar:
          "يتحقق **انخفاض استهلاك الشبكة (Low Network Usage)** في بيئة الويب لأن المتصفح (**Client**) **لا يتصل بقاعدة البيانات مباشرةً عبر الشبكة**، بل يرسل تعليمات مختصرة فقط إلى الخادم (**Server**)، ويتولى الخادم التواصل مع قاعدة البيانات وتجهيز الصفحة وإرسال الناتج فقط دون تبادل كميات ضخمة من البيانات.",
        explanation_en:
          "**Low Network Usage** occurs because the client browser **does not access the database over the network**; it only sends brief instructions to the server, while the **server software** retrieves database content and composes the page sent back, avoiding large data transfers."
      },
      {
        id: 10,
        question: "After moving a desktop system to the web, an IT team faces two major issues: programming vulnerabilities could expose private company data to the public, and differences in browser standards force testing across multiple browser versions and operating systems. Which two challenges of web technologies are shown?",
        options: [
          "Low Network Usage and Rapid Software Distribution",
          "Platform Independence and Less Expensive Infrastructure",
          "Security Risks and Browser Compatibility",
          "Static Web Pages and DNS Resolution"
        ],
        correctAnswer: 2,
        difficulty: "Hard",
        explanation_ar:
          "التعرّض لثغرات برمجية قد تكشف البيانات الخاصة للعامة يمثل تحدي **المخاطر الأمنية (Security Risks)**، بينما اختلاف دعم المعايير بين المتصفحات والحاجة للاختبار عبر إصدارات متصفحات وأنظمة تشغيل متعددة يمثل تحدي **توافق المتصفحات (Browser Compatibility)**.",
        explanation_en:
          "Exposure of private data through web vulnerabilities illustrates **Security Risks**, while differing browser standards requiring testing across multiple browser versions and operating systems illustrates **Browser Compatibility**."
      }
    ]
  });
})();

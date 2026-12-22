/**
 * IT Session 2 — Question Bank (Pages 25–40 of Chapter 1: Introduction to Information Technology)
 * Difficulty Distribution: 5 Easy · 3 Medium · 2 Hard (10 MCQ Questions)
 */
(function () {
  "use strict";

  window.SessionRegistry.register({
    id: "session-2",
    number: 2,
    badge: "Session 02",
    title: "IT Session 2",
    topic: "نطاق الشبكات، ذكاء الأعمال، النظم المتخصصة (AI / XR)، ودورة تطوير النظم (SDLC)",
    description:
      "تغطي الفروق بين Intranet و Extranet و Internet، عنصرَي People و Procedures في CBIS، ذكاء الأعمال (BI)، نظم إدارة المعرفة والنظم الخبيرة والذكاء الاصطناعي و XR، ومراحل SDLC (الصفحات 25 – 40).",
    sourceNote: "Chapter 1 — Pages 25 to 40",
    questions: [
      {
        id: 1,
        question: "Which element is considered the most important component in most Computer-Based Information Systems (CBIS)?",
        options: [
          "People",
          "Procedures",
          "External Environment",
          "Inference Engine"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "يُعد **الأشخاص (People)** العنصر **الأهم (The most important element)** في معظم نظم المعلومات المحوسبة (**CBIS**)، لأنهم يديرون النظام ويشغلونه ويستخدمون مخرجاته.",
        explanation_en:
          "**People** are considered **the most important element** in most **Computer-Based Information Systems (CBIS)** because they operate, manage, and make decisions using the system."
      },
      {
        id: 2,
        question: "What do Procedures in a Computer-Based Information System (CBIS) include?",
        options: [
          "Simulated three-dimensional digital worlds",
          "Strategies, policies, methods, and rules for using the CBIS",
          "Visual elements superimposed over real photos",
          "Collective sales totals across customer plans"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "تشمل **الإجراءات (Procedures)** في نظام المعلومات المحوسب (**CBIS**) كلّاً من **الاستراتيجيات (Strategies)، والسياسات (Policies)، والطرق (Methods)، والقواعد (Rules)** المنظمة لاستخدام النظام.",
        explanation_en:
          "**Procedures** in a **CBIS** include the **strategies, policies, methods, and rules** established for using the computer-based information system."
      },
      {
        id: 3,
        question: "How is Business Intelligence (BI) defined?",
        options: [
          "A single raw number stored inside one Excel cell",
          "The activity of replacing outdated physical computer networks",
          "Collective information that supports important, strategic decision making",
          "An AI technique used exclusively for robotics and nanobots"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "**ذكاء الأعمال (Business Intelligence - BI)** هو **معلومات مجمّعة (Collective information)** تدعم **اتخاذ القرارات الاستراتيجية المهمة** داخل المؤسسة، مثل تحليل إجمالي المبيعات حسب الخطط وسلوك العملاء.",
        explanation_en:
          "**Business Intelligence (BI)** is defined as **collective information that supports important, strategic decision making** within an organization."
      },
      {
        id: 4,
        question: "What is the main purpose of Knowledge Management Systems (KMSs)?",
        options: [
          "To immerse users visually in a three-dimensional imagined environment",
          "To convert spoken human speech into written text",
          "To connect computers around the world via global networks",
          "To create, store, share, and use an organization's knowledge and experience"
        ],
        correctAnswer: 3,
        difficulty: "Easy",
        explanation_ar:
          "**نظم إدارة المعرفة (Knowledge Management Systems - KMSs)** هي مجموعة منظمة من الأشخاص والإجراءات والبرمجيات وقواعد البيانات والأجهزة تهدف إلى **إنشاء وتخزين ومشاركة واستخدام معرفة وخبرة المؤسسة**.",
        explanation_en:
          "**Knowledge Management Systems (KMSs)** are organized collections of people, procedures, software, databases, and devices designed to **create, store, share, and use the organization's knowledge and experience**."
      },
      {
        id: 5,
        question: "What is the Systems Development Life Cycle (SDLC)?",
        options: [
          "A traditional methodology used to develop, maintain, and replace information systems",
          "A collective term applied to immersive digital and real experiences",
          "A system that mimics a human expert using an inference engine",
          "A network that creates connections strictly inside one organization"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "**دورة حياة تطوير النظم (SDLC)** هي **المنهجية التقليدية** المستخدمة في **تطوير وصيانة واستبدال نظم المعلومات (Develop, maintain, and replace information systems)**.",
        explanation_en:
          "The **Systems Development Life Cycle (SDLC)** is the **traditional methodology** used to **develop, maintain, and replace information systems**."
      },
      {
        id: 6,
        question: "According to the network scope hierarchy, which statement accurately compares Intranet, Extranet, and Internet?",
        options: [
          "An Intranet connects computers around the world, an Extranet stays inside one organization, and the Internet connects only suppliers.",
          "An Intranet creates connections inside an organization, an Extranet creates connections beyond an organization (such as suppliers and customers), and the Internet creates connections around the world.",
          "An Extranet only allows connections inside an organization, while an Intranet connects external customers.",
          "All three networks have the exact same organizational scope and user access."
        ],
        correctAnswer: 1,
        difficulty: "Medium",
        explanation_ar:
          "وفقاً لنطاق الشبكات: تنشئ **الإنترانت (Intranet)** اتصالات **داخل المؤسسة**، وتنشئ **الإكسترانت (Extranet)** اتصالات **خارج المؤسسة** مع أطراف محددة مثل الموردين والعملاء، بينما ينشئ **الإنترنت (Internet)** اتصالات بين الحواسيب **حول العالم**.",
        explanation_en:
          "By network scope: an **Intranet** creates connections **inside an organization**, an **Extranet** creates connections **beyond (outside) an organization** (such as suppliers and customers), and the **Internet** creates connections between computers **around the world**."
      },
      {
        id: 7,
        question: "In the Artificial Intelligence (AI) capabilities framework, which group of tasks belongs specifically under Language Processing (NLP)?",
        options: [
          "Predictive Analytics and Deep Learning",
          "Image Recognition and Machine Vision",
          "Classification, Translation, and Data Extraction",
          "Text to Speech and Speech to Text"
        ],
        correctAnswer: 2,
        difficulty: "Medium",
        explanation_ar:
          "في مخطط مجالات **الذكاء الاصطناعي (AI)**، تندرج مهام **التصنيف (Classification) والترجمة (Translation) واستخراج البيانات (Data Extraction)** تحديداً تحت **معالجة اللغة الطبيعية (NLP)**، بينما التعرف على الصور يتبع Vision، والتحويل بين النص والصوت يتبع Speech، والتعلم العميق يتبع Machine Learning.",
        explanation_en:
          "In the **Artificial Intelligence** capabilities diagram, **Classification, Translation, and Data Extraction** belong specifically to **Language Processing (NLP)**, whereas Predictive Analytics/Deep Learning belong to Machine Learning, Text-to-Speech/Speech-to-Text belong to Speech, and Image Recognition/Machine Vision belong to Vision."
      },
      {
        id: 8,
        question: "In the architecture of an Expert System, how is human expertise delivered to a user who may not be an expert?",
        options: [
          "The user bypasses the system and manually edits raw Excel cells.",
          "A Human Expert and Knowledge Engineer populate the Knowledge Base, which interacts with an Inference Engine and an Interface to provide suggestions to the user.",
          "The Interface directly generates policies and replaces both the Knowledge Base and Inference Engine.",
          "An Extended Reality headset converts raw facts into strategic sales plans."
        ],
        correctAnswer: 1,
        difficulty: "Medium",
        explanation_ar:
          "في بنية **النظام الخبير (Expert System)**، ينقل **الخبير البشري (Human Expert)** عبر **مهندس المعرفة (Knowledge Engineer)** الخبرة إلى **قاعدة المعرفة (Knowledge Base)**، والتي تتفاعل مع **محرك الاستدلال (Inference Engine)** و**الواجهة (Interface)** لتقديم اقتراحات تشبه الخبير للمستخدم غير الخبير.",
        explanation_en:
          "In an **Expert System**, a **Human Expert** and **Knowledge Engineer** build the **Knowledge Base**, which works with the **Inference Engine** and **Interface** to give the computer the ability to make expert-like suggestions to a user who may not be an expert."
      },
      {
        id: 9,
        question: "Under Extended Reality (XR), compare three experiences: (1) a user interacts with responsive virtual elements integrated into the real environment, (2) a user views static digital data superimposed over real photos or images, and (3) a user is immersed in an interactive, digitally-generated 3D environment. Which technologies match (1), (2), and (3) in order?",
        options: [
          "Virtual Reality (VR), Mixed Reality (MR), and Augmented Reality (AR)",
          "Augmented Reality (AR), Virtual Reality (VR), and Mixed Reality (MR)",
          "Mixed Reality (MR), Virtual Reality (VR), and Augmented Reality (AR)",
          "Mixed Reality (MR), Augmented Reality (AR), and Virtual Reality (VR)"
        ],
        correctAnswer: 3,
        difficulty: "Hard",
        explanation_ar:
          "تحت مظلة **الواقع الممتد (XR)**: (1) التفاعل مع عناصر افتراضية مستجيبة مدمجة في البيئة الحقيقية هو **الواقع المختلط (Mixed Reality - MR)**، و(2) عرض معلومات رقمية ثابتة مضافة فوق الصور أو البيئة الحقيقية هو **الواقع المعزز (Augmented Reality - AR)**، و(3) الانغماس الكامل في بيئة رقمية ثلاثية الأبعاد تفاعلية هو **الواقع الافتراضي (Virtual Reality - VR)**.",
        explanation_en:
          "Under **Extended Reality (XR)**: (1) interacting with responsive virtual elements integrated into the real environment is **Mixed Reality (MR)**; (2) viewing static digital information superimposed over images or the real environment is **Augmented Reality (AR)**; and (3) being immersed in an interactive, digitally-generated 3D environment is **Virtual Reality (VR)**."
      },
      {
        id: 10,
        question: "During a system project using SDLC, the team has already completed understanding the problem and understanding possible solutions. Next, they must select and plan the best solution, place the solution into effect, and evaluate the results of the solution. Which three SDLC phases will they execute in order?",
        options: [
          "Analysis, Design, and Implementation",
          "Investigation and Planning, Analysis, and Design",
          "Design, Implementation, and Maintenance",
          "Implementation, Maintenance, and Investigation and Planning"
        ],
        correctAnswer: 2,
        difficulty: "Hard",
        explanation_ar:
          "مراحل **SDLC** الخمس بالترتيب هي: (1) **Investigation and Planning** لفهم المشكلة، (2) **Analysis** لفهم الحلول، ثم المراحل الثلاث التالية بالترتيب: (3) **Design** لاختيار وتخطيط أفضل حل، (4) **Implementation** لتطبيق الحل فعلياً، و(5) **Maintenance** لتقييم نتائج الحل وصيانته ومراجعته.",
        explanation_en:
          "After **Investigation and Planning** (understand problem) and **Analysis** (understand solutions), the remaining three **SDLC** phases execute in order: **Design** (select and plan best solution), **Implementation** (place solution into effect), and **Maintenance** (evaluate results of solution and maintain it)."
      }
    ]
  });
})();

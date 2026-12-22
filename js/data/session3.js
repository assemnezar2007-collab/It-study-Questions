/**
 * IT Session 3 — Question Bank (Operating Systems)
 * Difficulty Distribution: 10 Easy · 5 Medium · 5 Hard (20 MCQ Questions)
 */
(function () {
  "use strict";

  window.SessionRegistry.register({
    id: "session-3",
    number: 3,
    badge: "Session 03",
    title: "IT Session 3",
    topic: "نظم التشغيل — Operating Systems",
    description:
      "تغطي مفهوم Operating System ووظائفه وأهدافه وخدماته، عملية Bootstrapping، وأنواع الأنظمة مثل Time-Sharing و Parallel و Distributed و Hard Real-Time Systems.",
    sourceNote: "Operating Systems — 20 MCQ Questions",
    questions: [
      {
        id: 1,
        question: "What is the main function of an Operating System?",
        options: [
          "Designing websites",
          "Controlling the execution of application programs",
          "Creating computer hardware",
          "Connecting computers only"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "**نظام التشغيل (Operating System)** يتحكم في **تنفيذ البرامج التطبيقية** ويدير تعاملها مع مكونات الجهاز.",
        explanation_en:
          "An **operating system** controls the **execution of application programs** and manages their interaction with computer hardware."
      },
      {
        id: 2,
        question: "Which of the following is considered hardware?",
        options: [
          "Microsoft Word",
          "Linux",
          "CPU",
          "Android"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "الـ **CPU** مكوّن مادي في الكمبيوتر، ولذلك يُصنّف ضمن **Hardware**.",
        explanation_en:
          "The **CPU** is a physical component of a computer and is therefore part of the **hardware**."
      },
      {
        id: 3,
        question: "Which of the following is an example of an Operating System?",
        options: [
          "Microsoft Windows",
          "Microsoft Excel",
          "Google Chrome",
          "Adobe Photoshop"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "**Windows** نظام تشغيل، ومن الأمثلة الأخرى **Linux** و **macOS** و **iOS** و **Android**.",
        explanation_en:
          "**Windows** is an operating system. Other examples include **Linux**, **macOS**, **iOS**, and **Android**."
      },
      {
        id: 4,
        question: "What does OS stand for?",
        options: [
          "Open Software",
          "Operating System",
          "Operating Software",
          "Online System"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "**OS** اختصار لـ **Operating System**، أي نظام التشغيل.",
        explanation_en:
          "**OS** stands for **Operating System**, the software that manages computer resources and program execution."
      },
      {
        id: 5,
        question: "Which component provides basic computing resources?",
        options: [
          "Users",
          "Applications",
          "Hardware",
          "Operating System"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "الـ **Hardware** يوفر الموارد الأساسية مثل **CPU** والذاكرة وأجهزة الإدخال والإخراج.",
        explanation_en:
          "**Hardware** provides basic computing resources such as the **CPU**, **memory**, and **I/O devices**."
      },
      {
        id: 6,
        question: "Which operating system is used for Apple's smartphones and tablets?",
        options: [
          "Windows",
          "macOS",
          "Linux",
          "iOS"
        ],
        correctAnswer: 3,
        difficulty: "Easy",
        explanation_ar:
          "يُستخدم **iOS** في أجهزة iPhone و iPad، بينما يُستخدم **macOS** في أجهزة كمبيوتر Apple.",
        explanation_en:
          "**iOS** is used on Apple's mobile devices, while **macOS** is used on Apple computers."
      },
      {
        id: 7,
        question: "What is the operating system considered between the user and hardware?",
        options: [
          "Compiler",
          "Interface",
          "Database",
          "Programming Language"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "يعمل نظام التشغيل كـ **واجهة (Interface)** بين المستخدم والـ **Hardware**، ويخفي كثيرًا من تفاصيل التعامل المباشر مع الأجهزة.",
        explanation_en:
          "The operating system acts as an **interface** between the **user** and **hardware**, hiding many hardware details."
      },
      {
        id: 8,
        question: "In which programming language was the UNIX code rewritten in 1972?",
        options: [
          "Python",
          "Java",
          "C",
          "JavaScript"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "بدأ تطوير **UNIX** عام 1969، وأُعيدت كتابة شفرته بلغة **C** عام 1972.",
        explanation_en:
          "**UNIX** development began in 1969, and its code was rewritten in **C** in 1972."
      },
      {
        id: 9,
        question: "What is the process of loading initial instructions when a computer is turned on called?",
        options: [
          "Compilation",
          "Bootstrapping",
          "Debugging",
          "Time Sharing"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "**Bootstrapping** هي عملية تحميل مجموعة التعليمات الأولية عند تشغيل الكمبيوتر لبدء تشغيل نظام التشغيل.",
        explanation_en:
          "**Bootstrapping** is the process of loading initial instructions when a computer is first turned on."
      },
      {
        id: 10,
        question: "Which of the following is an example of an I/O device?",
        options: [
          "CPU",
          "Memory",
          "Keyboard",
          "Operating System"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "**لوحة المفاتيح (Keyboard)** جهاز إدخال (**Input Device**)، وتندرج ضمن أجهزة **I/O**.",
        explanation_en:
          "A **keyboard** is an **input device** used to send data to the computer, making it an example of an **I/O device**."
      },
      {
        id: 11,
        question: "Which of the following represents the three main objectives of an Operating System?",
        options: [
          "Security, Networking, and Gaming",
          "Efficiency, Ease of Usability, and Ability to Abstract and Extend",
          "Programming, Designing, and Testing",
          "Storage, Printing, and Browsing"
        ],
        correctAnswer: 1,
        difficulty: "Medium",
        explanation_ar:
          "الأهداف الثلاثة هي **الكفاءة (Efficiency)**، و**سهولة الاستخدام (Ease of Usability)**، و**القدرة على إخفاء تفاصيل الأجهزة والتوسع (Ability to Abstract and Extend)** لدعم أجهزة وبرامج جديدة.",
        explanation_en:
          "The three objectives are **efficiency**, **ease of usability**, and the **ability to abstract and extend** support for new devices and software."
      },
      {
        id: 12,
        question: "From the system view, the Operating System is considered a:",
        options: [
          "Resource Allocator",
          "Text Editor",
          "Programming Language",
          "Web Browser"
        ],
        correctAnswer: 0,
        difficulty: "Medium",
        explanation_ar:
          "من منظور النظام، يعمل **OS** كـ **مدير وموزّع للموارد (Resource Allocator)**؛ فيوزع وقت المعالج والذاكرة ومساحة التخزين وأجهزة الإدخال والإخراج.",
        explanation_en:
          "From the system view, the OS acts as a **resource allocator**, managing CPU time, memory, storage, and I/O devices."
      },
      {
        id: 13,
        question: "What is the main responsibility of the Bootstrap program?",
        options: [
          "Creating application programs",
          "Managing user accounts only",
          "Finding and loading the OS kernel into memory",
          "Deleting temporary files"
        ],
        correctAnswer: 2,
        difficulty: "Medium",
        explanation_ar:
          "يبحث برنامج **Bootstrap** عن نواة نظام التشغيل (**OS Kernel**) ثم يحمّلها إلى الذاكرة ويبدأ تنفيذها.",
        explanation_en:
          "The **Bootstrap program** finds the operating system **kernel**, loads it into memory, and starts its execution."
      },
      {
        id: 14,
        question: "Which of the following is a service provided by the Operating System?",
        options: [
          "Manufacturing the CPU",
          "Program Execution",
          "Designing Hardware",
          "Creating Physical Memory"
        ],
        correctAnswer: 1,
        difficulty: "Medium",
        explanation_ar:
          "**تنفيذ البرامج (Program Execution)** من خدمات نظام التشغيل، ويتضمن تحميل البرنامج إلى الذاكرة وتهيئة عمليات الإدخال والإخراج والملفات.",
        explanation_en:
          "**Program execution** is an OS service that includes loading a program into memory and initializing I/O and files."
      },
      {
        id: 15,
        question: "Which Operating System category is designed for systems where many users share limited hardware resources?",
        options: [
          "Batch System",
          "Real-Time System",
          "Time-Sharing System",
          "Single-User System"
        ],
        correctAnswer: 2,
        difficulty: "Medium",
        explanation_ar:
          "نظام **Time-Sharing** يتيح لعدة مستخدمين أو تطبيقات مشاركة موارد الجهاز عن طريق تقسيم وقت استخدامها.",
        explanation_en:
          "A **time-sharing operating system** allows multiple users or applications to share limited hardware resources by allocating time among them."
      },
      {
        id: 16,
        question: "Which of the following describes a tightly coupled system?",
        options: [
          "Each processor has its own local memory and communicates through a network.",
          "Processors share memory and a clock.",
          "Processors cannot communicate with each other.",
          "Each processor operates independently without sharing resources."
        ],
        correctAnswer: 1,
        difficulty: "Hard",
        explanation_ar:
          "في **Tightly Coupled System** تشترك المعالجات في **الذاكرة والساعة (Shared memory and a clock)**، ويحدث التواصل عادةً من خلال الذاكرة المشتركة.",
        explanation_en:
          "In a **tightly coupled system**, processors **share memory and a clock**. Communication usually takes place through shared memory."
      },
      {
        id: 17,
        question: "Which of the following is NOT an advantage of Parallel Systems?",
        options: [
          "Increased Throughput",
          "Economical",
          "Increased Reliability",
          "Each processor has its own local memory"
        ],
        correctAnswer: 3,
        difficulty: "Hard",
        explanation_ar:
          "زيادة **Throughput** والاقتصادية والاعتمادية من مميزات **Parallel Systems**. أما امتلاك كل معالج ذاكرة محلية منفصلة فهو من خصائص **Distributed Systems**.",
        explanation_en:
          "**Increased throughput**, **economical** operation, and **increased reliability** are advantages of **parallel systems**. Separate local memory for each processor is a characteristic of **distributed systems**."
      },
      {
        id: 18,
        question: "What is the main difference between Tightly Coupled and Loosely Coupled Systems?",
        options: [
          "Tightly Coupled systems use shared memory, while Loosely Coupled systems have separate local memories.",
          "Both systems always use the same memory.",
          "Loosely Coupled systems do not contain processors.",
          "Tightly Coupled systems cannot communicate."
        ],
        correctAnswer: 0,
        difficulty: "Hard",
        explanation_ar:
          "الفرق الأساسي في الذاكرة: **Tightly Coupled** تستخدم **ذاكرة مشتركة (Shared memory)**، بينما **Loosely Coupled** يمتلك كل معالج فيها **ذاكرته المحلية (Separate local memory)** ويتواصل مع غيره عبر خطوط اتصال.",
        explanation_en:
          "The key difference is memory organization: **tightly coupled systems** use **shared memory**, while **loosely coupled systems** give each processor its own **local memory** and use communication links."
      },
      {
        id: 19,
        question: "Which statement correctly describes Hard Real-Time Systems?",
        options: [
          "They allow unlimited delays in program execution.",
          "They are mainly designed for general-purpose applications.",
          "They require strict timing constraints and may have limited or absent secondary storage.",
          "They are mainly used for web browsing."
        ],
        correctAnswer: 2,
        difficulty: "Hard",
        explanation_ar:
          "أنظمة **Hard Real-Time** تلتزم بـ **قيود زمنية صارمة (Strict timing constraints)**، وقد تكون مساحة التخزين الثانوية محدودة أو غير موجودة، مع استخدام الذاكرة قصيرة المدى أو **ROM**.",
        explanation_en:
          "**Hard real-time systems** must satisfy **strict timing constraints**. Secondary storage may be limited or absent, and data may be stored in short-term memory or **ROM**."
      },
      {
        id: 20,
        question: "A computer system distributes computation among several physical processors. Each processor has its own local memory, and processors communicate through high-speed buses or telephone lines. Which system is being described?",
        options: [
          "Batch System",
          "Parallel System",
          "Time-Sharing System",
          "Distributed System"
        ],
        correctAnswer: 3,
        difficulty: "Hard",
        explanation_ar:
          "هذا وصف **Distributed Systems**؛ إذ توزّع العمليات على عدة معالجات، ولكل معالج **ذاكرته المحلية**، ويتم التواصل عبر وسائل اتصال مختلفة مثل high-speed buses.",
        explanation_en:
          "This describes a **distributed system**: computation is distributed among multiple physical processors, each with **local memory**, communicating through links such as high-speed buses."
      }
    ]
  });
})();

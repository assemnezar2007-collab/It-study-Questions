/**
 * IT Session 1 — Question Bank (Pages 1–24 of Chapter 1: Introduction to Information Technology)
 * Difficulty Distribution: 5 Easy · 3 Medium · 2 Hard (10 MCQ Questions)
 */
(function () {
  "use strict";

  window.SessionRegistry.register({
    id: "session-1",
    number: 1,
    badge: "Session 01",
    title: "IT Session 1",
    topic: "أساسيات تكنولوجيا المعلومات ومكونات الحاسوب ونظم المعلومات",
    description:
      "تغطي مفهوم Information Technology ومكونات وخصائص الحاسوب، أجهزة الإدخال والإخراج، الفرق بين Data و Information و Knowledge، أداء الأنظمة، ومقدمة CBIS والشبكات (الصفحات 1 – 24).",
    sourceNote: "Chapter 1 — Pages 1 to 24",
    questions: [
      {
        id: 1,
        question: "What are the two main components of Information Technology (IT)?",
        options: [
          "Hardware and Databases",
          "Computer and Communications Network",
          "Input Devices and Output Devices",
          "System Software and Application Software"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "تتكوّن **تكنولوجيا المعلومات (IT)** من مكوّنين رئيسيين هما: **الحاسوب (Computer)** الذي يستقبل البيانات ويعالجها ويخزنها ويعرضها، و**شبكة الاتصالات (Communications Network)** التي تربط الأماكن المختلفة لتمكين الأشخاص من إرسال واستقبال المعلومات.",
        explanation_en:
          "**Information Technology (IT)** consists of two primary components: the **Computer** (electronic systems that accept, process, store, and present data) and the **Communications Network** (interconnection of locations through a medium to send and receive information)."
      },
      {
        id: 2,
        question: "According to the characteristics of a computer, when can a computer produce a wrong result?",
        options: [
          "When it performs billions of calculations per second",
          "When it stores a large amount of data permanently",
          "Only when the data given to the computer is not correct",
          "Whenever it follows the sequence of instructions in a program"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "من أهم خصائص الحاسوب **الدقة (Accuracy)**؛ فهو يقدّم نتائج خالية من الأخطاء حتى مع كميات كبيرة من البيانات، ولا تكون النتيجة خاطئة **إلا إذا كانت البيانات المدخلة إليه غير صحيحة**.",
        explanation_en:
          "**Accuracy** means a computer processes large amounts of data and provides results without errors. A result can be wrong **only if the data given to the computer is not correct**."
      },
      {
        id: 3,
        question: "Which hardware device is an output device that produces a hard copy of digital information on paper?",
        options: [
          "Printer",
          "Keyboard",
          "Mouse",
          "Central Processing Unit (CPU)"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "**الطابعة (Printer)** هي من **أجهزة الإخراج (Output Devices)** وتقوم بإنتاج نسخة ورقية مادية (**Hard Copy**) من المعلومات الرقمية على الورق، بينما لوحة المفاتيح والفأرة من أجهزة الإدخال.",
        explanation_en:
          "A **Printer** is an **Output Device** that delivers processing results by producing a **hard copy** of digital information on paper, whereas a keyboard and mouse are input devices."
      },
      {
        id: 4,
        question: "Which term refers specifically to raw facts before they are organized into meaningful value?",
        options: [
          "Information",
          "Knowledge",
          "Process",
          "Data"
        ],
        correctAnswer: 3,
        difficulty: "Easy",
        explanation_ar:
          "**البيانات (Data)** هي **حقائق خام (Raw facts)** غير منظمة بعد. وعند تنظيمها وإيجاد علاقات بينها لتصبح ذات قيمة إضافية تتحول إلى **معلومات (Information)**.",
        explanation_en:
          "**Data** refers to **raw facts**. Once data is organized and relationships are established so it gains additional value beyond the facts themselves, it becomes **Information**."
      },
      {
        id: 5,
        question: "In a Computer-Based Information System (CBIS), how is a Database defined?",
        options: [
          "The electronic transmission of signals for communications",
          "An organized collection of facts and information, typically consisting of two or more related data files",
          "A pointing device used to control the cursor on the screen",
          "Computer equipment used to perform input, processing, storage, and output activities"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "**قاعدة البيانات (Database)** في نظم المعلومات المحوسبة (**CBIS**) هي مجموعة منظمة من الحقائق والمعلومات، وتتكون عادةً من **ملفين أو أكثر من ملفات البيانات المترابطة (Related data files)**.",
        explanation_en:
          "In a **CBIS**, a **Database** is defined as an **organized collection of facts and information**, typically consisting of **two or more related data files**."
      },
      {
        id: 6,
        question: "In an Information System, what is the specific function of Feedback?",
        options: [
          "Gathering and capturing raw data from external sources",
          "Producing useful information in the form of final documents",
          "Using output to make changes to input or processing activities",
          "Connecting different geographic locations through a transmission medium"
        ],
        correctAnswer: 2,
        difficulty: "Medium",
        explanation_ar:
          "**التغذية الراجعة (Feedback)** في نظام المعلومات هي **مخرجات (Output) تُستخدم لإجراء تعديلات على أنشطة الإدخال (Input) أو المعالجة (Processing)** للتأكد من تحقيق أهداف النظام، بينما الإدخال يجمع البيانات الخام والمخرجات تنتج المعلومات المفيدة.",
        explanation_en:
          "**Feedback** in an information system is **output that is used to make changes to input or processing activities** to verify whether system goals are met, distinguishing it from data capture (inputs) and document generation (outputs)."
      },
      {
        id: 7,
        question: "What is the main difference between System Software and Application Software?",
        options: [
          "System software controls basic computer operations, while application software allows users to accomplish specific tasks.",
          "System software refers to physical computer equipment, while application software refers to digital files.",
          "System software is used only for spreadsheets, while application software manages operating systems.",
          "System software connects global networks, while application software transmits electronic signals."
        ],
        correctAnswer: 0,
        difficulty: "Medium",
        explanation_ar:
          "تنقسم البرمجيات (**Software**) إلى نوعين: **برمجيات النظام (System Software)** مثل أنظمة التشغيل وتتحكم في **العمليات الأساسية للحاسوب**، و**البرمجيات التطبيقية (Application Software)** مثل Word وExcel وتتيح للمستخدم إنجاز **مهام محددة**.",
        explanation_en:
          "**Software** is divided into **System Software** (such as operating systems), which **controls basic computer operations**, and **Application Software** (such as Word or Excel), which **allows users to accomplish specific tasks**."
      },
      {
        id: 8,
        question: "How does the Web differ from the Internet?",
        options: [
          "The Web is the world's largest computer network, while the Internet is a private network inside one company.",
          "The Internet is the world's largest network of interconnected networks, while the Web is a network of links on the Internet to documents containing text, graphics, video, and sound.",
          "The Internet only connects two related data files, while the Web connects hardware input devices.",
          "The Web and the Internet are both standalone closed systems with no external interaction."
        ],
        correctAnswer: 1,
        difficulty: "Medium",
        explanation_ar:
          "**الإنترنت (Internet)** هو أكبر شبكة حاسوب في العالم تتكون من آلاف الشبكات المترابطة لتبادل المعلومات بحرية، أما **الويب (Web)** فهو **شبكة من الروابط على الإنترنت** تصل إلى مستندات تحتوي على **نصوص ورسومات وفيديو وصوت**.",
        explanation_en:
          "The **Internet** is the world's largest computer network consisting of thousands of interconnected networks, whereas the **Web** is a **network of links on the Internet** to documents containing **text, graphics, video, and sound**."
      },
      {
        id: 9,
        question: "A system has a stated goal of completing 20 tasks. It successfully achieves 15 tasks (75% of its goal) while producing 15 outputs from 5 units of consumed resources (a ratio of 3.0). Which performance measures do 75% and 3.0 represent?",
        options: [
          "75% represents Efficiency, and 3.0 represents Effectiveness.",
          "75% represents Reliability, and 3.0 represents Accuracy.",
          "75% represents Effectiveness (achieved divided by stated goal), and 3.0 represents Efficiency (produced divided by consumed).",
          "Both 75% and 3.0 represent Efficiency because both evaluate system output."
        ],
        correctAnswer: 2,
        difficulty: "Hard",
        explanation_ar:
          "في قياس أداء النظام (**System Performance**): تقيس **الفاعلية (Effectiveness)** مدى تحقيق الهدف (**ما تم تحقيقه ÷ الهدف المحدد** = 15 ÷ 20 = 75%)، بينما تقيس **الكفاءة (Efficiency)** استغلال الموارد (**ما تم إنتاجه ÷ ما تم استهلاكه** = 15 ÷ 5 = 3.0).",
        explanation_en:
          "In **System Performance**: **Effectiveness** measures what is **achieved divided by the stated goal** (15 / 20 = 75%), while **Efficiency** measures what is **produced divided by what is consumed** (15 / 5 = 3.0)."
      },
      {
        id: 10,
        question: "A company's computer system exchanges information with partner systems, and its analysts use their awareness and understanding of information to define relationships among raw data to support a business task. Which two concepts are demonstrated in this scenario?",
        options: [
          "A Closed System and Raw Data",
          "A Closed System and Control Sequence",
          "An Output Device and Hardware",
          "An Open System and Knowledge"
        ],
        correctAnswer: 3,
        difficulty: "Hard",
        explanation_ar:
          "تبادل المعلومات مع أنظمة أخرى يمثل **النظام المفتوح (Open System)** الذي يتفاعل مع الأنظمة الأخرى ويستقبل منها المعلومات ويزودها بها، بينما استخدام الوعي والفهم للمعلومات لتحديد العلاقات بين البيانات ودعم مهمة معينة يمثل **المعرفة (Knowledge)**.",
        explanation_en:
          "Exchanging information with external systems demonstrates an **Open System** (which interfaces and interacts with other systems), while applying awareness and understanding of information to define relationships among data to support a task demonstrates **Knowledge**."
      }
    ]
  });
})();

/**
 * IT Session 4 — Question Bank (Data Communications — Lecture 1)
 * Source: DATA COMMUNICATIONS Lecture 1 (Dr. Abeer Saber, Pages 1–22)
 * Difficulty Distribution: 5 Easy · 3 Medium · 2 Hard (10 MCQ Questions)
 */
(function () {
  "use strict";

  window.SessionRegistry.register({
    id: "session-4",
    number: 4,
    badge: "Session 04",
    title: "IT Session 4",
    topic: "اتصالات البيانات — Data Communications (Lecture 1)",
    description:
      "تغطي مفهوم Data Communications وخصائص فاعليتها (Delivery, Accuracy, Timeliness, Jitter)، مكونات نظام الاتصال الخمسة، أوضاع الإرسال (Simplex, Half-Duplex, Full-Duplex)، معايير الشبكة، و Point-to-Point مقابل Multipoint.",
    sourceNote: "Data Communications — Lecture 1 (Pages 1 to 22)",
    questions: [
      {
        id: 1,
        question: "What is Data Communications?",
        options: [
          "The permanent storage of data inside a single offline computer",
          "The exchange of data between two devices via some form of transmission medium such as a wire cable",
          "The process of writing HTML pages using a text editor",
          "The manufacturing of physical computer processors"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "**اتصالات البيانات (Data Communications)** هي **تبادل البيانات بين جهازين** عبر نوع من **وسائط النقل (Transmission Medium)** مثل الكابل السلكي، ويتطلب ذلك وجود نظام اتصال يتكون من **Hardware** و **Software**.",
        explanation_en:
          "**Data communications** are defined as the **exchange of data between two devices** via some form of **transmission medium** such as a wire cable, requiring a communication system made of hardware and software."
      },
      {
        id: 2,
        question: "Which component of a data communications system is a set of rules that govern data communications and represent an agreement between communicating devices?",
        options: [
          "Message",
          "Transmission medium",
          "Protocol",
          "Receiver"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "**البروتوكول (Protocol)** هو **مجموعة من القواعد (Set of rules)** التي تحكم عملية اتصال البيانات وتمثّل **اتفاقاً** بين الأجهزة المتواصلة، وبدونه قد تتصل الأجهزة مادياً لكنها لا تستطيع فهم بعضها.",
        explanation_en:
          "A **Protocol** is a **set of rules that govern data communications**. It represents an **agreement** between the communicating devices."
      },
      {
        id: 3,
        question: "Which of the following is an example of a transmission medium in a data communications system?",
        options: [
          "Fiber-optic cable",
          "Workstation",
          "Text message",
          "Television"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "**وسيط النقل (Transmission Medium)** هو المسار المادي الذي تنتقل عبره الرسالة من المرسل إلى المستقبل، ومن أمثلته: **twisted-pair wire** و **coaxial cable** و **fiber-optic cable** و **radio waves**.",
        explanation_en:
          "A **transmission medium** is the physical path by which a message travels from sender to receiver. Examples include **twisted-pair wire**, **coaxial cable**, **fiber-optic cable**, and **radio waves**."
      },
      {
        id: 4,
        question: "In which data transmission mode is communication unidirectional (like a one-way street), with keyboards and traditional monitors as common examples?",
        options: [
          "Full-Duplex",
          "Half-Duplex",
          "Multipoint",
          "Simplex"
        ],
        correctAnswer: 3,
        difficulty: "Easy",
        explanation_ar:
          "في وضع **Simplex** يكون الاتصال **أحادي الاتجاه (Unidirectional)** مثل شارع ذي اتجاه واحد؛ جهاز واحد فقط يرسل والآخر يستقبل فقط، مثل **لوحة المفاتيح (Keyboard)** و**الشاشة التقليدية (Monitor)**.",
        explanation_en:
          "In **Simplex** mode, communication is **unidirectional**, like a one-way street: only one device can transmit and the other can only receive. **Keyboards** and **traditional monitors** are classic examples."
      },
      {
        id: 5,
        question: "In a computer network, what are the connected devices (such as computers or printers capable of sending and/or receiving data) often referred to as?",
        options: [
          "Protocols",
          "Nodes",
          "Packets",
          "Channels"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "**الشبكة (Network)** هي مجموعة من الأجهزة المتصلة بروابط اتصال، ويُطلق على هذه الأجهزة غالباً اسم **عُقَد (Nodes)**؛ ويمكن أن تكون الـ **Node** حاسوباً أو طابعة أو أي جهاز قادر على إرسال أو استقبال البيانات.",
        explanation_en:
          "A **network** is a set of devices—often referred to as **nodes**—connected by communication links. A **node** can be a computer, printer, or any device capable of sending and/or receiving data."
      },
      {
        id: 6,
        question: "How do Timeliness and Jitter differ as characteristics of an effective data communications system?",
        options: [
          "Timeliness protects data from unauthorized access, whereas Jitter delivers data to the correct destination.",
          "Timeliness measures hardware cost, whereas Jitter measures the number of users on a network.",
          "Timeliness requires delivering data without late arrival (such as real-time audio/video), whereas Jitter refers to the variation (uneven delay) in packet arrival times.",
          "Both Timeliness and Jitter refer exclusively to whether data was altered during transmission."
        ],
        correctAnswer: 2,
        difficulty: "Medium",
        explanation_ar:
          "**التوقيت المناسب (Timeliness)** يعني وصول البيانات في وقتها لأن البيانات المتأخرة عديمة الفائدة (وفي الصوت والفيديو يُسمى **real-time transmission**)، بينما **الارتعاش (Jitter)** يشير إلى **التفاوت في زمن وصول الحزم (Variation in packet arrival time)** أي التأخير غير المنتظم بين حزم الصوت أو الفيديو.",
        explanation_en:
          "**Timeliness** means delivering data in a timely manner so it is not late and useless (called **real-time transmission** for audio/video), whereas **Jitter** refers to the **variation in packet arrival time**—the uneven delay in delivering audio or video packets."
      },
      {
        id: 7,
        question: "How does channel capacity usage differ between Half-Duplex and Full-Duplex modes?",
        options: [
          "In Half-Duplex, the entire channel capacity is taken over by whichever device is transmitting at the time; in Full-Duplex, the channel capacity is shared (divided) between both directions simultaneously.",
          "In Half-Duplex, both devices transmit and receive simultaneously; in Full-Duplex, only one device can ever transmit.",
          "In Full-Duplex, only one station uses 100% of the link while the other station is permanently receive-only.",
          "Neither Half-Duplex nor Full-Duplex allows two-way communication between stations."
        ],
        correctAnswer: 0,
        difficulty: "Medium",
        explanation_ar:
          "في **Half-Duplex** يمكن لكل جهاز الإرسال والاستقبال لكن **ليس في نفس الوقت**، فتستحوذ المحطة المرسلة على **كامل سعة القناة (Entire capacity)** أثناء الإرسال. أما في **Full-Duplex** (مثل شبكة الهاتف) فيمكن الإرسال والاستقبال **في آن واحد**، ولذلك **تُقسم سعة القناة وتُشارك** بين الاتجاهين.",
        explanation_en:
          "In **Half-Duplex**, devices take turns and the **entire capacity** of the channel is taken over by whichever device is transmitting at the time. In **Full-Duplex** (such as a telephone network), both stations transmit and receive **simultaneously**, so the channel capacity must be **shared/divided** between the two directions."
      },
      {
        id: 8,
        question: "Which two time-based metrics are used to measure Network Performance, and what does each represent?",
        options: [
          "Frequency of failure and catastrophe robustness",
          "Transit time (time for a message to travel from one device to another) and Response time (elapsed time between an inquiry and a response)",
          "Jitter time and Protocol setup time",
          "Delivery accuracy and Unauthorized breach recovery time"
        ],
        correctAnswer: 1,
        difficulty: "Medium",
        explanation_ar:
          "يُقاس **أداء الشبكة (Network Performance)** بعدة طرق منها: **زمن العبور (Transit Time)** وهو الوقت اللازم لانتقال رسالة من جهاز إلى آخر، و**زمن الاستجابة (Response Time)** وهو الوقت المنقضي بين إرسال استعلام وتلقي الرد.",
        explanation_en:
          "**Network Performance** can be measured using **transit time** (the amount of time required for a message to travel from one device to another) and **response time** (the elapsed time between an inquiry and a response)."
      },
      {
        id: 9,
        question: "An infrared remote control uses a dedicated link to a television where the entire capacity is reserved for those two devices, while an office mainframe connects to three stations over a single link where stations must take turns using the channel. Which connection types are described?",
        options: [
          "Multipoint connection for the remote control, and Simplex connection for the mainframe",
          "Spatially shared Multipoint connection for both devices",
          "Point-to-Point connection for both devices",
          "Point-to-Point connection for the remote control, and a Timeshared (temporally shared) Multipoint connection for the mainframe"
        ],
        correctAnswer: 3,
        difficulty: "Hard",
        explanation_ar:
          "الريموت والتلفزيون مثال صريح على اتصال **Point-to-Point** لأنه رابط مخصص لجهازين فقط وتُحجز كامل سعته لهما. أما اشتراك أكثر من جهازين (الـ Mainframe و3 محطات) في رابط واحد مع **تناوب المستخدمين بالأدوار** فيسمى اتصال **Multipoint (Multidrop)** مشترك زمنياً (**Timeshared / Temporally shared**).",
        explanation_en:
          "An infrared remote control and a TV establish a **Point-to-Point** connection (a dedicated link reserving full capacity between two devices). When **more than two devices** share a single link and **must take turns**, it is a **Timeshared (temporally shared) Multipoint** connection."
      },
      {
        id: 10,
        question: "A company's network rarely fails, recovers quickly after any link outage, and remains robust in a catastrophe, while also protecting data from unauthorized access and implementing breach-recovery policies. Which two network criteria are primarily being satisfied?",
        options: [
          "Performance and Jitter",
          "Delivery and Simplex Transmission",
          "Reliability and Security",
          "Timeliness and Multipoint Sharing"
        ],
        correctAnswer: 2,
        difficulty: "Hard",
        explanation_ar:
          "قلة تكرار الأعطال وسرعة التعافي والصمود أمام الكوارث هي مقاييس **الموثوقية (Reliability)**، بينما حماية البيانات من الوصول غير المصرح به والتلف وتطبيق سياسات التعافي من الاختراقات وفقدان البيانات هي عناصر **الأمان (Security)**.",
        explanation_en:
          "Low **frequency of failure**, fast **recovery time**, and **robustness in a catastrophe** measure **Reliability**, while protecting data from **unauthorized access** and damage and implementing **recovery policies** for breaches address **Security**."
      }
    ]
  });
})();

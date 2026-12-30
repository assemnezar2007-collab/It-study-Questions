/**
 * IT Session 7 — Question Bank (CH03-IT: Data Communication And Computer Networking — Lecture 02)
 * Source: Lecture 02 — Data Communication And Computer Networking (Pages 1–23)
 * Difficulty Distribution: 5 Easy · 3 Medium · 2 Hard (10 MCQ Questions)
 */
(function () {
  "use strict";

  window.SessionRegistry.register({
    id: "session-7",
    number: 7,
    badge: "Session 07",
    title: "IT Session 7",
    topic: "اتصالات البيانات وشبكات الحاسوب — CH03-IT (Lecture 02)",
    description:
      "تغطي مفهوم Data Communication ومكوناته وخصائصه، مكونات الشبكة البسيطة وأجهزة التوجيه (Router)، وسائط الاتصال السلكية، أشكال الشبكات (Topologies)، تقنيات Bluetooth و Wi-Fi، وأنواع الشبكات (PAN, LAN, MAN, WAN) والإنترنت والويب.",
    sourceNote: "CH03-IT — Lecture 02: Data Communication And Computer Networking (Pages 1 to 23)",
    questions: [
      {
        id: 1,
        question: "According to Lecture 02, how is Data Communication defined?",
        options: [
          "The permanent storage of data inside a single computer",
          "The active process of transporting data from one point to another",
          "The process of designing web pages with HTML tags",
          "A software program used to browse different websites"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "تُعرّف **اتصالات البيانات (Data Communication)** في المحاضرة بأنها **العملية النشطة لنقل البيانات من نقطة إلى أخرى (The active process of transporting data from one point to another)**، وذلك لأن المعلومات لا تكون مفيدة بمفردها ما لم تصل للشخص المناسب في الوقت المناسب.",
        explanation_en:
          "In Lecture 02, **Data Communication** is defined as **the active process of transporting data from one point to another**, since generated information is not useful in itself unless delivered to the right person at the right time."
      },
      {
        id: 2,
        question: "Which component of a data communication system is the channel over which the message is sent?",
        options: [
          "Medium",
          "Transmitter",
          "Receiver",
          "Protocol"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "**الوسيط (Medium)** هو **القناة (Channel)** التي تُرسَل عبرها الرسالة من المرسل (**Transmitter**) إلى المستقبل (**Receiver**)، بينما **Protocol** هو مجموعة القواعد التي تحكم نقل البيانات.",
        explanation_en:
          "The **Medium** is the **channel over which the message is sent** from the **Transmitter** (sender) to the **Receiver**, while the **Protocol** is the set of rules guiding transmission."
      },
      {
        id: 3,
        question: "Which device is used to route packets of data through different networks, ensuring that data sent gets to the correct address?",
        options: [
          "Keyboard",
          "Network interface card (NIC)",
          "Router",
          "Optical fiber"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "**الموجّه (Router)** هو الجهاز المستخدم لـ **توجيه حزم البيانات (Route packets of data)** عبر **الشبكات المختلفة** لضمان وصول البيانات المرسلة إلى العنوان الصحيح.",
        explanation_en:
          "A **Router** is a device used to **route packets of data through different networks**, ensuring that data sent reaches the **correct address**."
      },
      {
        id: 4,
        question: "Which wired communication medium consists of one or more filaments of glass fiber wrapped in protective layers that carries data by means of pulses of light?",
        options: [
          "Wire pairs",
          "Twisted pair",
          "Coaxial cable",
          "Optical fiber"
        ],
        correctAnswer: 3,
        difficulty: "Easy",
        explanation_ar:
          "**الألياف الضوئية (Optical fiber)** تتكون من **شعيرات من الألياف الزجاجية (Filaments of glass fiber)** ملفوفة بطبقات واقية، وتنقل البيانات عن طريق **نبضات الضوء (Pulses of light)**.",
        explanation_en:
          "**Optical fiber** consists of one or more **filaments of glass fiber** wrapped in protective layers and carries data by means of **pulses of light**."
      },
      {
        id: 5,
        question: "Which type of network is organized around an individual person within a single building?",
        options: [
          "WAN (Wide Area Network)",
          "PAN (Personal Area Network)",
          "MAN (Metropolitan Area Network)",
          "Internet"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "**الشبكة الشخصية (PAN — Personal Area Network)** هي شبكة حاسوب منظَّمة حول **شخص واحد (Individual person)** داخل مبنى واحد.",
        explanation_en:
          "A **PAN (Personal Area Network)** is a computer network organized around an **individual person** within a single building."
      },
      {
        id: 6,
        question: "In the Data Communication Components diagram, what is the exact role of a Protocol?",
        options: [
          "To physically connect copper wires into a twisted pair",
          "To act as the receiver that stores final information",
          "To provide the set of rules that guides how data is transmitted from encoding to decoding",
          "To generate raw data inside the client computer"
        ],
        correctAnswer: 2,
        difficulty: "Medium",
        explanation_ar:
          "**البروتوكول (Protocol)** هو **مجموعة القواعد (Set of rules)** التي توجّه كيفية إرسال البيانات **من الترميز إلى فك الترميز (From encoding to decoding)**، ويمثل اتفاقاً بين الأجهزة المتواصلة.",
        explanation_en:
          "The **Protocol** is the **set of rules** that guides how data is transmitted **from encoding to decoding**, acting as an agreement between the communicating devices."
      },
      {
        id: 7,
        question: "How do Wire Pairs, Twisted Pair, and Coaxial Cable differ in their construction or typical uses?",
        options: [
          "Wire pairs are used for local telephone and short-distance digital communication (usually copper); twisted pair twists copper wires into pairs; coaxial cable uses copper or aluminum wire wrapped with an insulating layer for cable TV and office LANs.",
          "Coaxial cable transmits pulses of light through glass filaments, whereas wire pairs connect entire countries.",
          "Wire pairs and coaxial cable are both wireless technologies using radio access points.",
          "Twisted pair is only used for cable television systems, while optical fiber is made of aluminum."
        ],
        correctAnswer: 0,
        difficulty: "Medium",
        explanation_ar:
          "تُستخدم **Wire Pairs** (عادةً من النحاس) في **الهاتف المحلي والاتصالات الرقمية لمسافات قصيرة**، وتتكوّن **Twisted pair** من أسلاك نحاسية **مجدولة في أزواج**، أما **Coaxial cable** فيتكون من سلك **نحاس أو ألومنيوم** ملفوف بطبقة عازلة ويُستخدم بكثرة في **أنظمة تلفزيون الكابل ومباني المكاتب للـ LAN**.",
        explanation_en:
          "**Wire pairs** (usually copper) are used for **local telephone** and **short-distance digital communication**; **twisted pair** consists of copper wires **twisted into pairs**; and **coaxial cable** uses a **copper or aluminum wire** wrapped with an insulating layer, widely used in **cable TV systems** and **office LANs**."
      },
      {
        id: 8,
        question: "How do Bluetooth and Wi-Fi differ as wireless technologies?",
        options: [
          "Bluetooth requires access points for wireless LANs, while Wi-Fi links up to 8 devices in a 10-m area.",
          "Wi-Fi is used for personal keyboards only, while Bluetooth is the best-known example of a public WAN.",
          "Both Bluetooth and Wi-Fi use coaxial cables wrapped in an insulating layer.",
          "Bluetooth links up to 8 devices in a 10-m area (such as phones, wireless keyboards, mice, and printers), while Wi-Fi is used for wireless LAN and Internet access via access points and has weak security features."
        ],
        correctAnswer: 3,
        difficulty: "Medium",
        explanation_ar:
          "يربط **Bluetooth** ما يصل إلى **8 أجهزة ضمن مساحة 10 أمتار** (مثل الهواتف ولوحات المفاتيح والفأرة اللاسلكية والطابعات)، بينما تُستخدم **Wi-Fi** للشبكات المحلية اللاسلكية (**Wireless LAN**) والوصول للإنترنت عبر **نقاط الوصول (Access points)** وتتميّز بـ **خصائص أمان ضعيفة (Weak security features)**.",
        explanation_en:
          "**Bluetooth** links **up to 8 devices in a 10-m area** (such as cell phones, PDAs, wireless keyboards/mice, PCs, and printers), while **Wi-Fi** provides **wireless LAN** and wireless Internet access using **access points** (radio receiver/transmitter) and is noted for **weak security features**."
      },
      {
        id: 9,
        question: "Compare these three networks: (1) an office building sharing printers and data storage using Ethernet cables and hubs, (2) a college campus spanning several buildings across a small region, and (3) the global Internet connecting billions of devices across countries. Which classification matches (1), (2), and (3) in order?",
        options: [
          "PAN, LAN, and MAN",
          "LAN, MAN, and WAN",
          "MAN, LAN, and WAN",
          "WAN, MAN, and LAN"
        ],
        correctAnswer: 1,
        difficulty: "Hard",
        explanation_ar:
          "وفقاً لنطاق الشبكة: (1) مبنى مكتبي واحد يشارك الطابعات والتخزين عبر كابلات Ethernet و Hubs هو **LAN (Local Area Network)**، و(2) الحرم الجامعي أو المدينة الكاملة أكبر من LAN ويُعد **MAN (Metropolitan Area Network)**، و(3) شبكة عالمية تغطي دولاً وتضم شبكات أصغر مثل الإنترنت تُعد **WAN (Wide Area Network)**.",
        explanation_en:
          "Matching scope to network type: (1) a single office building sharing printers/storage via inexpensive Ethernet hardware is a **LAN**; (2) a college campus or city spanning a small region (larger than a LAN) is a **MAN**; and (3) a country/worldwide network containing smaller LANs/MANs—with the Internet as the best-known public example—is a **WAN**."
      },
      {
        id: 10,
        question: "An organization sends video and voice data over a simple network composed of client computers, a server running a Network Operating System (NOS), NICs, and a switch. According to Lecture 02, what must be true for 'Timeliness' in this system, and which two higher-level concepts distinguish the global infrastructure from the collection of related websites accessed through it?",
        options: [
          "Late data can still be useful for live voice; the Web connects billions of physical devices while the Internet is made of related text and images.",
          "Data only needs to reach the switch with no regard to order; LAN and MAN are interchangeable names for websites.",
          "Video, audio, and voice must be delivered as they are produced, in the same order, and without significant delay; the Internet is the global network of billions of devices, while the World Wide Web (Web) is the collection of different websites accessed through it.",
          "Only Delivery and Accuracy affect data communication effectiveness in Lecture 02; Timeliness applies only to printed documents."
        ],
        correctAnswer: 2,
        difficulty: "Hard",
        explanation_ar:
          "لتحقيق **التوقيت المناسب (Timeliness)** مع بيانات الصوت والفيديو، يجب تسليمها **أثناء إنتاجها وبنفس ترتيب إنتاجها ودون تأخير كبير** (لأن البيانات المتأخرة عديمة الفائدة). كما أن **الإنترنت (Internet)** هو **الشبكة العالمية لمليارات الحواسيب والأجهزة**، بينما **الشبكة العنكبوتية (World Wide Web / Web)** هي **مجموعة المواقع المختلفة** التي يتم الوصول إليها عبر الإنترنت.",
        explanation_en:
          "For **Timeliness** with video, audio, and voice, data must be delivered **as produced, in the same order, and without significant delay** (late data are useless). Also, the **Internet** is the global network of billions of devices, whereas the **World Wide Web (the Web)** is the collection of different **websites** (related text, images, and resources) accessed through the Internet."
      }
    ]
  });
})();

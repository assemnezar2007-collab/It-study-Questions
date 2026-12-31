/**
 * IT Session 8 — Question Bank (Computer Architecture — Dr. Abeer Saber)
 * Source: Computer Architecture PDF (Pages 1–36)
 * Difficulty Distribution: 15 Easy · 7 Medium · 8 Hard (30 MCQ Questions)
 */
(function () {
  "use strict";

  window.SessionRegistry.register({
    id: "session-8",
    number: 8,
    badge: "Session 08",
    title: "IT Session 8",
    topic: "معمارية الحاسوب — Computer Architecture",
    description:
      "تغطي Structure و Function، وظائف الحاسوب الأربع، معمارية ENIAC و Von Neumann، التعليمات والـ Opcode والـ Registers، دورة Fetch Cycle ومثال التنفيذ، والـ Buses (Data / Address / Control).",
    sourceNote: "Computer Architecture — Dr. Abeer Saber (Pages 1 to 36)",
    questions: [
      /* ==================== EASY (15 Questions: 1–15) ==================== */
      {
        id: 1,
        question: "In Computer Architecture, what does the term 'Structure' refer to?",
        options: [
          "The way in which components relate to each other",
          "What each individual component does",
          "The speed at which a program is downloaded",
          "The number of users connected to a network"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "في معمارية الحاسوب، تعني **البنية (Structure)** **الطريقة التي ترتبط بها المكونات ببعضها البعض (The way in which components relate to each other)**، بينما تشير **الوظيفة (Function)** إلى ما يفعله كل مكون.",
        explanation_en:
          "In Computer Architecture, **Structure** is **the way in which components relate to each other**, whereas **Function** describes what each component does."
      },
      {
        id: 2,
        question: "In Computer Architecture, what does the term 'Function' describe?",
        options: [
          "The physical size of the system bus",
          "What each component does",
          "The binary code of each memory address",
          "The protective layers around a cable"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "تشير **الوظيفة (Function)** إلى **ما يقوم به كل مكون داخل الحاسوب (What each component does)** مثل معالجة البيانات وتخزينها ونقلها والتحكم فيها.",
        explanation_en:
          "**Function** refers to **what each component does** (e.g., data processing, data storage, data movement, and control)."
      },
      {
        id: 3,
        question: "Which of the following is NOT one of the four basic functions that a computer can perform?",
        options: [
          "Data processing",
          "Data storage",
          "Web page styling",
          "Control"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "الوظائف الأساسية الأربع للحاسوب هي: **معالجة البيانات (Data processing)**، **تخزين البيانات (Data storage)**، **نقل البيانات (Data movement)**، و**التحكم (Control)**.",
        explanation_en:
          "The four basic computer functions are **data processing**, **data storage**, **data movement**, and **control**. Web page styling is not one of them."
      },
      {
        id: 4,
        question: "Which unit manages the computer's resources and orchestrates the performance of its functional parts in response to instructions?",
        options: [
          "ALU (Arithmetic Logic Unit)",
          "Data Bus",
          "I/O Module",
          "Control Unit"
        ],
        correctAnswer: 3,
        difficulty: "Easy",
        explanation_ar:
          "**وحدة التحكم (Control Unit)** هي المسؤولة عن **إدارة موارد الحاسوب وتنسيق أداء أجزائه الوظيفية** استجابةً للتعليمات.",
        explanation_en:
          "The **Control Unit** manages the computer's resources and **orchestrates the performance of its functional parts** in response to instructions."
      },
      {
        id: 5,
        question: "In the top-down view of a computer (Figure 1.1), which interconnection links the I/O, Main memory, and CPU?",
        options: [
          "System Bus",
          "Internal Bus",
          "Control Memory",
          "Accumulator"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "على مستوى الحاسوب الكلي، يربط **ناقل النظام (System Bus)** بين المكونات الرئيسية الثلاثة: **I/O** و **Main memory** و **CPU**.",
        explanation_en:
          "At the top computer level, the **System Bus** interconnects the **I/O**, **Main memory**, and **CPU**. The **Internal Bus** is inside the CPU."
      },
      {
        id: 6,
        question: "Which of the following statements is true about ENIAC?",
        options: [
          "It used the binary system to store programs",
          "It was the first electrical computer, used the decimal system, and could not store programs",
          "It was based on Von Neumann stored-program architecture",
          "It could execute HTML documents directly"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "حاسوب **ENIAC** هو **أول حاسوب كهربائي (First electrical computer)**، وكان يستخدم **النظام العشري (Decimal system)** ولم يكن قادراً على **تخزين البرامج (Can't store program)**.",
        explanation_en:
          "**ENIAC** was the **first electrical computer**, used the **decimal system**, and **could not store programs** in memory."
      },
      {
        id: 7,
        question: "In an instruction operation, what does the 'operator' represent?",
        options: [
          "The memory address of the next instruction",
          "The data to be processed",
          "The operation itself",
          "The external I/O device"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "تتكوّن أي عملية من جزأين: **المعامِل/العملية (Operator)** الذي يمثّل **العملية نفسها** (مثل الجمع أو الطرح)، و**المُعامَل عليه (Operand)** الذي يمثّل **البيانات المراد معالجتها**.",
        explanation_en:
          "Every operation consists of an **operator** (which represents **the operation itself**) and an **operand** (which represents the data to process)."
      },
      {
        id: 8,
        question: "How many operands does a unary operator take?",
        options: [
          "Zero operands",
          "Two operands",
          "Three operands",
          "One operand"
        ],
        correctAnswer: 3,
        difficulty: "Easy",
        explanation_ar:
          "**المُعامِل الأحادي (Unary operator)** يأخذ **معاملاً واحداً فقط (One operand)**، بينما **المعامل الثنائي (Binary operator)** يأخذ معامِلَين.",
        explanation_en:
          "A **unary operator** takes **one operand**, whereas a **binary operator** takes two operands."
      },
      {
        id: 9,
        question: "What does the abbreviation 'Opcode' stand for in computer instructions?",
        options: [
          "Operation code",
          "Output code",
          "Optical code",
          "Open protocol code"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "مصطلح **`Opcode`** هو اختصار لـ **Operation code**، أي رمز العملية داخل التعليمة.",
        explanation_en:
          "**`Opcode`** stands for **operation code**, identifying which operation the instruction performs."
      },
      {
        id: 10,
        question: "Which number system is used to store instructions inside a modern computer?",
        options: [
          "Decimal system",
          "Binary system",
          "Roman numeral system",
          "Octal text system"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "نستخدم **النظام الثنائي (Binary system)** لتخزين التعليمات داخل الحاسوب، مع إعطاء كل تعليمة رمزاً فريداً (**Unique code**).",
        explanation_en:
          "Computers use the **binary system** to store instructions, assigning a **unique binary code** to each instruction."
      },
      {
        id: 11,
        question: "Which register holds the address of the instruction to be fetched next?",
        options: [
          "Instruction Register (IR)",
          "Accumulator (AC)",
          "Program Counter (PC)",
          "Memory Buffer Register (MBR)"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "**عداد البرنامج (Program Counter - PC)** يحتفظ بـ **عنوان التعليمة التالية** التي سيتم جلبها من الذاكرة، ثم يتم زيادته بعد كل جلب.",
        explanation_en:
          "The **Program Counter (PC)** holds the **address of the instruction to be fetched next** and is incremented after each fetch."
      },
      {
        id: 12,
        question: "Where is a fetched instruction loaded during the Fetch Cycle?",
        options: [
          "Memory Address Register (MAR)",
          "I/O Address Register (I/OAR)",
          "System Bus",
          "Instruction Register (IR)"
        ],
        correctAnswer: 3,
        difficulty: "Easy",
        explanation_ar:
          "بعد جلب التعليمة من الذاكرة أثناء دورة الجلب (**Fetch Cycle**)، يتم تحميلها داخل **سجل التعليمة (Instruction Register - IR)** ليتم تفسيرها وتنفيذها.",
        explanation_en:
          "During the **Fetch Cycle**, the fetched instruction is loaded into the **Instruction Register (IR)** so the processor can interpret and execute it."
      },
      {
        id: 13,
        question: "What does the Accumulator (AC) register provide in the hypothetical machine (Figure 3.4)?",
        options: [
          "Temporary storage",
          "Permanent long-term storage",
          "Selection of an I/O device address",
          "Control signal decoding"
        ],
        correctAnswer: 0,
        difficulty: "Easy",
        explanation_ar:
          "في الآلة الافتراضية (**Figure 3.4**)، يُستخدم **المجمّع (Accumulator - AC)** كمساحة **تخزين مؤقت (Temporary storage)** للبيانات والنتائج أثناء العمليات.",
        explanation_en:
          "In Figure 3.4, the **Accumulator (AC)** serves as **temporary storage** inside the CPU."
      },
      {
        id: 14,
        question: "How many bits does each single line (pathway) of a bus transfer at one time?",
        options: [
          "Four bits",
          "One bit",
          "Eight bits",
          "Thirty-two bits"
        ],
        correctAnswer: 1,
        difficulty: "Easy",
        explanation_ar:
          "يتكوّن **الناقل (Bus)** من مجموعة من الخطوط أو المسارات، وكل خط واحد ينقل **بتّاً واحداً فقط (One bit)** ويمكن للبتّات التحرك بالتوازي.",
        explanation_en:
          "A **bus** consists of a set of lines/pathways, where **each line transfers one bit**, and bits can move in **parallel**."
      },
      {
        id: 15,
        question: "Which of the following correctly lists the three main types of buses?",
        options: [
          "Input bus, Output bus, and Storage bus",
          "Primary bus, Secondary bus, and Cache bus",
          "Data bus, Address bus, and Control bus",
          "Binary bus, Decimal bus, and Hex bus"
        ],
        correctAnswer: 2,
        difficulty: "Easy",
        explanation_ar:
          "الأنواع الثلاثة الرئيسية للنواقل (**Buses**) هي: **ناقل البيانات (Data bus)**، **ناقل العناوين (Address bus)**، و**ناقل التحكم (Control bus)**.",
        explanation_en:
          "The three main types of buses are the **Data bus**, **Address bus**, and **Control bus**."
      },

      /* ==================== MEDIUM (7 Questions: 16–22) ==================== */
      {
        id: 16,
        question: "How does 'Input-output (I/O)' differ from 'Data communications' under the Data Movement function?",
        options: [
          "I/O moves data over long distances to remote devices, while data communications connects only internal CPU registers.",
          "I/O refers to long-term storage, while data communications refers to short-term storage.",
          "Both terms describe sending instructions exclusively to the ALU.",
          "I/O transfers data to or from a directly connected peripheral device, whereas data communications moves data over longer distances to or from a remote device."
        ],
        correctAnswer: 3,
        difficulty: "Medium",
        explanation_ar:
          "ضمن وظيفة **نقل البيانات (Data movement)**: يحدث **I/O** عند تبادل البيانات مع **جهاز طرفي متصل مباشرةً بالحاسوب (Directly connected peripheral)**، بينما يحدث **Data communications** عند نقل البيانات عبر **مسافات أطول إلى أو من جهاز بعيد (Remote device)**.",
        explanation_en:
          "Under **Data movement**: **I/O** occurs when data are received from or delivered to a **directly connected peripheral**, whereas **Data communications** moves data over **longer distances** to or from a **remote device**."
      },
      {
        id: 17,
        question: "According to Figure 1.1 (Top-Down View), which components are found inside the CPU, and which are found inside the Control Unit?",
        options: [
          "CPU contains Registers, ALU, Control Unit, and Internal Bus; Control Unit contains Sequencing Logic, Control Unit Registers and Decoders, and Control Memory.",
          "CPU contains I/O and Main Memory; Control Unit contains ALU and System Bus.",
          "CPU contains only Control Memory; Control Unit contains Main Memory and I/O Module.",
          "CPU contains System Bus and Registers; Control Unit contains only the Data Bus."
        ],
        correctAnswer: 0,
        difficulty: "Medium",
        explanation_ar:
          "وفقاً لـ **Figure 1.1**: يحتوي **CPU** على **Registers** و **ALU** و **Control Unit** مرتبطة عبر **Internal Bus**، بينما يحتوي **Control Unit** نفسه على **Sequencing Logic** و **Control Unit Registers and Decoders** و **Control Memory**.",
        explanation_en:
          "Per **Figure 1.1**: the **CPU** comprises **Registers**, **ALU**, **Control Unit**, and **Internal Bus**; inside the **Control Unit** are **Sequencing Logic**, **Control Unit Registers and Decoders**, and **Control Memory**."
      },
      {
        id: 18,
        question: "Which statement accurately summarizes the three main principles of Von Neumann Architecture presented in the lecture?",
        options: [
          "Only data are stored in memory; instructions are wired externally; memory has no addresses.",
          "Data and instructions are stored; memory consists of addresses; instructions are executed in order (until modified).",
          "It uses decimal arithmetic; it cannot store programs; it executes instructions randomly.",
          "Each I/O device replaces main memory and runs without a Control Unit."
        ],
        correctAnswer: 1,
        difficulty: "Medium",
        explanation_ar:
          "تقوم **معمارية فون نيومان (Von Neumann Architecture)** على ثلاثة مبادئ: (1) تخزين **البيانات والتعليمات (Data & instructions are stored)** معاً، (2) تكوّن الذاكرة من **عناوين (Memory consists of addresses)**، و(3) تنفيذ التعليمات **بالترتيب** حتى يتم تعديله.",
        explanation_en:
          "**Von Neumann Architecture** states that: **data and instructions are stored**, **memory consists of addresses**, and **instructions are executed in order (until modified)**."
      },
      {
        id: 19,
        question: "What is the exact difference between the Memory Address Register (MAR) and the Memory Buffer Register (MBR)?",
        options: [
          "MAR holds the data read from memory, while MBR specifies the I/O device number.",
          "MAR executes arithmetic operations, while MBR increments the Program Counter.",
          "MAR specifies the address in memory for the next read or write, while MBR contains the data to be written into memory or receives the data read from memory.",
          "Both MAR and MBR store only the address of the next instruction."
        ],
        correctAnswer: 2,
        difficulty: "Medium",
        explanation_ar:
          "سجل **`MAR`** يحدّد **العنوان في الذاكرة (Address)** لعملية القراءة أو الكتابة التالية، بينما سجل **`MBR`** يحتوي على **البيانات نفسها (Data)** التي ستُكتب في الذاكرة أو التي تمت قراءتها منها.",
        explanation_en:
          "**`MAR`** specifies the **address in memory** for the next read or write, whereas **`MBR`** contains the **data to be written** into memory or receives the **data read** from memory."
      },
      {
        id: 20,
        question: "How do the I/O Address Register (I/OAR) and the I/O Buffer Register (I/OBR) work together?",
        options: [
          "I/OAR translates binary into decimal, while I/OBR replaces the ALU.",
          "I/OAR stores the final program output permanently, while I/OBR holds the memory address of the next instruction.",
          "I/OAR connects memory directly to the Control Memory, while I/OBR controls the system bus clock.",
          "I/OAR specifies a particular I/O device, while I/OBR is used for exchanging data between an I/O module and the CPU."
        ],
        correctAnswer: 3,
        difficulty: "Medium",
        explanation_ar:
          "سجل **`I/OAR`** يحدّد **جهاز الإدخال/الإخراج المطلوب (Particular I/O device)**، بينما سجل **`I/OBR`** يُستخدم لـ **تبادل البيانات (Exchange of data)** بين وحدة الـ **I/O** والمعالج (**CPU**).",
        explanation_en:
          "**`I/OAR`** specifies a **particular I/O device**, while **`I/OBR`** is used for the **exchange of data between an I/O module and the CPU**."
      },
      {
        id: 21,
        question: "How do the instructions 'Load R2, LOC' and 'Store R4, LOC' differ in data transfer direction?",
        options: [
          "Load R2, LOC reads data from memory location LOC into register R2, while Store R4, LOC copies the operand from register R4 into memory location LOC.",
          "Load R2, LOC writes R2 to memory LOC, while Store R4, LOC reads from memory LOC into R4.",
          "Both instructions only add two registers without accessing memory.",
          "Both instructions copy data between two I/O ports."
        ],
        correctAnswer: 0,
        difficulty: "Medium",
        explanation_ar:
          "التعليمة **`Load R2, LOC`** تقرأ محتوى موقع الذاكرة `LOC` وتحمّله **إلى السجل `R2`**، بينما التعليمة **`Store R4, LOC`** تنسخ القيمة من السجل `R4` **إلى موقع الذاكرة `LOC`**.",
        explanation_en:
          "**`Load R2, LOC`** reads the contents of memory location `LOC` **into register `R2`**, whereas **`Store R4, LOC`** copies the operand in register `R4` **to memory location `LOC`**."
      },
      {
        id: 22,
        question: "Why is a Control Bus necessary in a shared bus interconnection scheme?",
        options: [
          "To convert light pulses into electrical signals",
          "Because the data and address lines are shared by all components, there must be a means of controlling their access and use",
          "To store backup copies of the operating system kernel",
          "To double the width of the Data Bus automatically"
        ],
        correctAnswer: 1,
        difficulty: "Medium",
        explanation_ar:
          "لأن **خطوط البيانات (Data lines)** و**خطوط العناوين (Address lines)** **مشتركة بين جميع المكونات (Shared by all components)**، فإن **ناقل التحكم (Control Bus)** ضروري للتحكم في الوصول إليها وتنظيم استخدامها.",
        explanation_en:
          "Because the **data and address lines are shared by all components**, the **Control Bus** is required to **control access to and use of** those lines."
      },

      /* ==================== HARD (8 Questions: 23–30) ==================== */
      {
        id: 23,
        question: "In the Fetch instruction diagram (PC -> MAR -> Memory -> MDR -> IR), which sequence accurately traces how an instruction moves from address selection to execution readiness?",
        options: [
          "IR sends its address to PC, then Memory copies the result into MAR and finally into MDR.",
          "MDR sends the instruction address to MAR, which loads PC and stores the result in Memory.",
          "PC provides the address to MAR, MAR accesses Memory, the retrieved instruction passes into MDR, and then it is transferred to IR.",
          "Memory automatically increments IR before sending the address to PC and MAR."
        ],
        correctAnswer: 2,
        difficulty: "Hard",
        explanation_ar:
          "وفقاً لمخطط **Fetch instruction** (صفحة 15): يمرّر **`PC`** العنوان إلى **`MAR`**، فيصل **`MAR`** إلى **`Memory`**، ثم تُسترجَع التعليمة إلى **`MDR`**، ومنه تُنقل إلى **`IR`** لتفسيرها وتنفيذها.",
        explanation_en:
          "In the **Fetch instruction** flow: **`PC`** supplies the instruction address to **`MAR`**, **`MAR`** addresses **`Memory`**, the fetched instruction enters **`MDR`**, and is then loaded into **`IR`**."
      },
      {
        id: 24,
        question: "In the hypothetical machine (Figure 3.4), an instruction word is 16 bits (0–15) where bits 0–3 hold the Opcode and bits 4–15 hold the Address. How many bits are used for the Opcode, and how many bits remain for the Address (allowing 2^n opcodes)?",
        options: [
          "3 bits for Opcode (8 opcodes) and 13 bits for Address",
          "8 bits for Opcode (256 opcodes) and 8 bits for Address",
          "1 bit for Sign and 15 bits for Magnitude",
          "4 bits for Opcode (up to 16 opcodes) and 12 bits for Address"
        ],
        correctAnswer: 3,
        difficulty: "Hard",
        explanation_ar:
          "في **Figure 3.4(a)**: البتّات **`0` إلى `3`** تعني **4 bits للـ Opcode** (ما يتيح حتى `2^4 = 16` تعليمة فريدة وفق قاعدة `2^k`)، والبتّات **`4` إلى `15`** تعني **12 bits للـ Address**. *(أما 1 bit للـ Sign و15 bits للـ Magnitude فهي لصيغة العدد الصحيح Integer format.)*",
        explanation_en:
          "In **Figure 3.4(a)**: bits **`0–3`** provide **4 bits for the Opcode** (supporting up to `2^4 = 16` unique opcodes), and bits **`4–15`** provide **12 bits for the Address**. (1 sign bit + 15 magnitude bits is the **integer format** in 3.4b.)"
      },
      {
        id: 25,
        question: "Based on the lecture rule (If I have 8 instructions, I need 3 bits because 2^3 = 8), what is the minimum number of Opcode bits required if a processor has 16 unique instructions?",
        options: [
          "4 bits",
          "3 bits",
          "5 bits",
          "8 bits"
        ],
        correctAnswer: 0,
        difficulty: "Hard",
        explanation_ar:
          "حسب القاعدة **`2^n`** لتوفير رمز ثنائي فريد لكل تعليمة: بما أن `2^3 = 8` غير كافٍ لـ 16 تعليمة، و**`2^4 = 16`**، فإننا نحتاج إلى **4 bits** كحد أدنى.",
        explanation_en:
          "Using the binary encoding rule (`2^n` unique codes): `2^3 = 8` is insufficient for 16 instructions, while **`2^4 = 16`**, so a minimum of **4 bits** is required."
      },
      {
        id: 26,
        question: "In Figure 3.5 (Program Execution), memory holds 300: 1940, 301: 5941, 302: 2941, with 940: 0003 and 941: 0002, and opcodes 1=Load, 2=Store, 5=Add. After Step 4 completes, what are the values of PC, AC, and IR?",
        options: [
          "PC = 301, AC = 0003, IR = 1940",
          "PC = 302, AC = 0005, IR = 5941",
          "PC = 303, AC = 0005, IR = 2941",
          "PC = 302, AC = 0002, IR = 2941"
        ],
        correctAnswer: 1,
        difficulty: "Hard",
        explanation_ar:
          "بتتبّع **Figure 3.5**: في الخطوتين 1–2 تُجلب `1940` وتُحمّل القيمة `0003` من `940` إلى `AC` ويصبح `PC=301`. في الخطوة 3 تُجلب `5941` إلى `IR`. في **الخطوة 4** تُنفَّذ `5941` (جمع محتوى `941` وهو `0002` إلى `AC` وهو `0003`) فيصبح **`AC = 0005`** و**`PC = 302`** و**`IR = 5941`**.",
        explanation_en:
          "Tracing **Figure 3.5**: Steps 1–2 fetch `1940` and load `0003` from `940` into `AC` (`PC=301`). Step 3 fetches `5941` into `IR`. In **Step 4**, `5941` executes (`3 + 2 = 5`), leaving **`PC = 302`**, **`AC = 0005`**, and **`IR = 5941`**."
      },
      {
        id: 27,
        question: "Continuing Figure 3.5, what happens in Step 6 when instruction 2941 (from address 302) finishes executing?",
        options: [
          "Memory address 940 is overwritten with 0005, and PC becomes 302.",
          "Memory address 941 stays 0002, and AC is cleared to 0000.",
          "The value 0005 in AC is stored into memory address 941 (overwriting 0002), and PC becomes 303.",
          "The value 0003 in 940 is added again to AC, producing 0008."
        ],
        correctAnswer: 2,
        difficulty: "Hard",
        explanation_ar:
          "التعليمة **`2941`** تعني (`0010` = **Store AC to Memory** عند العنوان `941`). لذا في **الخطوة 6** تُنسخ القيمة **`0005`** من `AC` إلى **موقع الذاكرة `941`** (فتستبدل `0002` بـ `0005`)، ويكون **`PC = 303`** و**`IR = 2941`**.",
        explanation_en:
          "The opcode `2` (`0010`) means **Store AC to Memory**. In **Step 6**, instruction `2941` copies **`0005`** from `AC` into memory location **`941`** (replacing `0002`), while **`PC`** is **`303`** and **`IR`** is **`2941`**."
      },
      {
        id: 28,
        question: "After executing the instruction 'Add R4, R2, R3', what happens to the original contents of registers R2, R3, and R4?",
        options: [
          "All three registers (R2, R3, and R4) are overwritten with the sum.",
          "R2 and R3 are cleared to zero, while R4 keeps its original value.",
          "R2 is overwritten, while R3 and R4 are preserved.",
          "The original contents of R2 and R3 are preserved, while the original content of R4 is overwritten with the sum."
        ],
        correctAnswer: 3,
        difficulty: "Hard",
        explanation_ar:
          "التعليمة **`Add R4, R2, R3`** تجمع محتوى `R2` و `R3` وتضع الناتج في `R4`؛ ولذلك **يتم الاحتفاظ بالمحتوى الأصلي لـ `R2` و `R3` (Preserved)** بينما **يُستبدَل المحتوى الأصلي لـ `R4` (Overwritten)** بناتج الجمع.",
        explanation_en:
          "`Add R4, R2, R3` sums `R2` and `R3` and places the result into `R4`: the **original contents of `R2` and `R3` are preserved**, whereas the **original content of `R4` is overwritten**."
      },
      {
        id: 29,
        question: "Using the Data Bus calculation rule from the lecture (If data = 64 bit & bus width = 32 bit, you need 2 cycles), how many cycles are needed to transfer 128 bits of data over a 32-bit-wide Data Bus?",
        options: [
          "4 cycles",
          "2 cycles",
          "3 cycles",
          "8 cycles"
        ],
        correctAnswer: 0,
        difficulty: "Hard",
        explanation_ar:
          "يُحسب عدد الدورات بقسمة حجم البيانات على عرض ناقل البيانات: **`128 ÷ 32 = 4 cycles`** (بنفس قاعدة المثال الموجود في الشريحة: `64 ÷ 32 = 2 cycles`).",
        explanation_en:
          "Number of cycles = data size ÷ data bus width: **`128 / 32 = 4 cycles`** (following the lecture rule: `64 / 32 = 2 cycles`)."
      },
      {
        id: 30,
        question: "In the Address Bus format shown on slide 35 (Module | Address, example X1010011 where X=0 selects Memory and X=1 selects I/O), what does the address 11010011 select, and what do the remaining 7 bits (1010011) represent?",
        options: [
          "Memory module, with 1010011 representing the control signal",
          "I/O module, with 1010011 representing the address within that module",
          "CPU Control Unit, with 1010011 representing the opcode",
          "Data Bus width, with 1010011 representing the integer magnitude"
        ],
        correctAnswer: 1,
        difficulty: "Hard",
        explanation_ar:
          "في **Address Bus** (شريحة 35)، البت الأعلى (**Higher order bit `X`**) يحدّد **الوحدة (Module)** المراد الاتصال بها (`0` = **Memory** و **`1` = I/O**)، بينما يمثّل الجزء المتبقي **`1010011`** **العنوان (Address)** داخل تلك الوحدة.",
        explanation_en:
          "In the **Address Bus** format (`Module | Address`), the higher-order bit **`X = 1`** selects an **I/O module** (whereas `X = 0` selects **Memory**), and the remaining bits **`1010011`** represent the **address**."
      }
    ]
  });
})();

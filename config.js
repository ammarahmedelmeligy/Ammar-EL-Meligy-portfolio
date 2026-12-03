// All editable content lives here. Every text field is {en, ar}.
window.CONFIG = {
  site: { url: "https://YOUR-DOMAIN/", defaultLang: "en" },
  name: { en: "Ammar EL-Meligy", ar: "عمار المليجي" },
  label: { en: "High-School Student · Technology & Cybersecurity Enthusiast", ar: "طالب ثانوي · شغوف بالتقنية والأمن السيبراني" },
  role: { en: ["High-School Student &", "Tech & Cybersecurity Enthusiast"], ar: ["طالب ثانوي و", "شغوف بالتقنية والأمن السيبراني"] },
  available: { en: "Open to internships & student programs", ar: "متاح للتدريب والبرامج الطلابية" },
  headline: { en: "Building Digital Experiences Through Technology, AI & Innovation.", ar: "أبني تجارب رقمية من خلال التقنية والذكاء الاصطناعي والابتكار." },
  intro: {
    en: "I'm Ammar EL-Meligy, a technology-focused developer interested in building digital products, exploring artificial intelligence, solving technical challenges, and transforming ideas into practical software solutions.",
    ar: "أنا عمار المليجي، مطوّر مهتم بالتقنية، أهتم ببناء المنتجات الرقمية واستكشاف الذكاء الاصطناعي وحل المشكلات التقنية وتحويل الأفكار إلى حلول برمجية عملية."
  },
  about: {
    en: "I'm a driven, intellectually curious student with a strong passion for cybersecurity, programming, computer networking, database systems and business. I'm committed to continuous self-development and have pursued structured technical education through Cisco Networking Academy, while exploring emerging technology trends, including the responsible use of artificial intelligence. I approach every learning opportunity with analytical rigour and practical intent, and I'm eager to apply my growing knowledge to real-world projects, student programs and early-career opportunities in the technology sector. Beyond coursework I build my own projects (AQARI HUB, MANARAH and WAASEL) using modern AI-assisted development tools. Languages: Arabic (native), English (B2), Spanish (A1). Interests: cybersecurity, programming, networking, databases, business & entrepreneurship, AI, digital technology and innovation. Open to internships, student programs, remote freelance projects and youth technology competitions.",
    ar: "أنا طالب مجتهد وفضولي لدي شغف كبير بالأمن السيبراني والبرمجة وشبكات الحاسب وقواعد البيانات والأعمال. ألتزم بالتطوير الذاتي المستمر، وقد درست مناهج تقنية منظمة عبر أكاديمية سيسكو للشبكات، وأتابع اتجاهات التقنية الحديثة ومنها الاستخدام المسؤول للذكاء الاصطناعي. أتعامل مع كل فرصة تعلم بدقة تحليلية وهدف عملي، وأتطلع لتطبيق معرفتي في مشاريع حقيقية وبرامج طلابية وفرص مبكرة في قطاع التقنية. إلى جانب الدراسة أبني مشاريعي الخاصة (عقاري هب ومنارة وواصل) باستخدام أدوات التطوير بمساعدة الذكاء الاصطناعي. اللغات: العربية (لغة أم)، الإنجليزية (B2)، الإسبانية (A1). الاهتمامات: الأمن السيبراني، البرمجة، الشبكات، قواعد البيانات، الأعمال وريادتها، الذكاء الاصطناعي، التقنية الرقمية والابتكار. متاح للتدريب والبرامج الطلابية والعمل الحر عن بُعد ومسابقات التقنية للشباب."
  },
  quote: { en: "Technology is not just about writing code. It is about turning ideas into meaningful solutions.", ar: "التقنية ليست مجرد كتابة كود، بل تحويل الأفكار إلى حلول ذات معنى." },
  contact: {
    whatsapp: "https://wa.me/201020301895", whatsappLabel: "01020301895",
    phone: "tel:+201038220915", phoneLabel: "01038220915",
    email: "mailto:ammarahmedelmeligy@gmail.com", emailLabel: "ammarahmedelmeligy@gmail.com",
    location: { en: "Egypt, Giza", ar: "مصر، الجيزة" }, cv: "" // CV file path, e.g. assets/documents/cv.pdf
  },
  social: [
    { id: "instagram", label: "Instagram", url: "https://instagram.com/ammarelmeligyofficiall", handle: "@ammarelmeligyofficiall" },
    { id: "github", label: "GitHub", url: "https://github.com/ammarahmedelmeligy", handle: "ammarahmedelmeligy" },
    { id: "linkedin", label: "LinkedIn", url: "", handle: "" }
  ],
  // levels only where you provided them; omit "level" otherwise
  skills: [
    { id: "web", title: { en: "Web Development", ar: "تطوير الويب" }, items: [
      { n: "HTML", level: { en: "Advanced", ar: "متقدم" } }, { n: "CSS", level: { en: "Advanced", ar: "متقدم" } },
      { n: "JavaScript", level: { en: "Advanced", ar: "متقدم" } }, { n: "React", level: { en: "Intermediate", ar: "متوسط" } },
      { n: "TypeScript", level: { en: "Intermediate", ar: "متوسط" } } ] },
    { id: "prog", title: { en: "Programming", ar: "البرمجة" }, items: [
      { n: "Python", level: { en: "Beginner", ar: "مبتدئ" } }, { n: "SQL", level: { en: "Intermediate", ar: "متوسط" } } ] },
    { id: "ai", title: { en: "Artificial Intelligence", ar: "الذكاء الاصطناعي" }, items: [
      { n: "AI Tools", level: { en: "Advanced", ar: "متقدم" } }, { n: "AI Response Evaluation", level: { en: "Advanced", ar: "متقدم" } },
      { n: "AI-Assisted Development" }, { n: "Prompt Engineering" }, { n: "AI Workflows" }, { n: "AI Productivity Tools" } ] },
    { id: "tech", title: { en: "Technical Skills", ar: "المهارات التقنية" }, items: [
      { n: "Networking", level: { en: "Advanced", ar: "متقدم" } }, { n: "Git", level: { en: "Beginner", ar: "مبتدئ" } },
      { n: "GitHub", level: { en: "Beginner", ar: "مبتدئ" } }, { n: "Debugging" }, { n: "Technical Troubleshooting" },
      { n: "Software Testing" }, { n: "Project Development" } ] },
    { id: "cyber", title: { en: "Cybersecurity & Networking", ar: "الأمن السيبراني والشبكات" }, items: [
      { n: "Cybersecurity Fundamentals" }, { n: "Social Engineering Awareness" }, { n: "Computer Networking Fundamentals" }, { n: "Database Fundamentals" } ] },
    { id: "mgmt", title: { en: "Business & Professional", ar: "الأعمال والمهارات المهنية" }, note: { en: "Listed in the CV.", ar: "مذكورة في السيرة الذاتية." }, items: [
      { n: "Business Management Fundamentals" }, { n: "Analytical & Research Thinking" }, { n: "Independent Self-Learning" }, { n: "Entrepreneurial Mindset" } ] }
  ],
  projects: [
    { id: "aqari", sub: { en: "Real Estate Platform", ar: "منصة عقارية" }, name: { en: "AQARI HUB", ar: "عقاري هب" }, d: { en: {
        overview: "", objective: "", role: "", tech: "", architecture: "", features: "", progress: "", tests: "", challenges: "" },
      ar: { overview: "", objective: "", role: "", tech: "", architecture: "", features: "", progress: "", tests: "", challenges: "" } },
      github: "", demo: "" },
    { id: "manarah", status: { en: "In Development", ar: "قيد التطوير" }, sub: { en: "Educational Platform", ar: "منصة تعليمية" }, name: { en: "MANARAH", ar: "منارة" }, d: { en: {
        overview: "Educational platform for managing students, teachers, academies and courses.",
        objective: "Provide one platform for educational content, live lessons and academy administration.",
        role: "", tech: "", architecture: "",
        features: "Direction (verify against code before publishing): student, teacher, academy and course management; live lessons; roles & permissions; admin dashboards; subscriptions; course access control.",
        progress: "", tests: "", challenges: "" },
      ar: { overview: "منصة تعليمية لإدارة الطلاب والمعلمين والأكاديميات والدورات.", objective: "منصة واحدة للمحتوى التعليمي والدروس المباشرة وإدارة الأكاديميات.", role: "", tech: "", architecture: "",
        features: "الاتجاه (تحقق من الكود قبل النشر): إدارة الطلاب والمعلمين والأكاديميات والدورات، دروس مباشرة، أدوار وصلاحيات، لوحات إدارة، اشتراكات، التحكم في الوصول للدورات.",
        progress: "", tests: "", challenges: "" } }, github: "", demo: "" },
    { id: "waasel", status: { en: "In Development", ar: "قيد التطوير" }, sub: { en: "Messaging & Community App", ar: "تطبيق مراسلة ومجتمعات" }, name: { en: "WAASEL", ar: "واصل" }, d: { en: {
        overview: "Messaging and community application.", objective: "Private and group communication with community tools.",
        role: "", tech: "", architecture: "",
        features: "Direction (verify against code): private messaging, groups, communities, username discovery, channels, admin controls, group permissions, user availability.",
        progress: "", tests: "", challenges: "" },
      ar: { overview: "تطبيق مراسلة ومجتمعات.", objective: "تواصل خاص وجماعي مع أدوات للمجتمعات.", role: "", tech: "", architecture: "",
        features: "الاتجاه (تحقق من الكود): مراسلة خاصة، مجموعات، مجتمعات، البحث باسم المستخدم، قنوات، تحكم إداري، صلاحيات المجموعات، حالة التواجد.",
        progress: "", tests: "", challenges: "" } }, github: "", demo: "" },
    { id: "other", name: { en: "Other Projects", ar: "مشاريع أخرى" }, d: { en: { overview: "More projects will be added here." }, ar: { overview: "ستُضاف مشاريع أخرى هنا." } }, github: "", demo: "" }
  ],
  education: [
    { title: { en: "Udacity — Member", ar: "Udacity — عضو" }, date: "", text: { en: "Member of Udacity, the online learning platform.", ar: "عضو في منصة Udacity للتعلم عبر الإنترنت." } },
    { title: { en: "Claude Academy — AI Fluency: Framework and Foundations", ar: "أكاديمية Claude — طلاقة الذكاء الاصطناعي" }, date: "October 2026", text: { en: "Certificate by Claude Academy (Anthropic).", ar: "شهادة من أكاديمية Claude (Anthropic)." }, url: "https://academy.claude.com/verify/d2603ba1445d64d0fb1776758683d425" },
    { title: { en: "Claude Academy — Claude 101", ar: "أكاديمية Claude — Claude 101" }, date: "October 2026", text: { en: "Certificate by Claude Academy (Anthropic).", ar: "شهادة من أكاديمية Claude (Anthropic)." }, url: "https://academy.claude.com/verify/9966a12ad7114e796d1c932e6a37bf83" },
    { title: { en: "Cisco Networking Academy (NetAcad)", ar: "أكاديمية سيسكو للشبكات" }, date: "2025 – 2026", text: { en: "Social Engineering, Level 4 (Jan 2025) · Programming Essentials, Level 9 (Sep 2025) · Python Essentials 4 (Mar 2025) · Business Management, Level 5 (Apr 2026) · Cybersecurity Fundamentals, Level 4 (Oct 2025) · Database Fundamentals, Level 6 (Dec 2025).", ar: "الهندسة الاجتماعية المستوى 4 (يناير 2025) · أساسيات البرمجة المستوى 9 (سبتمبر 2025) · Python Essentials 4 (مارس 2025) · إدارة الأعمال المستوى 5 (أبريل 2026) · أساسيات الأمن السيبراني المستوى 4 (أكتوبر 2025) · أساسيات قواعد البيانات المستوى 6 (ديسمبر 2025)." } }
  ],
  experience: [
    { title: { en: "Cisco NetAcad Course Portfolio", ar: "ملف دورات سيسكو" }, date: "2025 – 2026", text: { en: "Completed structured, activity-based curricula across five technology and business disciplines, applying theory to exercises in cybersecurity, programming logic, database design, networking topology and business management.", ar: "أتممت مناهج منظمة قائمة على الأنشطة في خمس مجالات تقنية وإدارية، مع تطبيق النظرية في الأمن السيبراني ومنطق البرمجة وتصميم قواعد البيانات وطوبولوجيا الشبكات وإدارة الأعمال." } },
    { title: { en: "AI learning", ar: "تعلّم الذكاء الاصطناعي" }, date: "October 2026", text: { en: "Completed AI Fluency and Claude 101 at Claude Academy, with responsible use of AI tools for research and learning.", ar: "أتممت AI Fluency وClaude 101 في أكاديمية Claude مع الاستخدام المسؤول لأدوات الذكاء الاصطناعي في البحث والتعلم." } },
    { title: { en: "Personal projects", ar: "المشاريع الشخصية" }, date: "", text: { en: "AQARI HUB, MANARAH and WAASEL.", ar: "عقاري هب ومنارة وواصل." } }
  ],
  // Only real numbers. value:null shows "—". Always fill "source".
  stats: [
    { label: { en: "Years Experience", ar: "سنوات الخبرة" }, value: "3+", source: { en: "Provided by the site owner.", ar: "مقدَّم من صاحب الموقع." } },
    { label: { en: "Projects Completed", ar: "مشروع مكتمل" }, value: "40+", source: { en: "Provided by the site owner. Main projects: AQARI HUB, MANARAH, WAASEL.", ar: "مقدَّم من صاحب الموقع. المشاريع الرئيسية: عقاري هب، منارة، واصل." } },
    { label: { en: "Happy Clients", ar: "عميل سعيد" }, value: "20+", source: { en: "Provided by the site owner.", ar: "مقدَّم من صاحب الموقع." } },
    { label: { en: "Certificates & courses", ar: "الشهادات والدورات" }, value: 8, source: { en: "2 Claude Academy certificates + 6 Cisco NetAcad courses, as listed in the CV.", ar: "شهادتان من أكاديمية Claude و6 دورات سيسكو كما في السيرة الذاتية." } },
    { label: { en: "Automated tests", ar: "الاختبارات الآلية" }, value: null, source: { en: "Not yet measured. Run the test suites and enter real totals.", ar: "لم تُقَس بعد. شغّل الاختبارات وأدخل الأرقام الحقيقية." } }
  ],
  process: [
    { en: ["Discover", "Understanding requirements and objectives."], ar: ["الاكتشاف", "فهم المتطلبات والأهداف."] },
    { en: ["Plan", "Planning the project architecture."], ar: ["التخطيط", "تخطيط هيكل المشروع."] },
    { en: ["Design", "Creating interfaces and experiences."], ar: ["التصميم", "إنشاء الواجهات والتجارب."] },
    { en: ["Develop", "Implementing software and features."], ar: ["التطوير", "تنفيذ البرمجيات والمزايا."] },
    { en: ["Test", "Testing and debugging."], ar: ["الاختبار", "الاختبار وإصلاح الأخطاء."] },
    { en: ["Improve", "Optimizing performance and maintainability."], ar: ["التحسين", "تحسين الأداء وسهولة الصيانة."] },
    { en: ["Deliver", "Preparing the final product."], ar: ["التسليم", "تجهيز المنتج النهائي."] }
  ],
  ui: {
    en: { about: "About", skills: "Skills", projects: "Projects", edu: "Education", exp: "Journey", stats: "Statistics", process: "Process", contact: "Contact", social: "Social",
      hello: "Hello, I'm", sel: "Selected Projects", eduT: "Education & Certificates", expT: "Experience & Journey", statsT: "Achievements & Statistics", procT: "Development Workflow",
      work: "Let's work together", up: "Back to top", scroll: "Scroll", close: "Close", source: "Source", overview: "Overview", objective: "Main objective", role: "My role", tech: "Technologies",
      architecture: "Architecture", features: "Features", progress: "Development progress", tests: "Testing results", challenges: "Technical challenges", github: "GitHub", demo: "Live demo",
      dl: "Download CV", cm: "Contact Me", more: "Other Projects", call: "Call", wa: "WhatsApp", closing: "Thank you for visiting.", level: "Level", soon: "Not provided yet", portrait: "Portrait of Ammar EL-Meligy" },
    ar: { about: "نبذة", skills: "المهارات", projects: "المشاريع", edu: "التعليم", exp: "المسيرة", stats: "الإحصائيات", process: "المنهجية", contact: "تواصل", social: "التواصل الاجتماعي",
      hello: "مرحباً، أنا", sel: "مشاريع مختارة", eduT: "التعليم والشهادات", expT: "الخبرة والمسيرة", statsT: "الإنجازات والإحصائيات", procT: "مراحل التطوير",
      work: "لنعمل معاً", up: "للأعلى", scroll: "مرر", close: "إغلاق", source: "المصدر", overview: "نظرة عامة", objective: "الهدف الرئيسي", role: "دوري", tech: "التقنيات",
      architecture: "البنية", features: "المزايا", progress: "تقدم التطوير", tests: "نتائج الاختبار", challenges: "التحديات التقنية", github: "جيت هب", demo: "عرض مباشر",
      dl: "تحميل السيرة", cm: "تواصل معي", more: "مشاريع أخرى", call: "اتصال", wa: "واتساب", closing: "شكراً لزيارتك.", level: "المستوى", soon: "لم يُضف بعد", portrait: "صورة عمار المليجي" }
  }
};

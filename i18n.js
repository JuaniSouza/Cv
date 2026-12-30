// =====================
// i18n — Portfolio Translations
// =====================

const TRANSLATIONS = {
  es: {
    // Navbar
    nav: [
      "inicio",
      "sobre_mi",
      "proyectos",
      "experiencia",
      "educacion",
      "skills",
      "contacto",
    ],

    // Hero
    hero_cmd_who: "whoami",
    hero_cmd_role: "cat role.txt",
    hero_cmd_about: "cat about.txt",
    hero_role: "Full Stack Developer | Web & Mobile",
    hero_subtitle:
      "> Desarrollador web y mobile con orientación al detalle y pasión por crear experiencias digitales excepcionales",
    hero_btn_cv: "download_cv.pdf",
    hero_btn_github: "github",
    hero_btn_linkedin: "linkedin",

    // About
    section_about: "Sobre Mí",
    about_comment1: "// Datos personales",
    about_age_key: "edad",
    about_loc_key: "ubicacion",
    about_studio_key: "studio",
    about_role_key: "rol",
    about_role_val: "Founder & Full Stack Developer",
    about_comment2: "// Resumen",
    about_p1:
      "Soy fundador de Jings Studio, donde diseño, desarrollo y publico en solitario todos mis juegos mobile y web, de punta a punta. Tengo orientación al detalle, capacidad de adaptación y gran interés por el aprendizaje continuo, con fuerte interés en inteligencia artificial, tecnologías emergentes y capacidad de aprendizaje rápido de nuevas herramientas.",
    about_p2:
      "A lo largo de mi trayectoria, he adquirido conocimientos en HTML, CSS, JavaScript, Tailwind y frameworks como React y React Native con Expo. Para servidor y backend utilizo Node.js, y cuento con experiencia en gestión de bases de datos relacionales (MySQL) y diseño de arquitectura de datos, además de testing y QA (diseño de casos de prueba, testing unitario e integración). Con todas estas tecnologías he llevado a cabo proyectos completos desde el diseño hasta su implementación: plataformas web de minijuegos, juegos mobile publicados en Play Store y App Store, y aplicaciones multiplataforma.",
    about_p3:
      "Me considero una persona organizada, proactiva, responsable y con buenas habilidades interpersonales. Busco formar parte de un equipo del sector tecnológico donde pueda aplicar mis conocimientos en desarrollo full stack y seguir creciendo profesional y personalmente. Me apasiona aprender, compartir conocimiento y asumir retos que me permitan seguir evolucionando como profesional de la tecnología.",
    about_passion_key: "passion",
    about_passion_val: "Aprender, compartir conocimiento y asumir retos",
    about_langs_key: "idiomas",
    about_langs_val: '["Español (nativo)", "Inglés (intermedio)"]',

    // Projects section
    section_projects: "Proyectos",

    // Project: Impostor!
    p1_desc:
      "Juego de deducción social multijugador para 3-10 jugadores. Sistema de privacidad en 3 capas, +15 categorías de palabras, configuración avanzada (cantidad de impostores, modo caos) y soporte para 6 idiomas. Disponible en Play Store y App Store.",

    // Project: Impostor Argento
    p2_desc:
      "Variante localizada para el mercado argentino con +600 palabras en 12 categorías culturales (Lunfardo, Comidas, Fútbol, Lugares, Músicos, etc.). Sistema de privacidad en 3 capas y estilo visual propio “Figurita”, inspirado en los álbumes de figuritas. Disponible en Play Store y App Store.",

    // Project: TypeRush
    p3_desc:
      "Juego móvil multiplataforma para mejorar velocidad y precisión de escritura. Modo Cuentos con 9 cuentos clásicos página por página, sistema de combos de 10 niveles, dificultad adaptativa, +100 frases categorizadas, multiidioma (ES/EN/PT), audio dinámico y monetización con AdMob.",

    // Project: LoL Challenge
    p4_desc:
      "Plataforma web con 9 mini-juegos de League of Legends con audiencia global. Auth con Firebase, rankings globales, sistema de progresión con divisiones, multilenguaje (ES/EN), analytics y optimización SEO.",

    // Project: Color Fusion
    p5_desc:
      "Puzzle móvil con mecánicas de fusión de colores tipo Tetris en grid 4x4. La versión 1.1 trae un rediseño completo estilo caramelo, liga semanal y ruleta de la suerte. Monetización freemium con RevenueCat, misiones diarias, power-ups estratégicos y multiidioma (ES/EN/PT).",

    // Project: Find Me!
    p6_desc:
      "Juego mobile de deducción numérica inspirado en Mastermind. Múltiples modos: IA 4/5 dígitos, Desafío diario y Contrarreloj. Rankings globales en tiempo real, autenticación con Google Sign-In nativo y sistema de temas visuales con assets propios.",

    // Project: PokeSlot
    p8_desc:
      "Fan game web no comercial: un roguelike donde una tragamonedas de 3x3 invoca Pokémon que pelean solos contra oleadas. Lógica del juego en TypeScript puro, separada del motor y cubierta con tests, azar con semilla para repetir partidas, login con Google, guardado en la nube y rankings globales.",

    // Project: Gestión de Puntos Geográficos
    p7_status: "● TERMINADO",
    p7_desc:
      "App web full stack para crear, editar, filtrar y eliminar puntos geográficos sobre un mapa interactivo. API JSON propia en Django, capa náutica de OpenSeaMap, persistencia con volumen de Docker y 45 tests automatizados.",

    // Experience
    section_exp: "Experiencia",
    exp_current_tag: "ACTUAL",

    exp1_title: "Full Stack Developer | Creator",
    exp1_date: "Enero 2025 - Actualidad",
    exp1_desc:
      "Desarrollo y publicación de múltiples aplicaciones mobile y web bajo el sello Jings Studio. Proyectos: Impostor!, Impostor Argento, TypeRush, LoL Challenge, Color Fusion y Find Me!. Stack principal: React Native, TypeScript, Expo, Firebase, AdMob, RevenueCat, EAS Build. Apps publicadas en Google Play Store y Apple App Store.",

    exp2_title: "Desarrollador Mobile — Find Me! (F1ND M3!)",
    exp2_date: "Abril 2026 - Presente",
    exp2_desc:
      "Desarrollo de juego mobile de deducción numérica inspirado en Mastermind. Implementación con React Native y Expo (New Architecture), autenticación con Firebase y Google Sign-In nativo para iOS y Android, rankings globales en tiempo real con Firebase Firestore, sistema de temas visuales con assets PNG propios. Build y distribución con EAS.",

    exp3_title: "Especialista en Servicios de Soporte",
    exp3_company: "Tiendanuovo y MatikStore",
    exp3_date: "Enero 2025 - Marzo 2025",
    exp3_desc:
      "Atención al cliente personalizada, gestión de pedidos y seguimiento de envíos. Creación de rótulos, control de stock e inspección de calidad. Coordinación con el equipo para garantizar entregas precisas y satisfacción del cliente.",

    exp4_title: "Operario de Depósito",
    exp4_company: "Fast Pack",
    exp4_date: "Noviembre 2024 - Enero 2025",
    exp4_desc:
      "Preparación y empaquetado de productos para despacho. Control de inventario y verificación de calidad. Experiencia en entornos con alto volumen de trabajo y enfoque en la eficiencia operativa.",

    // Education
    section_edu: "Educación & Certificaciones",

    edu1_title: "Técnicatura Superior en Programación",
    edu1_inst: "Universidad Tecnológica Nacional (UTN)",
    edu1_date: "2026 - En curso",
    edu1_desc:
      "Formación universitaria en programación y desarrollo de software.",

    edu2_title: "Certified Tech Developer",
    edu2_inst: "Digital House",
    edu2_detail: "Desarrollo de aplicaciones web",
    edu2_date: "Oct 2022 - Jun 2024",
    edu2_desc:
      'Trabajo final: "Dilo con disfraces" – Sitio web de alquiler de disfraces responsive. Stack: Java Springboot, Maven, Spring Security, React.js, MySQL. Infraestructura: EC2 AWS. Certificación con respaldo de Mercado Libre y Globant.',

    edu3_title: "Bachillerato",
    edu3_inst: "Instituto Cardoso",
    edu3_detail: "Economía y Administración",
    edu3_date: "2015 - 2020",

    cert1_title: "Introducción a Redes",
    cert1_inst: "EducacionIT",
    cert1_date: "Dic 2025",

    cert2_title: "Reparador de PC",
    cert2_inst: "EducacionIT",
    cert2_date: "Dic 2025",

    // Skills
    section_skills: "Skills",
    skills_hard_cmd: "ls ./habilidades_duras",
    skills_soft_cmd: "ls ./habilidades_blandas",

    // Contact
    section_contact: "Contacto",
    contact_echo: "¿Tenés un proyecto en mente? ¡Hablemos!",
    contact_label_name: "nombre:",
    contact_placeholder_name: "tu_nombre",
    contact_label_email: "email:",
    contact_placeholder_email: "tu@email.com",
    contact_label_msg: "mensaje:",
    contact_placeholder_msg: "Escribí tu mensaje...",
    contact_btn: "ejecutar enviar_mensaje()",
    contact_btn_sending: "ejecutando...",

    // Alerts
    alert_empty: "Por favor completá todos los campos",
    alert_email: "Por favor ingresá un email válido",
    alert_success: "¡Mensaje enviado exitosamente! Te contactaré pronto.",
    alert_error: "Error al enviar el mensaje. Intentá nuevamente.",

    // Footer
    footer_text: "© 2025 Juan Souza | Todos los derechos reservados",
  },

  en: {
    // Navbar
    nav: [
      "home",
      "about_me",
      "projects",
      "experience",
      "education",
      "skills",
      "contact",
    ],

    // Hero
    hero_cmd_who: "whoami",
    hero_cmd_role: "cat role.txt",
    hero_cmd_about: "cat about.txt",
    hero_role: "Full Stack Developer | Web & Mobile",
    hero_subtitle:
      "> Detail-oriented web and mobile developer passionate about crafting exceptional digital experiences",
    hero_btn_cv: "download_cv.pdf",
    hero_btn_github: "github",
    hero_btn_linkedin: "linkedin",

    // About
    section_about: "About Me",
    about_comment1: "// Personal data",
    about_age_key: "age",
    about_loc_key: "location",
    about_studio_key: "studio",
    about_role_key: "role",
    about_role_val: "Founder & Full Stack Developer",
    about_comment2: "// Summary",
    about_p1:
      "I'm the founder of Jings Studio, where I independently design, develop, and publish all my mobile and web games end to end. I'm detail-oriented, highly adaptable, and have a strong passion for continuous learning, with a deep interest in artificial intelligence, emerging technologies, and the ability to quickly pick up new tools.",
    about_p2:
      "Throughout my career, I've gained expertise in HTML, CSS, JavaScript, Tailwind, and frameworks such as React and React Native with Expo. For server and backend work I use Node.js, and I have experience with relational database management (MySQL) and data architecture design, as well as testing and QA (test case design, unit and integration testing). Using these technologies I've delivered complete projects from design to deployment: web mini-game platforms, mobile games published on Play Store and App Store, and cross-platform applications.",
    about_p3:
      "I consider myself an organized, proactive, and responsible person with strong interpersonal skills. I'm looking to join a team in the technology sector where I can apply my full-stack development knowledge and keep growing both professionally and personally. I love learning, sharing knowledge, and taking on challenges that let me keep evolving as a technology professional.",
    about_passion_key: "passion",
    about_passion_val:
      "Learning, sharing knowledge, and taking on new challenges",
    about_langs_key: "languages",
    about_langs_val: '["Spanish (native)", "English (intermediate)"]',

    // Projects section
    section_projects: "Projects",

    // Project: Impostor!
    p1_desc:
      "Multiplayer social deduction game for 3–10 players. 3-layer privacy system, 15+ word categories, advanced settings (number of impostors, chaos mode), and support for 6 languages. Available on Play Store and App Store.",

    // Project: Impostor Argento
    p2_desc:
      "Localized variant for the Argentine market with 600+ words across 12 cultural categories (Lunfardo slang, Food, Soccer, Places, Musicians, etc.). 3-layer privacy system and its own “Figurita” visual style, inspired by sticker albums. Available on Play Store and App Store.",

    // Project: TypeRush
    p3_desc:
      "Cross-platform mobile game to improve typing speed and accuracy. Story mode with 9 classic tales played page by page, 10-level combo system, adaptive difficulty, 100+ categorized phrases, multilingual (ES/EN/PT), dynamic audio, and AdMob monetization.",

    // Project: LoL Challenge
    p4_desc:
      "Web platform with 9 League of Legends mini-games with a global audience. Firebase auth, global leaderboards, division-based progression system, multilingual (ES/EN), analytics, and SEO optimization.",

    // Project: Color Fusion
    p5_desc:
      "Mobile puzzle with Tetris-style color fusion mechanics on a 4x4 grid. Version 1.1 brings a full candy-style redesign, a weekly league, and a lucky wheel. Freemium monetization with RevenueCat, daily missions, strategic power-ups, and multilingual support (ES/EN/PT).",

    // Project: Find Me!
    p6_desc:
      "Numeric deduction mobile game inspired by Mastermind. Multiple modes: AI 4/5 digits, Daily Challenge, and Time Attack. Real-time global rankings, native Google Sign-In authentication, and a visual themes system with custom assets.",

    // Project: PokeSlot
    p8_desc:
      "Non-commercial web fan game: a roguelike where a 3x3 slot machine summons Pokémon that auto-battle against waves. Game logic in pure TypeScript separated from the engine and covered by tests, seeded randomness to replay runs, Google sign-in with cloud saves, and global leaderboards.",

    // Project: Gestión de Puntos Geográficos
    p7_status: "● COMPLETED",
    p7_desc:
      "Full stack web app to create, edit, filter and delete geographic points on an interactive map. Custom JSON API in Django, OpenSeaMap nautical layer, data persisted in a Docker volume, and 45 automated tests.",

    // Experience
    section_exp: "Experience",
    exp_current_tag: "CURRENT",

    exp1_title: "Full Stack Developer | Creator",
    exp1_date: "January 2025 – Present",
    exp1_desc:
      "Development and publishing of multiple mobile and web applications under the Jings Studio brand. Projects: Impostor!, Impostor Argento, TypeRush, LoL Challenge, Color Fusion, and Find Me!. Main stack: React Native, TypeScript, Expo, Firebase, AdMob, RevenueCat, EAS Build. Apps published on Google Play Store and Apple App Store.",

    exp2_title: "Mobile Developer — Find Me! (F1ND M3!)",
    exp2_date: "April 2026 – Present",
    exp2_desc:
      "Development of a numeric deduction mobile game inspired by Mastermind. Built with React Native and Expo (New Architecture), Firebase and native Google Sign-In for iOS and Android, real-time global leaderboards with Firebase Firestore, visual themes system with custom PNG assets. Build and distribution via EAS.",

    exp3_title: "Support Services Specialist",
    exp3_company: "Tiendanuovo & MatikStore",
    exp3_date: "January 2025 – March 2025",
    exp3_desc:
      "Personalized customer service, order management, and shipment tracking. Label creation, inventory control, and quality inspection. Team coordination to ensure accurate deliveries and customer satisfaction.",

    exp4_title: "Warehouse Operator",
    exp4_company: "Fast Pack",
    exp4_date: "November 2024 – January 2025",
    exp4_desc:
      "Product preparation and packaging for dispatch. Inventory control and quality verification. Experience in high-volume environments with a focus on operational efficiency.",

    // Education
    section_edu: "Education & Certifications",

    edu1_title: "Higher Technical Degree in Programming",
    edu1_inst: "National Technological University (UTN)",
    edu1_date: "2026 – In progress",
    edu1_desc:
      "University-level training in programming and software development.",

    edu2_title: "Certified Tech Developer",
    edu2_inst: "Digital House",
    edu2_detail: "Web Application Development",
    edu2_date: "Oct 2022 – Jun 2024",
    edu2_desc:
      'Final project: "Dilo con disfraces" – Responsive costume rental website. Stack: Java Springboot, Maven, Spring Security, React.js, MySQL. Infrastructure: EC2 AWS. Certification backed by Mercado Libre and Globant.',

    edu3_title: "High School Diploma",
    edu3_inst: "Instituto Cardoso",
    edu3_detail: "Economics & Administration",
    edu3_date: "2015 – 2020",

    cert1_title: "Introduction to Networking",
    cert1_inst: "EducacionIT",
    cert1_date: "Dec 2025",

    cert2_title: "PC Repair Technician",
    cert2_inst: "EducacionIT",
    cert2_date: "Dec 2025",

    // Skills
    section_skills: "Skills",
    skills_hard_cmd: "ls ./hard_skills",
    skills_soft_cmd: "ls ./soft_skills",

    // Contact
    section_contact: "Contact",
    contact_echo: "Got a project in mind? Let's talk!",
    contact_label_name: "name:",
    contact_placeholder_name: "your_name",
    contact_label_email: "email:",
    contact_placeholder_email: "you@email.com",
    contact_label_msg: "message:",
    contact_placeholder_msg: "Write your message...",
    contact_btn: "run send_message()",
    contact_btn_sending: "running...",

    // Alerts
    alert_empty: "Please fill in all fields",
    alert_email: "Please enter a valid email address",
    alert_success: "Message sent successfully! I'll be in touch soon.",
    alert_error: "Error sending the message. Please try again.",

    // Footer
    footer_text: "© 2025 Juan Souza | All rights reserved",
  },
};

// =====================
// LANGUAGE ENGINE
// =====================

let currentLang = localStorage.getItem("portfolio-lang") || "en";

function t(key) {
  return TRANSLATIONS[currentLang][key] ?? TRANSLATIONS["es"][key] ?? key;
}

function applyTranslations() {
  const lang = currentLang;

  // --- Navbar links ---
  const navItems = document.querySelectorAll(".nav-links a .nav-label");
  const navLabels = t("nav");
  navItems.forEach((el, i) => {
    if (navLabels[i]) el.textContent = navLabels[i];
  });

  // --- Language toggle button ---
  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.innerHTML =
      lang === "es"
        ? `<span class="lang-flag">🇬🇧</span><span class="lang-label">EN</span>`
        : `<span class="lang-flag">🇦🇷</span><span class="lang-label">ES</span>`;
    langBtn.title = lang === "es" ? "Switch to English" : "Cambiar a Español";
  }

  // --- Hero ---
  setTxt("hero-role-text", t("hero_role"));
  setTxt("hero-subtitle", t("hero_subtitle"));
  setTxt("hero-btn-cv", t("hero_btn_cv"));

  // --- About ---
  setTxt("section-about", t("section_about"));
  setTxt("about-comment1", t("about_comment1"));
  setTxt("about-age-key", t("about_age_key"));
  setTxt("about-loc-key", t("about_loc_key"));
  setTxt("about-studio-key", t("about_studio_key"));
  setTxt("about-role-key", t("about_role_key"));
  setTxt("about-role-val", t("about_role_val"));
  setTxt("about-comment2", t("about_comment2"));
  setTxt("about-p1", t("about_p1"));
  setTxt("about-p2", t("about_p2"));
  setTxt("about-p3", t("about_p3"));
  setTxt("about-passion-key", t("about_passion_key"));
  setTxt("about-passion-val", t("about_passion_val"));
  setTxt("about-langs-key", t("about_langs_key"));
  setTxt("about-langs-val", t("about_langs_val"));

  // --- Projects ---
  setTxt("section-projects", t("section_projects"));
  setTxt("p1-desc", t("p1_desc"));
  setTxt("p2-desc", t("p2_desc"));
  setTxt("p3-desc", t("p3_desc"));
  setTxt("p4-desc", t("p4_desc"));
  setTxt("p5-desc", t("p5_desc"));
  setTxt("p6-desc", t("p6_desc"));
  setTxt("p7-status", t("p7_status"));
  setTxt("p7-desc", t("p7_desc"));
  setTxt("p8-desc", t("p8_desc"));

  // --- Experience ---
  setTxt("section-exp", t("section_exp"));
  setTxt("exp-current-tag", t("exp_current_tag"));
  setTxt("exp1-title", t("exp1_title"));
  setTxt("exp1-date", t("exp1_date"));
  setTxt("exp1-desc", t("exp1_desc"));
  setTxt("exp2-title", t("exp2_title"));
  setTxt("exp2-date", t("exp2_date"));
  setTxt("exp2-desc", t("exp2_desc"));
  setTxt("exp3-title", t("exp3_title"));
  setTxt("exp3-company", t("exp3_company"));
  setTxt("exp3-date", t("exp3_date"));
  setTxt("exp3-desc", t("exp3_desc"));
  setTxt("exp4-title", t("exp4_title"));
  setTxt("exp4-company", t("exp4_company"));
  setTxt("exp4-date", t("exp4_date"));
  setTxt("exp4-desc", t("exp4_desc"));

  // --- Education ---
  setTxt("section-edu", t("section_edu"));
  setTxt("edu1-title", t("edu1_title"));
  setTxt("edu1-inst", t("edu1_inst"));
  setTxt("edu1-date", t("edu1_date"));
  setTxt("edu1-desc", t("edu1_desc"));
  setTxt("edu2-title", t("edu2_title"));
  setTxt("edu2-inst", t("edu2_inst"));
  setTxt("edu2-detail", t("edu2_detail"));
  setTxt("edu2-date", t("edu2_date"));
  setTxt("edu2-desc", t("edu2_desc"));
  setTxt("edu3-title", t("edu3_title"));
  setTxt("edu3-inst", t("edu3_inst"));
  setTxt("edu3-detail", t("edu3_detail"));
  setTxt("edu3-date", t("edu3_date"));
  setTxt("cert1-title", t("cert1_title"));
  setTxt("cert1-inst", t("cert1_inst"));
  setTxt("cert1-date", t("cert1_date"));
  setTxt("cert2-title", t("cert2_title"));
  setTxt("cert2-inst", t("cert2_inst"));
  setTxt("cert2-date", t("cert2_date"));

  // --- Skills ---
  setTxt("section-skills", t("section_skills"));
  setTxt("skills-hard-cmd", t("skills_hard_cmd"));
  setTxt("skills-soft-cmd", t("skills_soft_cmd"));

  // --- Contact ---
  setTxt("section-contact", t("section_contact"));
  setTxt("contact-echo", t("contact_echo"));
  setTxt("contact-label-name", t("contact_label_name"));
  setTxt("contact-label-email", t("contact_label_email"));
  setTxt("contact-label-msg", t("contact_label_msg"));
  setAttr("contact-input-name", "placeholder", t("contact_placeholder_name"));
  setAttr("contact-input-email", "placeholder", t("contact_placeholder_email"));
  setAttr("contact-input-msg", "placeholder", t("contact_placeholder_msg"));

  const submitBtn = document.getElementById("submit-btn");
  if (submitBtn && !submitBtn.disabled) {
    submitBtn.innerHTML = `<i class="fas fa-terminal"></i> ${t("contact_btn")}`;
  }

  // --- Footer ---
  setTxt("footer-text", t("footer_text"));

  // --- HTML lang attribute ---
  document.documentElement.lang = lang === "es" ? "es" : "en";
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem("portfolio-lang", lang);
  applyTranslations();
}

function toggleLang() {
  setLang(currentLang === "es" ? "en" : "es");
}

// Helpers
function setTxt(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function setAttr(id, attr, val) {
  const el = document.getElementById(id);
  if (el) el.setAttribute(attr, val);
}

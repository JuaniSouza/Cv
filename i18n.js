// =====================
// i18n: textos del portfolio (ES / EN)
// Cada elemento con data-i18n="clave" toma su texto de acá.
// =====================

const TRANSLATIONS = {
  es: {
    skip: "Ir a los proyectos",
    nav_projects: "Proyectos",
    nav_about: "Sobre mí",
    nav_exp: "Experiencia",
    nav_edu: "Formación",
    nav_contact: "Contacto",
    cv: "Descargar CV",
    menu: "Abrir menú",
    close: "Cerrar",
    available: "Disponible para trabajar",
    hero_title: "Hola, soy Juan. Programo apps y juegos que llegan a las tiendas.",
    hero_sub:
      "Full Stack Developer en Buenos Aires. Con Jings Studio diseño, programo y publico mis propias apps con React Native, TypeScript, Node.js y Firebase.",
    see_projects: "Ver proyectos",

    featured_title: "Proyecto destacado",
    featured_eyebrow: "App web full stack",
    more: "Ver detalle →",
    apps_title: "Apps en Play Store y App Store",
    web_title: "En la web",
    puntos_short:
      "Crear, editar, filtrar y borrar puntos sobre un mapa interactivo. API JSON propia en Django, capa náutica de OpenSeaMap, datos en un volumen de Docker y 45 tests automáticos.",
    impostor_short: "Juego social en 6 idiomas",
    argento_short: "600+ palabras bien argentas",
    typerush_short: "Tipeo rápido con modo cuentos",
    colorfusion_short: "Puzzle de colores en 4x4",
    findme_short: "Deducción con rankings",
    lol_short: "9 minijuegos web con login y rankings globales",
    pokeslot_short: "Fan game roguelike con la lógica testeada",

    about_title: "Sobre mí",
    bio_label: "Quién soy",
    bio: "Fundé Jings Studio, donde hago apps y juegos de punta a punta: diseño, código, publicación y monetización. Me gusta aprender rápido herramientas nuevas, incluida la IA, y busco sumarme a un equipo de producto para seguir creciendo.",
    connect: "Contacto",
    studying: "Estudiando",
    study_title: "Tecnicatura en Programación",
    study_inst: "UTN · en curso",
    also: "También:",
    shipped: "Publicado",
    shipped_num: "5 apps",
    shipped_sub: "en las tiendas y 2 plataformas web",
    how_label: "Idiomas y forma de trabajo",
    langs: "Español nativo · Inglés intermedio",
    soft1: "Trabajo en equipo",
    soft2: "Proactividad",
    soft3: "Adaptabilidad",
    soft4: "Comunicación",

    exp_title: "Experiencia",
    exp1_title: "Fundador y Full Stack Developer",
    exp1_date: "Enero 2025 – Actualidad",
    exp1_desc:
      "Diseño, programo y publico apps y juegos propios para iOS, Android y web, desde la idea hasta las tiendas. Integro monetización con AdMob y RevenueCat, rankings en tiempo real con Firebase, login con Google y soporte para varios idiomas. Builds y distribución con EAS.",
    exp3_title: "Especialista en servicios de soporte",
    exp3_company: "Tiendanuovo y MatikStore",
    exp3_date: "Enero 2025 – Marzo 2025",
    exp3_desc:
      "Atención al cliente, gestión de pedidos y seguimiento de envíos. Rótulos, control de stock e inspección de calidad, coordinando con el equipo.",
    exp4_title: "Operario de depósito",
    exp4_date: "Noviembre 2024 – Enero 2025",
    exp4_desc:
      "Preparación y empaquetado para despacho, control de inventario y verificación de calidad en un entorno de alto volumen.",

    edu_title: "Formación",
    edu1_title: "Tecnicatura Superior en Programación",
    edu1_inst: "Universidad Tecnológica Nacional (UTN)",
    edu1_date: "2026 – En curso",
    edu2_date: "Oct 2022 – Jun 2024",
    edu2_desc:
      'Trabajo final: "Dilo con disfraces", sitio de alquiler de disfraces con Java Spring Boot, Spring Security, React y MySQL en AWS EC2. Certificación con respaldo de Mercado Libre y Globant.',
    edu3_title: "Bachillerato en Economía y Administración",
    cert1_title: "Introducción a Redes",
    cert1_date: "Dic 2025",
    cert2_title: "Reparador de PC",
    cert2_date: "Dic 2025",

    contact_title: "Contacto",
    contact_lead: "¿Tenés una propuesta o un proyecto? Escribime.",
    f_name: "Nombre",
    f_email: "Email",
    f_msg: "Mensaje",
    f_send: "Enviar mensaje",
    f_sending: "Enviando...",
    alert_empty: "Completá todos los campos.",
    alert_email: "Ingresá un email válido.",
    alert_success: "¡Mensaje enviado! Te respondo pronto.",
    alert_error: "No se pudo enviar el mensaje. Probá de nuevo o escribime por mail.",

    pd_stack: "Tecnologías",
    kind_mobile: "App mobile",
    kind_web: "Plataforma web",
    kind_fullstack: "App web full stack",
    link_play: "Play Store",
    link_app: "App Store",
    link_site: "Ver sitio",
    link_code: "Ver código",
  },

  en: {
    skip: "Skip to projects",
    nav_projects: "Projects",
    nav_about: "About",
    nav_exp: "Experience",
    nav_edu: "Education",
    nav_contact: "Contact",
    cv: "Download CV",
    menu: "Open menu",
    close: "Close",
    available: "Open to work",
    hero_title: "Hi, I'm Juan. I build apps and games that ship to the stores.",
    hero_sub:
      "Full Stack Developer based in Buenos Aires. Through Jings Studio I design, build and publish my own apps with React Native, TypeScript, Node.js and Firebase.",
    see_projects: "See projects",

    featured_title: "Featured project",
    featured_eyebrow: "Full stack web app",
    more: "See details →",
    apps_title: "Apps on Play Store and App Store",
    web_title: "On the web",
    puntos_short:
      "Create, edit, filter and delete points on an interactive map. Custom JSON API in Django, OpenSeaMap nautical layer, data in a Docker volume and 45 automated tests.",
    impostor_short: "Party game in 6 languages",
    argento_short: "600+ Argentine words",
    typerush_short: "Speed typing with story mode",
    colorfusion_short: "4x4 color puzzle",
    findme_short: "Deduction with leaderboards",
    lol_short: "9 web mini-games with login and global leaderboards",
    pokeslot_short: "Roguelike fan game with tested logic",

    about_title: "About me",
    bio_label: "Who I am",
    bio: "I founded Jings Studio, where I build apps and games end to end: design, code, publishing and monetization. I pick up new tools fast, AI included, and I'm looking to join a product team and keep growing.",
    connect: "Connect",
    studying: "Currently studying",
    study_title: "Programming Technical Degree",
    study_inst: "UTN · in progress",
    also: "Also:",
    shipped: "Shipped",
    shipped_num: "5 apps",
    shipped_sub: "in the stores and 2 web platforms",
    how_label: "Languages and ways of working",
    langs: "Spanish (native) · English (intermediate)",
    soft1: "Teamwork",
    soft2: "Proactive",
    soft3: "Adaptable",
    soft4: "Communication",

    exp_title: "Experience",
    exp1_title: "Founder & Full Stack Developer",
    exp1_date: "January 2025 – Present",
    exp1_desc:
      "I design, build and publish my own apps and games for iOS, Android and the web, from idea to store. I integrate monetization with AdMob and RevenueCat, real-time leaderboards with Firebase, Google sign-in and multi-language support. Builds and distribution with EAS.",
    exp3_title: "Support Services Specialist",
    exp3_company: "Tiendanuovo & MatikStore",
    exp3_date: "January 2025 – March 2025",
    exp3_desc:
      "Customer service, order management and shipment tracking. Labels, inventory control and quality inspection, coordinating with the team.",
    exp4_title: "Warehouse Operator",
    exp4_date: "November 2024 – January 2025",
    exp4_desc:
      "Picking and packing for dispatch, inventory control and quality checks in a high-volume environment.",

    edu_title: "Education",
    edu1_title: "Higher Technical Degree in Programming",
    edu1_inst: "National Technological University (UTN)",
    edu1_date: "2026 – In progress",
    edu2_date: "Oct 2022 – Jun 2024",
    edu2_desc:
      'Final project: "Dilo con disfraces", a costume rental site built with Java Spring Boot, Spring Security, React and MySQL on AWS EC2. Certification backed by Mercado Libre and Globant.',
    edu3_title: "High School Diploma in Economics & Administration",
    cert1_title: "Introduction to Networking",
    cert1_date: "Dec 2025",
    cert2_title: "PC Repair Technician",
    cert2_date: "Dec 2025",

    contact_title: "Contact",
    contact_lead: "Have an offer or a project? Get in touch.",
    f_name: "Name",
    f_email: "Email",
    f_msg: "Message",
    f_send: "Send message",
    f_sending: "Sending...",
    alert_empty: "Please fill in all fields.",
    alert_email: "Please enter a valid email.",
    alert_success: "Message sent! I'll get back to you soon.",
    alert_error: "The message couldn't be sent. Please try again or email me.",

    pd_stack: "Tech stack",
    kind_mobile: "Mobile app",
    kind_web: "Web platform",
    kind_fullstack: "Full stack web app",
    link_play: "Play Store",
    link_app: "App Store",
    link_site: "Visit site",
    link_code: "View code",
  },
};

// Ficha de cada proyecto (se abre al tocar la tarjeta)
const PROJECTS = {
  puntos: {
    title: "Gestión de Puntos Geográficos",
    kind: "kind_fullstack",
    img: "images/puntos-mapa.svg",
    wide: true,
    stack: ["Python", "Django", "SQLite", "Leaflet", "Docker", "JavaScript"],
    links: [{ type: "code", url: "https://github.com/JuaniSouza/GestionPuntosGeograficos" }],
    desc: {
      es: "App web full stack para crear, editar, filtrar y eliminar puntos geográficos sobre un mapa interactivo. API JSON propia en Django, capa náutica de OpenSeaMap, persistencia con volumen de Docker y 45 tests automatizados.",
      en: "Full stack web app to create, edit, filter and delete geographic points on an interactive map. Custom JSON API in Django, OpenSeaMap nautical layer, data persisted in a Docker volume, and 45 automated tests.",
    },
  },
  impostor: {
    title: "Impostor!",
    kind: "kind_mobile",
    img: "images/imposter-icon.png",
    stack: ["React Native", "TypeScript", "Expo", "i18n", "EAS Build"],
    links: [
      { type: "play", url: "https://play.google.com/store/apps/details?id=com.jingsstudios.impostorgame&hl=es_AR" },
      { type: "app", url: "https://apps.apple.com/ar/app/imposter-juego-de-palabras/id6758682609" },
    ],
    desc: {
      es: "Juego de deducción social multijugador para 3 a 10 jugadores. Sistema de privacidad en 3 capas, más de 15 categorías de palabras, configuración avanzada (cantidad de impostores, modo caos) y soporte para 6 idiomas.",
      en: "Multiplayer social deduction game for 3–10 players. 3-layer privacy system, 15+ word categories, advanced settings (number of impostors, chaos mode), and support for 6 languages.",
    },
  },
  argento: {
    title: "Impostor Argento",
    kind: "kind_mobile",
    img: "images/argento-icon.png",
    stack: ["React Native", "TypeScript", "Expo", "AsyncStorage"],
    links: [
      { type: "play", url: "https://play.google.com/store/apps/details?id=com.jingsstudios.impostorargento&pcampaignid=web_share" },
      { type: "app", url: "https://apps.apple.com/ar/app/impostor-argento/id6758686011" },
    ],
    desc: {
      es: "Variante localizada para el mercado argentino con más de 600 palabras en 12 categorías culturales (lunfardo, comidas, fútbol, lugares, músicos y más). Sistema de privacidad en 3 capas y estilo visual propio “Figurita”, inspirado en los álbumes de figuritas.",
      en: "Localized variant for the Argentine market with 600+ words across 12 cultural categories (Lunfardo slang, food, soccer, places, musicians and more). 3-layer privacy system and its own “Figurita” visual style, inspired by sticker albums.",
    },
  },
  typerush: {
    title: "TypeRush",
    kind: "kind_mobile",
    img: "images/typerush-teclas.png",
    wide: true,
    stack: ["React Native", "TypeScript", "Expo", "AdMob", "i18n"],
    links: [
      { type: "play", url: "https://play.google.com/store/apps/details?id=com.jingsstudio.typerush&hl=es_AR" },
      { type: "app", url: "https://apps.apple.com/ar/app/typerush-speed-typing-game/id6758802093" },
    ],
    desc: {
      es: "Juego móvil multiplataforma para mejorar velocidad y precisión de escritura. Modo Cuentos con 9 cuentos clásicos página por página, sistema de combos de 10 niveles, dificultad adaptativa, más de 100 frases categorizadas, multiidioma (ES/EN/PT), audio dinámico y monetización con AdMob.",
      en: "Cross-platform mobile game to improve typing speed and accuracy. Story mode with 9 classic tales played page by page, 10-level combo system, adaptive difficulty, 100+ categorized phrases, multilingual (ES/EN/PT), dynamic audio, and AdMob monetization.",
    },
  },
  colorfusion: {
    title: "Color Fusion",
    kind: "kind_mobile",
    img: "images/colorfusion-icon.png",
    stack: ["React Native", "TypeScript", "Expo", "RevenueCat", "Reanimated"],
    links: [
      { type: "play", url: "https://play.google.com/store/apps/details?id=com.jingsstudio.colorfusion&hl=es_AR" },
      { type: "app", url: "https://apps.apple.com/ar/app/color-fusion-puzzle-game/id6758984523" },
    ],
    desc: {
      es: "Puzzle móvil con mecánicas de fusión de colores tipo Tetris en una grilla de 4x4. La versión 1.1 trae un rediseño completo estilo caramelo, liga semanal y ruleta de la suerte. Monetización freemium con RevenueCat, misiones diarias, power-ups estratégicos y multiidioma (ES/EN/PT).",
      en: "Mobile puzzle with Tetris-style color fusion mechanics on a 4x4 grid. Version 1.1 brings a full candy-style redesign, a weekly league, and a lucky wheel. Freemium monetization with RevenueCat, daily missions, strategic power-ups, and multilingual support (ES/EN/PT).",
    },
  },
  findme: {
    title: "Find Me! (F1ND M3!)",
    kind: "kind_mobile",
    img: "images/findme-detective.png",
    stack: ["React Native", "TypeScript", "Expo", "Firebase", "EAS Build"],
    links: [
      { type: "play", url: "https://play.google.com/store/apps/details?id=com.jingsstudio.findme&pcampaignid=web_share" },
      { type: "app", url: "https://apps.apple.com/ar/app/find-me/id6764466658" },
    ],
    desc: {
      es: "Juego mobile de deducción numérica inspirado en Mastermind. Modos IA de 4 y 5 dígitos, Desafío diario y Contrarreloj. Rankings globales en tiempo real con Firestore, Google Sign-In nativo en iOS y Android, y sistema de temas visuales con assets propios.",
      en: "Numeric deduction mobile game inspired by Mastermind. AI modes with 4 and 5 digits, Daily Challenge and Time Attack. Real-time global leaderboards with Firestore, native Google Sign-In on iOS and Android, and a visual themes system with custom assets.",
    },
  },
  lol: {
    title: "LoL Challenge",
    kind: "kind_web",
    img: "images/lolchallenge-juegos.jpg",
    wide: true,
    stack: ["React", "Firebase", "JavaScript", "Redux", "i18next"],
    links: [{ type: "site", url: "https://lolchallenge.net" }],
    desc: {
      es: "Plataforma web con 9 minijuegos de League of Legends con audiencia global. Auth con Firebase, rankings globales, sistema de progresión con divisiones, multilenguaje (ES/EN), analytics y optimización SEO.",
      en: "Web platform with 9 League of Legends mini-games with a global audience. Firebase auth, global leaderboards, division-based progression system, multilingual (ES/EN), analytics, and SEO optimization.",
    },
  },
  pokeslot: {
    title: "PokeSlot",
    kind: "kind_web",
    img: "images/pokeslot.png",
    wide: true,
    stack: ["TypeScript", "Phaser 3", "Vite", "Firebase", "Vitest"],
    links: [{ type: "site", url: "https://playpokeslot.com" }],
    desc: {
      es: "Fan game web no comercial: un roguelike donde una tragamonedas de 3x3 invoca Pokémon que pelean solos contra oleadas. Lógica del juego en TypeScript puro, separada del motor y cubierta con tests, azar con semilla para repetir partidas, login con Google, guardado en la nube y rankings globales.",
      en: "Non-commercial web fan game: a roguelike where a 3x3 slot machine summons Pokémon that auto-battle against waves. Game logic in pure TypeScript separated from the engine and covered by tests, seeded randomness to replay runs, Google sign-in with cloud saves, and global leaderboards.",
    },
  },
};

// =====================
// Motor de idioma
// =====================
function detectLang() {
  const saved = localStorage.getItem("portfolio-lang");
  if (saved === "es" || saved === "en") return saved;
  return (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
}

let currentLang = detectLang();

function t(key) {
  return TRANSLATIONS[currentLang][key] ?? TRANSLATIONS.es[key] ?? key;
}

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
  const btn = document.getElementById("lang-toggle");
  if (btn) {
    btn.textContent = currentLang === "es" ? "EN" : "ES";
    btn.setAttribute("aria-label", currentLang === "es" ? "Switch to English" : "Cambiar a español");
  }
  document.dispatchEvent(new CustomEvent("langchange"));
}

function toggleLang() {
  currentLang = currentLang === "es" ? "en" : "es";
  localStorage.setItem("portfolio-lang", currentLang);
  applyTranslations();
}

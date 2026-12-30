// =====================
// Año del pie
// =====================
document.getElementById("year").textContent = new Date().getFullYear();

// =====================
// Idioma
// =====================
applyTranslations();
document.getElementById("lang-toggle").addEventListener("click", toggleLang);

// =====================
// Barra y menú del celular
// =====================
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("nav-links");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }),
);

// =====================
// Ficha de proyecto
// =====================
const dialog = document.getElementById("project-dialog");
const pdImg = document.getElementById("pd-img");
const pdTitle = document.getElementById("pd-title");
const pdKind = document.getElementById("pd-kind");
const pdDesc = document.getElementById("pd-desc");
const pdStack = document.getElementById("pd-stack");
const pdLinks = document.getElementById("pd-links");
let openProject = null;

const LINK_ICONS = {
  play: "fab fa-google-play",
  app: "fab fa-apple",
  site: "fas fa-arrow-up-right-from-square",
  code: "fab fa-github",
};

function fillProject(id) {
  const p = PROJECTS[id];
  if (!p) return;
  pdImg.src = p.img;
  pdImg.alt = p.title;
  dialog.classList.toggle("is-wide", Boolean(p.wide));
  pdTitle.textContent = p.title;
  pdKind.textContent = t(p.kind);
  pdDesc.textContent = p.desc[currentLang] || p.desc.es;
  pdStack.replaceChildren(
    ...p.stack.map((s) => {
      const span = document.createElement("span");
      span.className = "pill";
      span.textContent = s;
      return span;
    }),
  );
  pdLinks.replaceChildren(
    ...p.links.map((l, i) => {
      const a = document.createElement("a");
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.className = i === 0 ? "btn btn-primary" : "btn btn-outline";
      const icon = document.createElement("i");
      icon.className = LINK_ICONS[l.type];
      icon.setAttribute("aria-hidden", "true");
      a.append(icon, " ", t("link_" + l.type));
      return a;
    }),
  );
}

document.querySelectorAll("[data-project]").forEach((card) => {
  card.addEventListener("click", () => {
    openProject = card.dataset.project;
    fillProject(openProject);
    dialog.showModal();
  });
});

document.getElementById("pd-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  openProject = null;
});
document.addEventListener("langchange", () => {
  if (openProject) fillProject(openProject);
});

// =====================
// Formulario de contacto (EmailJS)
// =====================
const EMAILJS_CONFIG = {
  publicKey: "mAORb-ruiap4k_ZD6",
  serviceID: "service_8cln4ft",
  templateID: "template_9kykgzh",
};

if (window.emailjs) emailjs.init(EMAILJS_CONFIG.publicKey);

const contactForm = document.querySelector(".contact-form");
const submitBtn = document.getElementById("submit-btn");
const formStatus = document.getElementById("form-status");

function setStatus(msg, ok) {
  formStatus.textContent = msg;
  formStatus.classList.toggle("ok", Boolean(ok));
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contact-input-name").value.trim();
  const email = document.getElementById("contact-input-email").value.trim();
  const message = document.getElementById("contact-input-msg").value.trim();

  if (!name || !email || !message) return setStatus(t("alert_empty"));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus(t("alert_email"));

  submitBtn.disabled = true;
  submitBtn.textContent = t("f_sending");

  emailjs
    .send(EMAILJS_CONFIG.serviceID, EMAILJS_CONFIG.templateID, { name, email, message })
    .then(
      () => {
        setStatus(t("alert_success"), true);
        contactForm.reset();
      },
      (error) => {
        console.error("Error:", error);
        setStatus(t("alert_error"));
      },
    )
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = t("f_send");
    });
});

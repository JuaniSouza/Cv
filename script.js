// =====================
// MATRIX RAIN EFFECT
// =====================
const canvas = document.getElementById("matrix-rain");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const chars =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>/\\|+=*&^%$#@!";
const charArray = chars.split("");
const fontSize = 14;
let columns = Math.floor(canvas.width / fontSize);
let drops = Array(columns).fill(1);

function drawMatrix() {
  ctx.fillStyle = "rgba(10, 10, 10, 0.06)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00ff41";
  ctx.font = `${fontSize}px monospace`;

  for (let i = 0; i < drops.length; i++) {
    const text = charArray[Math.floor(Math.random() * charArray.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setInterval(drawMatrix, 50);

window.addEventListener("resize", () => {
  columns = Math.floor(canvas.width / fontSize);
  drops = Array(columns).fill(1);
});

// =====================
// NAVBAR SCROLL
// =====================
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// =====================
// MOBILE MENU
// =====================
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// =====================
// SMOOTH SCROLL
// =====================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// =====================
// INTERSECTION OBSERVER
// =====================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -80px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

const animatedElements = document.querySelectorAll(
  ".section-title, .about-content, .project-card, .timeline-item, .contact-container, .education-grid, .skills-terminal",
);
animatedElements.forEach((el) => observer.observe(el));

// =====================
// STAGGER ANIMATIONS
// =====================
document.querySelectorAll(".project-card").forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.1}s`;
});

document.querySelectorAll(".timeline-item").forEach((item, index) => {
  item.style.transitionDelay = `${index * 0.15}s`;
});

// =====================
// i18n INIT
// =====================
// Apply saved language on load
document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();
});

// =====================
// EMAILJS CONFIG
// =====================
const EMAILJS_CONFIG = {
  publicKey: "mAORb-ruiap4k_ZD6",
  serviceID: "service_8cln4ft",
  templateID: "template_9kykgzh",
};

emailjs.init(EMAILJS_CONFIG.publicKey);

const contactForm = document.querySelector(".contact-form");
const submitBtn = document.getElementById("submit-btn");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("contact-input-name").value;
  const email = document.getElementById("contact-input-email").value;
  const message = document.getElementById("contact-input-msg").value;

  if (!name || !email || !message) {
    alert(t("alert_empty"));
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert(t("alert_email"));
    return;
  }

  submitBtn.disabled = true;
  submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${t("contact_btn_sending")}`;

  emailjs
    .send(EMAILJS_CONFIG.serviceID, EMAILJS_CONFIG.templateID, {
      name,
      email,
      message,
    })
    .then(
      () => {
        alert(t("alert_success"));
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<i class="fas fa-terminal"></i> ${t("contact_btn")}`;
      },
      (error) => {
        console.error("Error:", error);
        alert(t("alert_error"));
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<i class="fas fa-terminal"></i> ${t("contact_btn")}`;
      },
    );
});

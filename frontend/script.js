// Translations
const t = {
  en: {
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "hero.badge": "Available for opportunities",
    "hero.desc":
      "Software Engineering student at the University of Stuttgart - building full-stack applications and exploring the depths of computer architecture and systems programming.",
    "hero.btn.projects": "View Projects",
    "hero.btn.contact": "Get in Touch",
    "about.label": "01 - About",
    "about.title": "Who I Am",
    "experience.label": "02 - Experience",
    "experience.title": "Journey",
    "exp.ase.title": "Student Assistant",
    "exp.ase.org": "University of Stuttgart",
    "exp.ase.desc":
      "Grading and reviewing exercise submissions for the Advanced Software Engineering module.",
    "exp.sqa.title": "Student Assistant",
    "exp.sqa.org": "SQA, University of Stuttgart",
    "exp.sqa.desc":
      "Building a RAG-based chatbot that answers students' questions about their studies, with source citations and an admin panel. All AI inference runs locally via Ollama, GDPR-compliant.",
    "exp.hiwi.title": "Student Research Assistant",
    "exp.hiwi.org": "ISW, University of Stuttgart",
    "exp.hiwi.desc":
      "Student research assistant at the Institute for Control Engineering of Machine Tools and Manufacturing Units, supporting research and frontend development.",
    "exp.uni.title": "B.Sc. Software Engineering",
    "exp.uni.org": "University of Stuttgart",
    "exp.uni.desc":
      "Studying software architecture, algorithms, computer architecture, and systems programming. Projects span from processor design in VHDL to full-stack web applications.",
    "exp.school.title": "High School Diploma",
    "exp.school.org": "Oscar-Paret-Schule Freiberg am Neckar",
    "exp.school.desc":
      "Focused on mathematics, physics, and computer science - where I first discovered my passion for programming.",
    "exp.type.edu": "Education",
    "exp.type.work": "Internship",
    "exp.type.hiwi": "HiWi",
    "about.p1":
      "I'm a <strong>Software Engineering student</strong> at the University of Stuttgart with a passion for building clean, scalable systems. My work spans the full stack - from crafting REST APIs with Spring Boot to building reactive frontends with Vue.js and React.",
    "about.p2":
      "I believe great software is defined by its foundations: thoughtful architecture, thorough testing, and maintainable code. I enjoy diving deep into complex problems and finding elegant solutions.",
    "about.p3":
      "Outside of code, you'll find me at the gym, hanging out with friends, or gaming.",
    "about.stat.projects": "Projects",
    "about.stat.technologies": "Technologies",
    "about.stat.degree": "Software Eng.",
    "projects.label": "03 - Work",
    "projects.title": "Featured Projects",
    "project.routeplanner.desc":
      "Team project: plans cycling round trips of a chosen length from any start point. A C++23 backend builds a routing graph from OpenStreetMap and SRTM elevation data, generates candidate loops with a polygon and an isochrone method, refines them with a Pareto local search and picks the variants that best fit five sliders: hills, bike routes, nature, unpaved and curvy. The Vue frontend shows alternatives with elevation profiles, routes through chosen POIs and exports GPX.",
    "project.routeplanner.meta": "Team project · C++23 · Vue",
    "project.routeplanner.alt": "Screenshot of the Round Trip Planner with a route on the map",
    "project.cpu.desc":
      "University project: a PicoBlaze-style 8-bit processor implemented in VHDL with a 2-stage pipeline, 16 general-purpose registers, and 256 I/O ports. Includes a custom C# assembler toolchain and comprehensive testbenches.",
    "project.cinemate.desc":
      "Web application for discovering, managing, and tracking movies and TV series. Built with a Spring Boot REST API backend and a React frontend with a clean, responsive UI.",
    "project.compass.desc":
      "Self-hosted personal dashboard for tasks, calendars, training, sleep, nutrition, mail, news, notes and finances. Pulls data from ICS feeds, Health Connect, IMAP and bank APIs, and ships its own MCP server with OAuth so an AI assistant can read and maintain everything.",
    "project.aiworkspace.desc":
      "AI-powered workspace for experimenting with large language models, automation workflows, and intelligent tooling. Designed to streamline development tasks and explore practical AI applications.",
    "project.cpu.alt": "Top-level block diagram of the 8-bit processor",
    "project.aiworkspace.alt": "Screenshot of the AI Workspace interface",
    "project.cinemate.alt": "Screenshot of the CineMate movie overview",
    "project.compass.alt": "Screenshot of the Compass Today page",
    "projects.more": "View more on GitHub",
    "skills.label": "04 - Skills",
    "skills.title": "Technologies",
    "skills.group.languages": "Languages",
    "skills.group.frontend": "Frontend",
    "skills.group.backend": "Backend",
    "skills.group.tools": "Tools & Ops",
    "contact.label": "05 - Contact",
    "contact.title": "Get In Touch",
    "contact.desc":
      "I'm always open to new opportunities, collaborations, or a good technical conversation. Feel free to reach out.",
    "form.label.name": "Name",
    "form.label.email": "Email",
    "form.label.message": "Message",
    "form.ph.name": "Max Mustermann",
    "form.ph.email": "max@example.com",
    "form.ph.message": "Hi Maximilian, ...",
    "form.submit": "Send Message",
    "contact.divider": "or reach me directly",
    "footer.copy": "© 2026 Maximilian Rau",
    "footer.legal": "Legal Notice",
    "footer.privacy": "Privacy Policy",
  },
  de: {
    "nav.about": "Über mich",
    "nav.experience": "Werdegang",
    "nav.projects": "Projekte",
    "nav.skills": "Kenntnisse",
    "nav.contact": "Kontakt",
    "hero.badge": "Offen für neue Möglichkeiten",
    "hero.desc":
      "Software-Engineering-Student an der Universität Stuttgart - Ich entwickle Full-Stack-Anwendungen und erforsche Computerarchitektur und Systemprogrammierung.",
    "hero.btn.projects": "Projekte ansehen",
    "hero.btn.contact": "Kontakt aufnehmen",
    "about.label": "01 - Über mich",
    "about.title": "Wer ich bin",
    "experience.label": "02 - Werdegang",
    "experience.title": "Mein Weg",
    "exp.ase.title": "Studentische Hilfskraft",
    "exp.ase.org": "Universität Stuttgart",
    "exp.ase.desc":
      "Korrektur und Bewertung von Übungsabgaben im Modul Advanced Software Engineering.",
    "exp.sqa.title": "Studentische Hilfskraft",
    "exp.sqa.org": "SQA, Universität Stuttgart",
    "exp.sqa.desc":
      "Entwicklung eines RAG-basierten Chatbots, der Studierenden Fragen rund ums Studium beantwortet, inklusive Quellenangaben und Admin-Panel. Die gesamte KI-Inferenz läuft DSGVO-konform lokal über Ollama.",
    "exp.hiwi.title": "Studentische Hilfskraft",
    "exp.hiwi.org": "ISW, Universität Stuttgart",
    "exp.hiwi.desc":
      "Studentische Hilfskraft am Institut für Steuerungstechnik der Werkzeugmaschinen und Fertigungseinrichtungen, mit Unterstützung in Forschung und Frontend-Entwicklung.",
    "exp.uni.title": "B.Sc. Software Engineering",
    "exp.uni.org": "Universität Stuttgart",
    "exp.uni.desc":
      "Studium mit Schwerpunkten in Softwarearchitektur, Algorithmen, Rechnerarchitektur und Systemprogrammierung. Projekte reichen vom Prozessordesign in VHDL bis zu Full-Stack-Webanwendungen.",
    "exp.school.title": "Abitur",
    "exp.school.org": "Oscar-Paret-Schule Freiberg am Neckar",
    "exp.school.desc":
      "Schwerpunkte in Mathematik, Physik und Informatik - hier habe ich meine Leidenschaft fürs Programmieren entdeckt.",
    "exp.type.edu": "Bildung",
    "exp.type.work": "Praktikum",
    "exp.type.hiwi": "HiWi",
    "about.p1":
      "Ich bin ein <strong>Software-Engineering-Student</strong> an der Universität Stuttgart mit einer Leidenschaft für saubere, skalierbare Systeme. Meine Arbeit umfasst den gesamten Stack - von REST-APIs mit Spring Boot bis hin zu reaktiven Frontends mit Vue.js und React.",
    "about.p2":
      "Gute Software wird durch ihre Grundlagen definiert: durchdachte Architektur, gründliche Tests und wartbaren Code. Ich tauche gerne tief in komplexe Probleme ein und finde elegante Lösungen.",
    "about.p3":
      "Neben dem Code findet man mich im Gym, beim Treffen mit Freunden oder beim Zocken.",
    "about.stat.projects": "Projekte",
    "about.stat.technologies": "Technologien",
    "about.stat.degree": "Software Eng.",
    "projects.label": "03 - Arbeit",
    "projects.title": "Ausgewählte Projekte",
    "project.routeplanner.desc":
      "Teamprojekt: plant Radrundtouren mit gewünschter Länge ab einem beliebigen Startpunkt. Ein C++23-Backend baut aus OpenStreetMap- und SRTM-Höhendaten einen Routing-Graphen, erzeugt Kandidaten mit einer Polygon- und einer Isochronen-Methode, verbessert sie mit einer Pareto-Lokalsuche und wählt die Varianten, die am besten zu fünf Reglern passen: Höhenmeter, Radwege, Natur, unbefestigte Wege und Kurven. Das Vue-Frontend zeigt Alternativen mit Höhenprofil, führt die Route über gewählte POIs und exportiert GPX.",
    "project.routeplanner.meta": "Teamprojekt · C++23 · Vue",
    "project.routeplanner.alt": "Screenshot des Round Trip Planners mit einer Route auf der Karte",
    "project.cpu.desc":
      "Universitätsprojekt: ein PicoBlaze-ähnlicher 8-Bit-Prozessor in VHDL mit 2-stufiger Pipeline, 16 Allzweckregistern und 256 I/O-Ports. Mit eigener C#-Assembler-Toolchain und Testbenches.",
    "project.cinemate.desc":
      "Webanwendung zum Entdecken, Verwalten und Verfolgen von Filmen und Serien. Spring-Boot-REST-API-Backend und React-Frontend mit übersichtlicher, responsiver Oberfläche.",
    "project.compass.desc":
      "Selbst gehostetes persönliches Dashboard für Aufgaben, Kalender, Training, Schlaf, Ernährung, Mails, News, Notizen und Finanzen. Holt Daten aus ICS-Feeds, Health Connect, IMAP und Bank-APIs und bringt einen eigenen MCP-Server mit OAuth mit, über den ein KI-Assistent alles lesen und pflegen kann.",
    "project.aiworkspace.desc":
      "KI-gestützter Workspace zum Experimentieren mit Large Language Models, Automatisierungs-Workflows und intelligenten Tools. Entwickelt zur Vereinfachung von Entwicklungsaufgaben und zur Erforschung praktischer KI-Anwendungen.",
    "project.cpu.alt": "Top-Level-Blockdiagramm des 8-Bit-Prozessors",
    "project.aiworkspace.alt": "Screenshot der AI-Workspace-Oberfläche",
    "project.cinemate.alt": "Screenshot der Filmübersicht von CineMate",
    "project.compass.alt": "Screenshot der Today-Seite von Compass",
    "projects.more": "Weitere Projekte auf GitHub",
    "skills.label": "04 - Kenntnisse",
    "skills.title": "Technologien",
    "skills.group.languages": "Sprachen",
    "skills.group.frontend": "Frontend",
    "skills.group.backend": "Backend",
    "skills.group.tools": "Tools & Betrieb",
    "contact.label": "05 - Kontakt",
    "contact.title": "Schreib mir",
    "contact.desc":
      "Ich bin offen für neue Möglichkeiten, Kooperationen oder ein gutes technisches Gespräch. Melde dich gerne.",
    "form.label.name": "Name",
    "form.label.email": "E-Mail",
    "form.label.message": "Nachricht",
    "form.ph.name": "Max Mustermann",
    "form.ph.email": "max@beispiel.de",
    "form.ph.message": "Hallo Maximilian, ...",
    "form.submit": "Nachricht senden",
    "contact.divider": "oder direkt erreichen",
    "footer.copy": "© 2026 Maximilian Rau",
    "footer.legal": "Impressum",
    "footer.privacy": "Datenschutz",
  },
};

const typedPhrases = {
  en: [
    "Software Engineering Student",
    "Full-Stack Developer",
    "Java & Spring Boot",
    "Vue.js & React",
  ],
  de: [
    "Software-Engineering-Student",
    "Full-Stack-Entwickler",
    "Java & Spring Boot",
    "Vue.js & React",
  ],
};

// Language
let currentLang = localStorage.getItem("lang") || "en";

function applyTranslations(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[lang]?.[key] !== undefined) el.textContent = t[lang][key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (t[lang]?.[key] !== undefined) el.innerHTML = t[lang][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[lang]?.[key] !== undefined) el.placeholder = t[lang][key];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (t[lang]?.[key] !== undefined) el.alt = t[lang][key];
  });
  document.documentElement.lang = lang;
  document.getElementById("lang-toggle").textContent =
    lang === "en" ? "DE" : "EN";
}

applyTranslations(currentLang);

document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "de" : "en";
  localStorage.setItem("lang", currentLang);
  applyTranslations(currentLang);
  restartTyping();
});

// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);

themeToggle.addEventListener("click", () => {
  const next =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "light"
      : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// Typed Hero Subtitle
const typedEl = document.querySelector(".typed-text");
let pIdx = 0,
  cIdx = 0,
  deleting = false,
  typingTimeout = null;

function tick() {
  const phrase =
    typedPhrases[currentLang][pIdx % typedPhrases[currentLang].length];

  if (!deleting) {
    typedEl.textContent = phrase.slice(0, ++cIdx);
    if (cIdx === phrase.length) {
      deleting = true;
      typingTimeout = setTimeout(tick, 1800);
      return;
    }
    typingTimeout = setTimeout(tick, 60);
  } else {
    typedEl.textContent = phrase.slice(0, --cIdx);
    if (cIdx === 0) {
      deleting = false;
      pIdx = (pIdx + 1) % typedPhrases[currentLang].length;
      typingTimeout = setTimeout(tick, 350);
      return;
    }
    typingTimeout = setTimeout(tick, 35);
  }
}

function restartTyping() {
  clearTimeout(typingTimeout);
  typedEl.textContent = "";
  pIdx = 0;
  cIdx = 0;
  deleting = false;
  typingTimeout = setTimeout(tick, 300);
}

typingTimeout = setTimeout(tick, 800);

// Scroll Fade-In
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        fadeObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".fade-in").forEach((el) => fadeObserver.observe(el));

// Nav Active State on Scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.forEach((a) => a.classList.remove("active"));
        const active = document.querySelector(
          `.nav-links a[href="#${e.target.id}"]`,
        );
        if (active) active.classList.add("active");
      }
    });
  },
  { threshold: 0.4 },
);

sections.forEach((s) => sectionObserver.observe(s));

// Nav Scroll Shadow
const nav = document.querySelector(".nav");
window.addEventListener(
  "scroll",
  () => {
    nav.style.boxShadow =
      window.scrollY > 20 ? "0 1px 30px rgba(0,0,0,0.3)" : "none";
  },
  { passive: true },
);

// Stat Count-Up
function animateCount(el, target, suffix, duration) {
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        document.querySelectorAll(".stat-number").forEach((el) => {
          const match = el.textContent.trim().match(/^(\d+)(\+?)$/);
          if (match) animateCount(el, parseInt(match[1]), match[2], 1400);
        });
        statObserver.disconnect();
      }
    });
  },
  { threshold: 0.6 },
);

const aboutEl = document.getElementById("about");
if (aboutEl) statObserver.observe(aboutEl);

// Skills tabs
const techTabs = document.querySelectorAll(".tech-tab");
const techPanes = document.querySelectorAll(".tech-pane");

techTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-tab");
    techTabs.forEach((t) => t.classList.toggle("active", t === tab));
    techPanes.forEach((p) =>
      p.classList.toggle("active", p.getAttribute("data-pane") === target),
    );
  });
});

// Contact Form
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");
const submitBtn = contactForm?.querySelector(".form-submit");

const formMessages = {
  en: {
    success: "Message sent! I'll get back to you soon.",
    error: "Something went wrong. Please try again.",
  },
  de: {
    success: "Nachricht gesendet! Ich melde mich bald.",
    error: "Etwas ist schiefgelaufen. Bitte erneut versuchen.",
  },
};

contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("contact-message").value.trim();

  submitBtn.disabled = true;
  submitBtn.style.opacity = "0.7";
  formFeedback.textContent = "";
  formFeedback.className = "form-feedback";

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });
    const data = await res.json();

    if (res.ok) {
      formFeedback.textContent = formMessages[currentLang].success;
      formFeedback.classList.add("form-feedback--success");
      contactForm.reset();
    } else {
      formFeedback.textContent = data.error || formMessages[currentLang].error;
      formFeedback.classList.add("form-feedback--error");
    }
  } catch {
    formFeedback.textContent = formMessages[currentLang].error;
    formFeedback.classList.add("form-feedback--error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.style.opacity = "";
  }
});

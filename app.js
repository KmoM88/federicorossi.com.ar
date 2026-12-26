const FORMS_GATEWAY_URL =
  "https://infra-hub-forms-gateway.kmom.workers.dev/submit";

const I18N = {
  en: {
    headerCode: "PERSONAL DOSSIER · SECTOR AR-CBA",
    episodeTag: "FILE 01: MISSION-CRITICAL INFRASTRUCTURE",
    role1: "ELECTRONIC ENGINEER",
    role2: "DEVOPS & INFRASTRUCTURE",
    role3: "ROS INFRASTRUCTURE PMC COMMITTER",
    summary:
      "Electronic Engineer with solid experience as a DevOps & Infrastructure Engineer across mission-critical industries—nuclear, aerospace, and robotics. ROS Infrastructure PMC Committer specializing in CI/CD automation, build/release pipelines, containerization, cloud & on-prem Linux systems, and AI-assisted engineering workflows.",
    ctaCv: "OPEN CV (cv.federicorossi.com.ar) ↗",
    ctaPdf: "PDF [EN] ↓",
    ctaContact: "COMM-LINK ↘",
    triadHeader: "MAGI TRIAD CONSENSUS // HARMONIC SYNCH RATIO",
    nodesHeader: "NETWORK NODES // FEDERICOROSSI.COM.AR",
    nodeCvDesc: "Interactive HTML resume + printable EN/ES PDF exports.",
    nodeBlogDesc: "Personal engineering notes on ROS 2, DevOps, Linux, signal integrity & homelab.",
    magiHeader: "MAGI SYSTEM // 3-NODE OPERATIONAL RECORD",
    m1Title: "ROBOTICS & ROS 2 INFRASTRUCTURE",
    m1Desc:
      "Core ROS Infrastructure PMC Committer maintaining ros_buildfarm, colcon, rosdistro, rosdep, and bloom. Collaborating with Intrinsic on robotics CI/CD, Kubernetes workloads, reproducible Linux containers, and AI-assisted engineering tooling.",
    m2Title: "LEO SATELLITE CONSTELLATION",
    m2Desc:
      "Led GitLab CI/CD and Python automation for flight software and embedded Linux across low-Earth-orbit satellites. Built containerized release & test infrastructure for resource-constrained onboard environments.",
    m3Title: "NUCLEAR REACTOR RA-10 (I&C)",
    m3Desc:
      "Designed and operated high-integrity electronic safety and monitoring systems for the RA-10 nuclear research reactor. Guaranteed long-term reliability and regulatory compliance across mission-critical instrumentation subsystems.",
    skillsHeader: "SYSTEM MODULES // TECHNICAL CAPABILITIES",
    contactHeader: "NERV COMM-LINK // DIRECT TRANSMISSION",
    contactIntro:
      "Send an encrypted transmission directly to Federico's inbox via Cloudflare Edge. Ideal for infrastructure consulting, ROS 2 / DevOps collaboration, or speaking inquiries.",
    labelName: "OPERATOR NAME *",
    labelEmail: "RETURN EMAIL *",
    labelSubject: "SUBJECT",
    labelMessage: "TRANSMISSION BODY *",
    msgHint: "Minimum 10 characters.",
    btnSend: "TRANSMIT MESSAGE ▸",
  },
  es: {
    headerCode: "EXPEDIENTE PERSONAL · SECTOR AR-CBA",
    episodeTag: "ARCHIVO 01: INFRAESTRUCTURA DE MISIÓN CRÍTICA",
    role1: "INGENIERO ELECTRÓNICO",
    role2: "DEVOPS E INFRAESTRUCTURA",
    role3: "COMMITTER — ROS INFRASTRUCTURE PMC",
    summary:
      "Ingeniero Electrónico con sólida experiencia como Ingeniero DevOps e Infraestructura en industrias de misión crítica: nuclear, aeroespacial y robótica. Committer del ROS Infrastructure PMC especializado en automatización CI/CD, pipelines de build y releases, contenerización, sistemas Linux cloud/on-premise y flujos de ingeniería asistidos por IA.",
    ctaCv: "VER CV (cv.federicorossi.com.ar) ↗",
    ctaPdf: "PDF [ES] ↓",
    ctaContact: "TRANSMITIR MENSAJE ↘",
    triadHeader: "CONSENSO TRIADA MAGI // RATIO DE SINCRONIZACIÓN",
    nodesHeader: "NODOS DE RED // FEDERICOROSSI.COM.AR",
    nodeCvDesc: "CV interactivo en HTML + exportación imprimible en PDF (EN/ES).",
    nodeBlogDesc: "Notas personales de ingeniería sobre ROS 2, DevOps, Linux, integridad de señal y homelab.",
    magiHeader: "SISTEMA MAGI // REGISTRO OPERACIONAL DE 3 NODOS",
    m1Title: "ROBÓTICA E INFRAESTRUCTURA ROS 2",
    m1Desc:
      "Committer core del ROS Infrastructure PMC manteniendo ros_buildfarm, colcon, rosdistro, rosdep y bloom. Colaboración con Intrinsic en CI/CD robótico, clusters Kubernetes, contenedores Linux reproducibles y flujos asistidos por IA.",
    m2Title: "CONSTELACIÓN DE SATÉLITES LEO",
    m2Desc:
      "Lideré la automatización de pipelines GitLab CI/CD y Python para software de vuelo y Linux embebido en satélites de órbita baja, operando infraestructura de testing y releases en entornos restringidos.",
    m3Title: "REACTOR NUCLEAR RA-10 (I&C)",
    m3Desc:
      "Diseño y operación de sistemas electrónicos de seguridad y monitoreo de alta integridad para el reactor nuclear de investigación RA-10, asegurando confiabilidad y cumplimiento normativo en subsistemas críticos.",
    skillsHeader: "MÓDULOS DEL SISTEMA // CAPACIDADES TÉCNICAS",
    contactHeader: "NERV COMM-LINK // TRANSMISIÓN DIRECTA",
    contactIntro:
      "Enviá un mensaje directo a la casilla de Federico a través de Cloudflare Edge. Ideal para consultoría de infraestructura, colaboración en ROS 2 / DevOps o charlas.",
    labelName: "NOMBRE *",
    labelEmail: "EMAIL DE RESPUESTA *",
    labelSubject: "ASUNTO",
    labelMessage: "MENSAJE *",
    msgHint: "Mínimo 10 caracteres.",
    btnSend: "TRANSMITIR MENSAJE ▸",
  },
};

const CV_LINKS = {
  en: {
    live: "https://cv.federicorossi.com.ar/",
    pdf: "https://cv.federicorossi.com.ar/RossiFederico-CV.pdf",
  },
  es: {
    live: "https://cv.federicorossi.com.ar/index-esp.html",
    pdf: "https://cv.federicorossi.com.ar/RossiFederico-CV-esp.pdf",
  },
};

// 1. Bilingual EN / ES Toggle (auto-detects browser language on first visit; Original NERV theme & FX locked ON)
document.documentElement.setAttribute("data-theme", "original");
const langBtn = document.getElementById("lang-toggle");
function detectInitialLang() {
  const saved = localStorage.getItem("eva_lang");
  if (saved === "en" || saved === "es") return saved;
  const browserLangs = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || "en"];
  return browserLangs.some((l) => String(l).toLowerCase().startsWith("es"))
    ? "es"
    : "en";
}
let currentLang = detectInitialLang();
function applyLang(lang, persist = false) {
  currentLang = lang === "es" ? "es" : "en";
  document.documentElement.lang = currentLang;
  if (persist) localStorage.setItem("eva_lang", currentLang);
  langBtn.textContent = `LANG: ${currentLang.toUpperCase()}`;
  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  const links = CV_LINKS[currentLang];
  document.querySelectorAll("[data-cv-link]").forEach((el) => {
    const kind = el.getAttribute("data-cv-link");
    if (links[kind]) el.setAttribute("href", links[kind]);
  });
}
applyLang(currentLang, false);
langBtn.addEventListener("click", () => {
  applyLang(currentLang === "en" ? "es" : "en", true);
});

// 2. Live Cordoba, Argentina (UTC-3) Clock & Subtle Sync Telemetry Readout
const clockEl = document.getElementById("sys-clock");
const syncEl = document.getElementById("sync-value");
const cbaTimeFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Argentina/Cordoba",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});
function updateClock() {
  const now = new Date();
  clockEl.textContent = cbaTimeFmt.format(now);
  if (syncEl) {
    const jitter = (99.1 + ((now.getUTCSeconds() % 7) * 0.1)).toFixed(1);
    syncEl.textContent = `${jitter}%`;
  }
}
updateClock();
setInterval(updateClock, 1000);

// 5. Accessible ARIA Validation Sync (:user-invalid + aria-describedby)
const linkError = (el, shown) => {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute("aria-describedby") || "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
  else el.removeAttribute("aria-describedby");
};

const syncAria = (el) => {
  if (!el.matches?.("input, select, textarea")) return;
  const invalid = el.matches(":user-invalid");
  el.setAttribute("aria-invalid", invalid ? "true" : "false");
  linkError(el, invalid);
};

document.querySelectorAll("#comm-form input, #comm-form textarea").forEach((el) => {
  el.setAttribute("aria-invalid", "false");
});
document.addEventListener("blur", (e) => syncAria(e.target), true);
document.addEventListener("input", (e) => {
  if (e.target.hasAttribute("aria-invalid")) syncAria(e.target);
});
document.addEventListener("invalid", (e) => syncAria(e.target), true);

// 6. Contact Form Submission via Shared forms-gateway Worker
const form = document.getElementById("comm-form");
const submitBtn = document.getElementById("submit-btn");
const statusEl = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!form.reportValidity()) {
    form.querySelectorAll("input, textarea").forEach((el) => syncAria(el));
    return;
  }

  const fd = new FormData(form);
  const turnstileToken = String(fd.get("cf-turnstile-response") || "").trim();
  if (!turnstileToken) {
    statusEl.className = "form-status err";
    statusEl.textContent =
      currentLang === "es"
        ? "Completá la verificación Turnstile antes de enviar."
        : "Please complete the Turnstile verification first.";
    return;
  }

  submitBtn.disabled = true;
  statusEl.className = "form-status";
  statusEl.textContent =
    currentLang === "es" ? "TRANSMITIENDO..." : "TRANSMITTING...";

  try {
    const res = await fetch(FORMS_GATEWAY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: String(fd.get("name") || "").trim(),
        email: String(fd.get("email") || "").trim(),
        subject: String(fd.get("subject") || "").trim(),
        message: String(fd.get("message") || "").trim(),
        website: String(fd.get("website") || "").trim(),
        site: "federicorossi.com.ar",
        turnstileToken,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(
        (data.errors && data.errors.join(" ")) || data.error || `HTTP ${res.status}`
      );
    }

    statusEl.className = "form-status ok";
    statusEl.textContent =
      currentLang === "es"
        ? "TRANSMISIÓN CONFIRMADA // MENSAJE ENVIADO."
        : "TRANSMISSION CONFIRMED // MESSAGE DELIVERED.";
    form.reset();
    if (window.turnstile) window.turnstile.reset();
  } catch (err) {
    statusEl.className = "form-status err";
    statusEl.textContent = `ERROR // ${err.message}`;
  } finally {
    submitBtn.disabled = false;
  }
});

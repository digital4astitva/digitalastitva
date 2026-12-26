/* ==========================================================================
   DIGITAL ASTITVA — Interactive Scripts
   Systematic Light/Dark Mode · Typed.js · VanillaTilt · Countdown · Modals
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Systematic Light / Dark Theme (Follows OS + Manual Toggle)
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const THEME_KEY = "digital-astitva-theme";
  const mediaDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function applyTheme(theme, persist) {
    const resolved = theme === "dark" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", resolved);

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, resolved);
      } catch (_) {}
    }

    if (typeof window.initAstitvaParticles === "function") {
      window.initAstitvaParticles(resolved);
    }
  }

  // Follow OS theme changes automatically if user hasn't manually overridden
  if (mediaDark && typeof mediaDark.addEventListener === "function") {
    mediaDark.addEventListener("change", (e) => {
      let saved = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch (_) {}
      if (!saved) {
        applyTheme(e.matches ? "dark" : "light", false);
      }
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next, true);
      showToast(next === "dark" ? "Dark Mode enabled" : "Light Mode enabled");
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Menu Toggle & Scrollspy
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById("menu");
  const navbar = document.querySelector("header .navbar");
  const scrollTopBtn = document.getElementById("scroll-top");
  const navLinks = Array.from(document.querySelectorAll("header .navbar ul li a"));
  const sections = Array.from(document.querySelectorAll("section[id]"));

  function closeMenu() {
    if (!menuBtn || !navbar) return;
    menuBtn.classList.remove("fa-xmark");
    menuBtn.classList.add("fa-bars");
    menuBtn.setAttribute("aria-expanded", "false");
    navbar.classList.remove("nav-toggle");
  }

  if (menuBtn && navbar) {
    menuBtn.addEventListener("click", () => {
      const open = navbar.classList.toggle("nav-toggle");
      menuBtn.classList.toggle("fa-bars", !open);
      menuBtn.classList.toggle("fa-xmark", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  function onScroll() {
    closeMenu();
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("active", window.scrollY > 120);
    }

    const scrollMark = window.scrollY + 210;
    let activeId = "home";
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollMark) {
        activeId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     3. Tab Title Visibility Polish
     ------------------------------------------------------------------------ */
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      document.title = "Digital Astitva | Websites, CMS & RMS Studio";
    } else {
      document.title = "Digital Astitva — Come Back Soon!";
    }
  });

  /* ------------------------------------------------------------------------
     4. Typed.js Hero Typing Animation
     ------------------------------------------------------------------------ */
  if (typeof Typed === "function" && document.querySelector(".typing-text")) {
    new Typed(".typing-text", {
      strings: [
        "Custom Websites",
        "CMS Platforms",
        "RMS Solutions",
        "Full-Stack Web Apps",
        "Digital Brand Experiences",
      ],
      loop: true,
      typeSpeed: 55,
      backSpeed: 28,
      backDelay: 900,
    });
  }

  /* ------------------------------------------------------------------------
     5. VanillaTilt 3D Hover Effect
     ------------------------------------------------------------------------ */
  if (typeof VanillaTilt !== "undefined") {
    VanillaTilt.init(document.querySelectorAll(".tilt"), {
      max: 10,
      speed: 400,
      glare: false,
    });
  }

  /* ------------------------------------------------------------------------
     6. ScrollReveal Smooth Entrances
     ------------------------------------------------------------------------ */
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion && typeof ScrollReveal === "function") {
    const sr = ScrollReveal({
      origin: "bottom",
      distance: "32px",
      duration: 650,
      reset: false,
      mobile: true,
    });

    sr.reveal(".home .content", { delay: 100 });
    sr.reveal(".home .image", { delay: 200 });
    sr.reveal(".about .row .image", { delay: 120 });
    sr.reveal(".about .row .content", { delay: 180 });
    sr.reveal(".skills .bar", { interval: 55 });
    sr.reveal(".founders .founder-card", { interval: 90 });
    sr.reveal(".work .project-card", { interval: 130 });
    sr.reveal(".experience .container", { interval: 110 });
    sr.reveal(".contact .container", { delay: 110 });
  }

  /* ------------------------------------------------------------------------
     7. Restora Live January 1 Launch Countdown
     ------------------------------------------------------------------------ */
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");
  const cdYear = document.getElementById("countdown-year");

  function getNextJanuaryFirst() {
    const now = new Date();
    const targetYear =
      now.getMonth() === 0 && now.getDate() === 1 ? now.getFullYear() : now.getFullYear() + 1;
    return new Date(targetYear, 0, 1, 0, 0, 0);
  }

  const targetDate = getNextJanuaryFirst();
  if (cdYear) {
    cdYear.textContent = `JAN 01, ${targetDate.getFullYear()}`;
  }

  function pad2(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function tickCountdown() {
    if (!cdDays || !cdHours || !cdMins || !cdSecs) return;
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) {
      cdDays.textContent = "00";
      cdHours.textContent = "00";
      cdMins.textContent = "00";
      cdSecs.textContent = "00";
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    cdDays.textContent = pad2(Math.floor(totalSec / 86400));
    cdHours.textContent = pad2(Math.floor((totalSec % 86400) / 3600));
    cdMins.textContent = pad2(Math.floor((totalSec % 3600) / 60));
    cdSecs.textContent = pad2(totalSec % 60);
  }

  tickCountdown();
  setInterval(tickCountdown, 1000);

  /* ------------------------------------------------------------------------
     8. Founder Profiles Modal (Exact 4 Founder Roles & Skills)
     ------------------------------------------------------------------------ */
  const founderData = {
    sushant: {
      name: "Sushant Basnet",
      role: "UI/UX & Creative Director",
      image: "./assets/images/sushant-basnet.jpg",
      imgPos: "50% 35%",
      bio: "Sushant Basnet leads design direction and creative production at Digital Astitva — bridging UI/UX design, full-stack web development, graphic design, motion graphics & animation, visual artistry, and video editing into cohesive digital experiences.",
      highlights: [
        "UI/UX Design & Digital Experience Design crafted for clarity and user flow.",
        "Frontend & Backend Development bringing visual systems smoothly into production.",
        "Graphic Design, Motion Graphics & Animation, Video Editing, and Visual Artistry.",
        "Social Media direction aligning brand visuals across every digital touchpoint.",
      ],
      tags: [
        "UI/UX Design",
        "Frontend & Backend Development",
        "Graphic Design",
        "Motion Graphics & Animation",
        "Visual Artist",
        "Digital Experience Design",
        "Video Editor",
      ],
    },
    sankalpa: {
      name: "Sankalpa Baral",
      role: "Lead Software Engineer",
      image: "./assets/images/sankalpa-hacker-workshop.jpg",
      portraitImage: "./assets/images/sankalpa-baral-portrait.jpg",
      imgPos: "50% 26%",
      caption:
        "<strong>Security Workshop Speaker</strong> — Sankalpa Baral sharing practical web security and vulnerability insights.",
      bio: "Sankalpa Baral leads full-stack software engineering, quality assurance, application testing, and system optimization at Digital Astitva — alongside specialized expertise in cybersecurity research and bug bounty hunting.",
      highlights: [
        "Full-Stack Development & Software Engineering for scalable websites, CMS, and RMS.",
        "Quality Assurance, Application Testing, and systematic technical problem solving.",
        "System Optimization ensuring reliable, high-speed production performance.",
        "Cybersecurity & Bug Bounty specialist with workshop speaking experience.",
      ],
      tags: [
        "Full-Stack Development",
        "Software Engineering",
        "Quality Assurance",
        "Application Testing",
        "System Optimization",
        "Technical Problem Solving",
        "Cybersecurity & Bug Bounty",
      ],
    },
    prayas: {
      name: "Prayas Regmi",
      role: "Project & Technology Manager",
      image: "./assets/images/prayas-regmi.jpg",
      imgPos: "50% 18%",
      bio: "Prayas Regmi drives backend engineering, system architecture, API integration, and project management at Digital Astitva — keeping technical planning sharp and client relations transparent from start to launch.",
      highlights: [
        "Backend Development, API Integration, and scalable System Architecture.",
        "Project Management & Technical Planning keeping every deliverable on schedule.",
        "Client Relations lead guiding smooth discovery, milestones, and launch coordination.",
      ],
      tags: [
        "Backend Development",
        "Project Management",
        "API Integration",
        "System Architecture",
        "Client Relations",
        "Technical Planning",
      ],
    },
    sanskar: {
      name: "Sanskar Ghimire",
      role: "Frontend & Digital Media Lead",
      image: "./assets/images/sanskar-ghimire.jpg",
      imgPos: "50% 22%",
      bio: "Sanskar Ghimire leads responsive frontend development, social media strategy, digital marketing, and content management — while keeping client communication responsive and effortless.",
      highlights: [
        "Frontend Development & Responsive Web Design built for smooth mobile and desktop viewing.",
        "Social Media Strategy, Digital Marketing, and structured Content Management.",
        "Client Communication lead keeping feedback loops and client onboarding seamless.",
      ],
      tags: [
        "Frontend Development",
        "Social Media Strategy",
        "Digital Marketing",
        "Client Communication",
        "Responsive Web Design",
        "Content Management",
      ],
    },
  };

  const modal = document.getElementById("founder-modal");
  const modalImg = document.getElementById("modal-img");
  const modalCaption = document.getElementById("modal-caption");
  const modalName = document.getElementById("modal-name");
  const modalRole = document.getElementById("modal-role");
  const modalBio = document.getElementById("modal-bio");
  const modalList = document.getElementById("modal-list");
  const modalTags = document.getElementById("modal-tags");
  const photoSwitch = document.getElementById("modal-photo-switch");
  const btnWorkshop = document.getElementById("btn-show-workshop");
  const btnPortrait = document.getElementById("btn-show-portrait");

  function openModal(key) {
    const f = founderData[key];
    if (!f || !modal) return;

    modalImg.src = f.image;
    modalImg.alt = `${f.name} — Founder, ${f.role}`;
    modalImg.style.objectPosition = f.imgPos;

    if (f.caption) {
      modalCaption.innerHTML = f.caption;
      modalCaption.classList.add("has-caption");
    } else {
      modalCaption.innerHTML = "";
      modalCaption.classList.remove("has-caption");
    }

    if (f.portraitImage) {
      photoSwitch.classList.add("is-visible");
      btnWorkshop.classList.add("is-active");
      btnPortrait.classList.remove("is-active");
    } else {
      photoSwitch.classList.remove("is-visible");
    }

    modalName.textContent = f.name;
    modalRole.textContent = f.role;
    modalBio.textContent = f.bio;
    modalList.innerHTML = f.highlights
      .map((item) => `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>${item}</span></li>`)
      .join("");
    modalTags.innerHTML = f.tags.map((t) => `<span>${t}</span>`).join("");

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (btnWorkshop && btnPortrait) {
    btnWorkshop.addEventListener("click", () => {
      modalImg.src = founderData.sankalpa.image;
      modalImg.style.objectPosition = "50% 26%";
      modalCaption.innerHTML = founderData.sankalpa.caption;
      modalCaption.classList.add("has-caption");
      btnWorkshop.classList.add("is-active");
      btnPortrait.classList.remove("is-active");
    });

    btnPortrait.addEventListener("click", () => {
      modalImg.src = founderData.sankalpa.portraitImage;
      modalImg.style.objectPosition = "50% 22%";
      modalCaption.classList.remove("has-caption");
      btnPortrait.classList.add("is-active");
      btnWorkshop.classList.remove("is-active");
    });
  }

  document.querySelectorAll("[data-open-founder]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-open-founder")));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeMenu();
    }
  });

  /* ------------------------------------------------------------------------
     9. Contact Form (WhatsApp & Gmail Dispatch + Prefill Links)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-prefill]").forEach((link) => {
    link.addEventListener("click", () => {
      const msgBox = document.getElementById("contact-message");
      const text = link.getAttribute("data-prefill");
      if (msgBox && text && !msgBox.value.trim()) {
        msgBox.value = `Hi Digital Astitva, I'm interested in: ${text}.`;
      }
    });
  });

  const contactForm = document.getElementById("contact-form");
  const waSubmitBtn = document.getElementById("wa-submit-btn");

  function collectForm() {
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const phone = document.getElementById("contact-phone").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !message) {
      showToast("Please enter your name and message first.");
      return null;
    }
    return { name, email, phone, message };
  }

  if (waSubmitBtn) {
    waSubmitBtn.addEventListener("click", () => {
      const data = collectForm();
      if (!data) return;
      const text = [
        "Hello Digital Astitva!",
        `Name: ${data.name}`,
        data.email ? `Email: ${data.email}` : "",
        data.phone ? `Phone: ${data.phone}` : "",
        `Message: ${data.message}`,
      ]
        .filter(Boolean)
        .join("\n");
      window.open(`https://wa.me/9779801757204?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
      showToast("Opening WhatsApp for +977 9801757204...");
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = collectForm();
      if (!data) return;
      const subject = `Digital Astitva Inquiry from ${data.name}`;
      const body = [
        "Hello Digital Astitva Team,",
        "",
        `Name: ${data.name}`,
        data.email ? `Email: ${data.email}` : "",
        data.phone ? `Phone: ${data.phone}` : "",
        "",
        "Message:",
        data.message,
      ]
        .filter((line) => line !== undefined)
        .join("\n");
      window.location.href = `mailto:digitalastitva.np@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast("Opening Gmail to digitalastitva.np@gmail.com...");
    });
  }

  /* ------------------------------------------------------------------------
     10. Toast & Footer Year
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimeout = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove("is-visible"), 3000);
  }

  const footerYear = document.getElementById("footer-year");
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }
})();

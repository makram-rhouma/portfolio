"use strict";

/* ==========================================================
   Helpers & global state
========================================================== */

const body = document.body;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const i18n = window.i18n;

body.classList.add("js-ready");

const t = (key, fallback) => (i18n ? i18n.t(key, fallback) : fallback || key);

const rafThrottle = (fn) => {
  let frame = null;
  return (...args) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      fn(...args);
    });
  };
};

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/* ==========================================================
   Navigation
========================================================== */

const pages = Array.from(document.querySelectorAll("[data-page]"));
const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
const navbarLinks = Array.from(document.querySelectorAll(".navbar-link"));
const navbarList = document.querySelector(".navbar-list");
const navIndicator = document.querySelector(".nav-indicator");
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

function moveNavIndicator() {
  if (!navIndicator || !navbarList) return;
  const active = navbarList.querySelector(".navbar-link.active");
  if (!active) return;

  navIndicator.style.width = `${active.offsetWidth}px`;
  navIndicator.style.height = `${active.offsetHeight}px`;
  navIndicator.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
}

function closeSidebar() {
  if (!sidebar) return;
  sidebar.classList.remove("active");
  if (sidebarBtn) sidebarBtn.setAttribute("aria-expanded", "false");
  if (i18n) i18n.syncSidebarLabel();
}

function activatePage(target, options) {
  const config = options || {};
  const page = pages.find((item) => item.dataset.page === target);
  if (!page) return;

  pages.forEach((item) => item.classList.toggle("active", item === page));

  navbarLinks.forEach((link) => {
    const active = link.dataset.target === target;
    link.classList.toggle("active", active);
    if (active) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  moveNavIndicator();
  closeSidebar();

  if (config.scroll !== false) {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  window.setTimeout(revealInView, 140);
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => activatePage(link.dataset.target));
});

if (sidebarBtn) {
  sidebarBtn.addEventListener("click", () => {
    if (!sidebar) return;
    sidebar.classList.toggle("active");
    sidebarBtn.setAttribute("aria-expanded", String(sidebar.classList.contains("active")));
    if (i18n) i18n.syncSidebarLabel();
  });
}

/* ==========================================================
   Reveal on scroll
========================================================== */

const revealElements = Array.from(document.querySelectorAll("[data-reveal]"));
let revealObserver = null;

function revealInView() {
  if (!revealObserver) return;
  const limit = window.innerHeight * 0.94;
  revealElements.forEach((element) => {
    if (element.classList.contains("is-revealed")) return;
    const rect = element.getBoundingClientRect();
    if (rect.top < limit && rect.bottom > -40) {
      element.classList.add("is-revealed");
      revealObserver.unobserve(element);
    }
  });
}

if ("IntersectionObserver" in window && !reduceMotion) {
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -36px 0px" }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-revealed"));
}

/* ==========================================================
   Counters
========================================================== */

const counters = Array.from(document.querySelectorAll("[data-counter]"));

function animateCounter(element) {
  if (element.dataset.counted === "true") return;
  element.dataset.counted = "true";

  const target = Number(element.dataset.counter) || 0;
  if (reduceMotion) {
    element.textContent = String(target);
    return;
  }

  const duration = 1500;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = String(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((counter) => counterObserver.observe(counter));
} else {
  counters.forEach(animateCounter);
}

/* ==========================================================
   Typing roles
========================================================== */

const typingElement = document.querySelector("[data-typing]");
const ROLES = {
  en: ["Full Stack Developer", "DevOps Engineer", "Flutter Developer", "UI/UX Designer"],
  fr: ["Développeur Full Stack", "Ingénieur DevOps", "Développeur Flutter", "Designer UI/UX"],
  de: ["Full-Stack-Entwickler", "DevOps-Engineer", "Flutter-Entwickler", "UI/UX-Designer"]
};

let typingTimer = null;

function stopTyping() {
  if (typingTimer) {
    clearTimeout(typingTimer);
    typingTimer = null;
  }
}

function startTyping() {
  if (!typingElement) return;
  stopTyping();

  const lang = i18n ? i18n.getLanguage() : "en";
  const roles = ROLES[lang] || ROLES.en;

  if (reduceMotion) {
    typingElement.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const role = roles[roleIndex % roles.length];

    if (!deleting) {
      charIndex += 1;
      typingElement.textContent = role.slice(0, charIndex);
      if (charIndex >= role.length) {
        deleting = true;
        typingTimer = window.setTimeout(tick, 1900);
        return;
      }
      typingTimer = window.setTimeout(tick, 68);
      return;
    }

    charIndex -= 1;
    typingElement.textContent = role.slice(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingTimer = window.setTimeout(tick, 320);
      return;
    }
    typingTimer = window.setTimeout(tick, 32);
  };

  tick();
}

startTyping();

/* ==========================================================
   Pointer effects
========================================================== */

const cursorGlow = document.querySelector("[data-cursor-glow]");
let glowTargetX = 0;
let glowTargetY = 0;
let glowX = 0;
let glowY = 0;
let glowFrame = null;

function animateGlow() {
  glowX += (glowTargetX - glowX) * 0.16;
  glowY += (glowTargetY - glowY) * 0.16;

  if (cursorGlow) {
    cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
  }

  if (Math.abs(glowTargetX - glowX) > 0.5 || Math.abs(glowTargetY - glowY) > 0.5) {
    glowFrame = requestAnimationFrame(animateGlow);
  } else {
    glowFrame = null;
  }
}

document.addEventListener(
  "pointermove",
  (event) => {
    body.classList.add("has-pointer");

    glowTargetX = event.clientX;
    glowTargetY = event.clientY;
    if (cursorGlow && !glowFrame && !reduceMotion) {
      glowFrame = requestAnimationFrame(animateGlow);
    }

    const card = event.target.closest(".spotlight");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  },
  { passive: true }
);

/* ==========================================================
   Scroll progress, back to top, clock, year
========================================================== */

const scrollProgress = document.querySelector("[data-scroll-progress]");
const backTopButtons = Array.from(document.querySelectorAll("[data-back-top]"));
const backTopFab = document.querySelector(".back-top-fab");

const onScroll = rafThrottle(() => {
  const top = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(top / max, 1) : 0;

  if (scrollProgress) scrollProgress.style.transform = `scaleX(${ratio})`;
  if (backTopFab) backTopFab.classList.toggle("show", top > 520);
});

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

backTopButtons.forEach((button) => {
  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
});

function updateClock() {
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Africa/Tunis"
  }).format(new Date());

  document.querySelectorAll("[data-local-time]").forEach((element) => {
    element.textContent = time;
  });
}

updateClock();
window.setInterval(updateClock, 30000);

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

/* ==========================================================
   Portfolio filtering
========================================================== */

const filterButtons = Array.from(document.querySelectorAll("[data-filter-btn]"));
const filterItems = Array.from(document.querySelectorAll("[data-filter-item]"));
const selectItems = Array.from(document.querySelectorAll("[data-select-item]"));
const filterSelect = document.querySelector("[data-filter-select]");
const selectList = document.querySelector(".select-list");
const selectValue = document.querySelector("[data-select-value]");
let currentFilter = "all";

function closeFilterSelect() {
  if (!selectList || !filterSelect) return;
  selectList.classList.remove("active");
  filterSelect.classList.remove("active");
  filterSelect.setAttribute("aria-expanded", "false");
}

function updateSelectValue(category) {
  if (!selectValue) return;
  const source = filterButtons.find((button) => button.dataset.filter === category) || filterButtons[0];
  if (source) selectValue.textContent = source.textContent.trim();
}

function applyFilter(category) {
  currentFilter = category || "all";

  filterItems.forEach((item) => {
    const visible = currentFilter === "all" || item.dataset.category === currentFilter;
    item.classList.toggle("is-hidden", !visible);
  });

  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });

  selectItems.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });

  updateSelectValue(currentFilter);
  closeFilterSelect();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

selectItems.forEach((button) => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

if (filterSelect && selectList) {
  filterSelect.addEventListener("click", (event) => {
    event.stopPropagation();
    const active = selectList.classList.toggle("active");
    filterSelect.classList.toggle("active", active);
    filterSelect.setAttribute("aria-expanded", String(active));
  });

  document.addEventListener("click", (event) => {
    if (!selectList.contains(event.target) && !filterSelect.contains(event.target)) {
      closeFilterSelect();
    }
  });
}

applyFilter("all");

/* ==========================================================
   Projects data & modal
========================================================== */

const PROJECT_DATA = {
  taktak: {
    year: "2026",
    stack: ["Angular 17", "Spring Boot 3.5", "PostgreSQL", "Stripe", "Docker", "Vault"],
    cover: "cover--taktak",
    mono: "T",
    sub: "Delivery OS"
  },
  "cv-studio": {
    year: "2026",
    stack: ["Python", "FastAPI", "Gemini", "OCR", "PostgreSQL", "Puppeteer"],
    cover: "cover--ai",
    mono: "AI",
    sub: "CV Studio"
  },
  "beekids-web": {
    year: "2024",
    image: "./assets/images/beekids-web.webp",
    stack: ["Angular 17", "NgRx", "Spring Boot", "LiveKit", "Kafka", "Docker"]
  },
  "beekids-mobile": {
    year: "2024",
    image: "./assets/images/project-2.png",
    stack: ["Flutter", "Dart", "Firebase", "LiveKit", "MVVM"]
  },
  "beehive-lodge": {
    year: "2025",
    image: "./assets/images/project-4.png",
    stack: ["Flutter", "Firebase", "MVVM", "Google Play"]
  },
  stockhive: {
    year: "2025",
    image: "./assets/images/StockHive.webp",
    stack: ["Flutter", "WebSocket", "Docker", "MVVM"]
  },
  dsms: {
    year: "2024",
    image: "./assets/images/DSMS.webp",
    stack: ["Angular", "NgRx", "Jasmine", "TypeScript"]
  },
  "find-me": {
    year: "2024",
    stack: ["Angular", "Spring Boot", "AI/ML", "NgRx"],
    cover: "cover--findme",
    mono: "FM",
    sub: "AI recruitment"
  },
  "beekids-design": {
    year: "2024",
    image: "./assets/images/BeekidsAdmin.webp",
    stack: ["Figma", "Design system", "UI/UX"]
  },
  "beehive-lodge-ui": {
    year: "2025",
    image: "./assets/images/BeehiveLodge.webp",
    stack: ["Figma", "Mobile UI", "Prototype"]
  },
  "beekids-mobile-ui": {
    year: "2024",
    image: "./assets/images/beekids-mobile-ui.webp",
    stack: ["Figma", "Mobile UI", "UI/UX"]
  }
};

const projectModal = document.querySelector("[data-project-modal]");
const projectOverlay = document.querySelector("[data-project-overlay]");
const projectClose = document.querySelector("[data-project-close]");
const projectModalImg = document.querySelector("[data-project-img]");
const projectModalCover = document.querySelector("[data-project-cover]");
const projectCoverMono = document.querySelector("[data-project-cover-mono]");
const projectCoverSub = document.querySelector("[data-project-cover-sub]");
const projectTitleEl = document.querySelector("[data-project-title]");
const projectCategoryEl = document.querySelector("[data-project-category]");
const projectYearEl = document.querySelector("[data-project-year]");
const projectDescEl = document.querySelector("[data-project-description]");
const projectHighlightsEl = document.querySelector("[data-project-highlights]");
const projectStackEl = document.querySelector("[data-project-stack]");
const projectLinkEl = document.querySelector("[data-project-link]");

let activeProjectId = null;
let lastFocused = null;

function renderProject(id) {
  const data = PROJECT_DATA[id];
  if (!data || !projectModal) return;

  activeProjectId = id;
  const card = document.querySelector(`[data-project-open][data-project-id="${id}"]`);
  const copy = i18n ? i18n.getValue(`projects.${id}`) : null;
  const title = card ? card.querySelector(".project-title").textContent.trim() : id;

  if (projectTitleEl) projectTitleEl.textContent = title;
  if (projectCategoryEl) {
    projectCategoryEl.textContent =
      (copy && copy.category) ||
      (card && card.querySelector(".project-category").textContent.trim()) ||
      "";
  }
  if (projectYearEl) projectYearEl.textContent = data.year || "";
  if (projectDescEl) {
    projectDescEl.textContent = (copy && copy.description) || "";
    projectDescEl.style.display = copy && copy.description ? "" : "none";
  }

  if (projectHighlightsEl) {
    const highlights = copy && Array.isArray(copy.highlights) ? copy.highlights : [];
    projectHighlightsEl.innerHTML = highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    projectHighlightsEl.style.display = highlights.length ? "" : "none";
  }

  if (projectStackEl) {
    projectStackEl.innerHTML = (data.stack || [])
      .map((item) => `<span class="chip">${escapeHtml(item)}</span>`)
      .join("");
  }

  if (projectModalImg && projectModalCover) {
    if (data.image) {
      projectModalImg.hidden = false;
      projectModalImg.src = data.image;
      projectModalImg.alt = `${title} preview`;
      projectModalCover.hidden = true;
    } else {
      projectModalImg.hidden = true;
      projectModalImg.removeAttribute("src");
      projectModalImg.alt = "";
      projectModalCover.hidden = false;
      projectModalCover.className = `project-modal-cover ${data.cover || ""}`.trim();
      if (projectCoverMono) projectCoverMono.textContent = data.mono || "";
      if (projectCoverSub) projectCoverSub.textContent = data.sub || "";
    }
  }

  if (projectLinkEl) {
    if (data.link) {
      projectLinkEl.hidden = false;
      projectLinkEl.href = data.link;
    } else {
      projectLinkEl.hidden = true;
      projectLinkEl.href = "https://github.com/makram-rhouma";
    }
  }
}

/* ==========================================================
   Modals — shared behaviour
========================================================== */

const allModalContainers = Array.from(
  document.querySelectorAll("[data-modal-container], [data-project-modal], [data-blog-modal-container]")
);

function openModal(container, focusTarget) {
  if (!container) return;
  allModalContainers.forEach((item) => item.classList.remove("active"));
  lastFocused = document.activeElement;
  container.classList.add("active");
  body.classList.add("modal-open");

  const target = focusTarget || container.querySelector(".modal-close-btn");
  if (target) {
    window.setTimeout(() => target.focus({ preventScroll: true }), 60);
  }
}

function closeModal(container) {
  if (!container) return;
  container.classList.remove("active");
  if (!allModalContainers.some((item) => item.classList.contains("active"))) {
    body.classList.remove("modal-open");
  }
  if (lastFocused && typeof lastFocused.focus === "function") {
    lastFocused.focus({ preventScroll: true });
  }
}

function closeAllModals() {
  allModalContainers.forEach((item) => item.classList.remove("active"));
  body.classList.remove("modal-open");
}

/* ==========================================================
   Testimonials modal & carousel
========================================================== */

const testimonialModal = document.querySelector("[data-modal-container]");
const testimonialOverlay = document.querySelector("[data-overlay]");
const testimonialClose = document.querySelector("[data-modal-close-btn]");
const testimonialModalImg = document.querySelector("[data-modal-img]");
const testimonialModalTitle = document.querySelector("[data-modal-title]");
const testimonialModalText = document.querySelector("[data-modal-text]");
const testimonialCards = Array.from(document.querySelectorAll("[data-testimonials-item]"));

function openTestimonial(card) {
  if (!testimonialModal) return;

  const avatar = card.querySelector("[data-testimonials-avatar]");
  const title = card.querySelector("[data-testimonials-title]");
  const text = card.querySelector("[data-testimonials-text]");

  if (testimonialModalImg && avatar) {
    testimonialModalImg.src = avatar.src;
    testimonialModalImg.alt = avatar.alt;
  }
  if (testimonialModalTitle && title) testimonialModalTitle.textContent = title.textContent;
  if (testimonialModalText && text) testimonialModalText.textContent = text.textContent;

  openModal(testimonialModal, testimonialClose);
}

testimonialCards.forEach((card) => {
  card.addEventListener("click", () => openTestimonial(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openTestimonial(card);
    }
  });
});

if (testimonialClose) testimonialClose.addEventListener("click", () => closeModal(testimonialModal));
if (testimonialOverlay) testimonialOverlay.addEventListener("click", () => closeModal(testimonialModal));

const testimonialsTrack = document.querySelector("[data-testimonials-track]");
const testimonialPrev = document.querySelector("[data-testimonial-prev]");
const testimonialNext = document.querySelector("[data-testimonial-next]");

function scrollTestimonials(direction) {
  if (!testimonialsTrack) return;
  const firstItem = testimonialsTrack.querySelector(".testimonials-item");
  const step = firstItem ? firstItem.offsetWidth + 12 : testimonialsTrack.clientWidth;
  testimonialsTrack.scrollBy({
    left: direction * step,
    behavior: reduceMotion ? "auto" : "smooth"
  });
}

if (testimonialPrev) testimonialPrev.addEventListener("click", () => scrollTestimonials(-1));
if (testimonialNext) testimonialNext.addEventListener("click", () => scrollTestimonials(1));

/* ==========================================================
   Projects modal
========================================================== */

document.querySelectorAll("[data-project-open]").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    const id = card.dataset.projectId;
    renderProject(id);
    openModal(projectModal, projectClose);
  });
});

if (projectClose) projectClose.addEventListener("click", () => closeModal(projectModal));
if (projectOverlay) projectOverlay.addEventListener("click", () => closeModal(projectModal));

/* ==========================================================
   Blog modal
========================================================== */

const blogModalContainer = document.querySelector("[data-blog-modal-container]");
const blogOverlay = document.querySelector("[data-blog-overlay]");
const blogCloseButtons = Array.from(document.querySelectorAll("[data-blog-modal-close-btn]"));
const blogCards = Array.from(document.querySelectorAll("[data-blog-item]"));

const blogModalTitle = document.querySelector("[data-blog-modal-title]");
const blogModalDate = document.querySelector("[data-blog-modal-date]");
const blogModalImg = document.querySelector("[data-blog-modal-img]");
const blogModalText = document.querySelector("[data-blog-modal-text]");
const blogModalCategory = document.querySelector("[data-blog-modal-category]");

function updateShareLinks(title) {
  const url = encodeURIComponent(window.location.href.split("#")[0]);
  const encodedTitle = encodeURIComponent(title);
  const links = {
    "[data-share-linkedin]": `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    "[data-share-twitter]": `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${url}`,
    "[data-share-facebook]": `https://www.facebook.com/sharer/sharer.php?u=${url}`
  };

  Object.entries(links).forEach(([selector, href]) => {
    const element = document.querySelector(selector);
    if (!element) return;
    element.href = href;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
  });
}

function openBlogPost(card) {
  if (!blogModalContainer) return;

  const title = card.querySelector("[data-blog-title]");
  const date = card.querySelector("[data-blog-date]");
  const image = card.querySelector("[data-blog-img]");
  const content = card.querySelector("[data-blog-content]");
  const category = card.querySelector(".blog-category");
  const titleText = title ? title.textContent.trim() : "Blog post";

  if (blogModalTitle) blogModalTitle.textContent = titleText;

  if (blogModalDate && date) {
    blogModalDate.textContent = date.textContent.trim();
    if (date.getAttribute("datetime")) {
      blogModalDate.setAttribute("datetime", date.getAttribute("datetime"));
    }
  }

  if (blogModalImg && image) {
    blogModalImg.src = image.src;
    blogModalImg.alt = image.alt;
  }

  if (blogModalText) {
    blogModalText.innerHTML = content
      ? content.innerHTML
      : "<p>Article content will load here.</p>";
  }

  if (blogModalCategory && category) {
    const extraClass = Array.from(category.classList).find(
      (name) => name !== "blog-category"
    );
    blogModalCategory.className = `modal-tag${extraClass ? ` ${extraClass}` : ""}`;
    blogModalCategory.textContent = category.textContent.trim();
  }

  updateShareLinks(titleText);
  openModal(blogModalContainer, blogCloseButtons[0]);

  const modal = blogModalContainer.querySelector(".blog-modal");
  if (modal) modal.scrollTop = 0;
}

blogCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    openBlogPost(card);
  });
});

blogCloseButtons.forEach((button) => {
  button.addEventListener("click", () => closeModal(blogModalContainer));
});

if (blogOverlay) blogOverlay.addEventListener("click", () => closeModal(blogModalContainer));

/* ==========================================================
   Escape closes everything
========================================================== */

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeAllModals();
  closeFilterSelect();
});

/* ==========================================================
   Contact form
========================================================== */

const form = document.querySelector("[data-form]");
const formBtn = document.querySelector("[data-form-btn]");
const formStatus = document.querySelector("[data-form-status]");
let formSending = false;

function setFormButtonLabel(label) {
  if (!formBtn) return;
  const span = formBtn.querySelector("[data-form-btn-text]");
  if (span) span.textContent = label;
}

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (formSending) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    formSending = true;

    if (formStatus) {
      formStatus.textContent = "";
      formStatus.classList.remove("is-success", "is-error");
    }
    if (formBtn) formBtn.disabled = true;
    setFormButtonLabel(t("contact.sending", "Sending…"));

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) throw new Error(`Request failed with ${response.status}`);

      form.reset();
      if (formStatus) {
        formStatus.textContent = t(
          "contact.success",
          "Thanks! Your message has been sent."
        );
        formStatus.classList.add("is-success");
      }
    } catch (error) {
      if (formStatus) {
        formStatus.textContent = t(
          "contact.error",
          "Something went wrong. Please try again or email me directly."
        );
        formStatus.classList.add("is-error");
      }
    } finally {
      formSending = false;
      if (formBtn) formBtn.disabled = false;
      setFormButtonLabel(t("contact.sendMessage", "Send message"));
    }
  });
}

/* ==========================================================
   Language changes
========================================================== */

document.addEventListener("languagechange", () => {
  updateSelectValue(currentFilter);
  startTyping();

  if (!formSending) setFormButtonLabel(t("contact.sendMessage", "Send message"));

  if (activeProjectId && projectModal && projectModal.classList.contains("active")) {
    renderProject(activeProjectId);
  }

  window.setTimeout(moveNavIndicator, 80);
});

/* ==========================================================
   Layout observers
========================================================== */

const onResize = rafThrottle(() => {
  moveNavIndicator();
  revealInView();
});

window.addEventListener("resize", onResize);
window.addEventListener("load", moveNavIndicator);
window.addEventListener("load", revealInView);

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(moveNavIndicator);
}

requestAnimationFrame(moveNavIndicator);

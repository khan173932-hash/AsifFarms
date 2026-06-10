/* ════════════════════════════════════════════════════════════
   ASIF FARMS — interactions
   Vanilla JS · no dependencies
   ════════════════════════════════════════════════════════════ */

"use strict";

const WHATSAPP_NUMBER = "923488255345";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ════════════ 1. LOADER ════════════ */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  // keep it on screen just long enough to enjoy, never long enough to annoy
  setTimeout(() => {
    loader.classList.add("done");
    document.body.classList.add("loaded");
    setTimeout(() => loader.remove(), 900);
  }, prefersReducedMotion ? 0 : 1400);
});

/* ════════════ 2. NAVBAR ════════════ */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

hamburger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", open);
  document.body.style.overflow = open ? "hidden" : "";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
});

/* active link highlighting while scrolling */
const sections = document.querySelectorAll("section[id]");
const linkMap = new Map(
  [...navLinks.querySelectorAll("a")].map((a) => [a.getAttribute("href").slice(1), a])
);

const sectionSpy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const link = linkMap.get(entry.target.id);
    if (!link) return;
    navLinks.querySelectorAll("a").forEach((a) => a.classList.remove("active"));
    link.classList.add("active");
  });
}, { rootMargin: "-40% 0px -55% 0px" });

sections.forEach((s) => sectionSpy.observe(s));

/* ════════════ 3. SCROLL REVEAL ════════════ */
const revealEls = document.querySelectorAll("[data-reveal]");
revealEls.forEach((el) => {
  const delay = el.dataset.delay;
  if (delay) el.style.setProperty("--d", `${delay}ms`);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

revealEls.forEach((el) => revealObserver.observe(el));

/* ════════════ 4. HERO PARALLAX (mouse + scroll) ════════════ */
const floats = document.querySelectorAll("[data-depth]");
const heroCard = document.querySelector(".hero-card");
const hero = document.getElementById("home");

if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
  let mx = 0, my = 0, raf = null;

  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - 0.5;   // -0.5 … 0.5
    my = (e.clientY - r.top) / r.height - 0.5;
    if (!raf) raf = requestAnimationFrame(applyParallax);
  });

  hero.addEventListener("mouseleave", () => {
    mx = 0; my = 0;
    if (!raf) raf = requestAnimationFrame(applyParallax);
  });

  function applyParallax() {
    raf = null;
    floats.forEach((el) => {
      const depth = parseFloat(el.dataset.depth);
      el.style.transform = `translate(${mx * depth}px, ${my * depth}px)`;
    });
    if (heroCard) {
      heroCard.style.transform =
        `rotateY(${mx * 14}deg) rotateX(${-my * 14}deg)`;
    }
  }
}

/* subtle scroll parallax on hero visuals */
if (!prefersReducedMotion) {
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        document.querySelectorAll(".blob").forEach((blob, i) => {
          blob.style.translate = `0 ${y * (0.08 + i * 0.05)}px`;
        });
      }
      ticking = false;
    });
  }, { passive: true });
}

/* ════════════ 5. 3D TILT ON VARIETY CARDS ════════════ */
if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform =
        `rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* ════════════ 6. MAGNETIC BUTTONS ════════════ */
if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ════════════ 7. ANIMATED COUNTERS ════════════ */
const counters = document.querySelectorAll("[data-count]");

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    animateCount(entry.target);
    counterObserver.unobserve(entry.target);
  });
}, { threshold: 0.6 });

counters.forEach((c) => counterObserver.observe(c));

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1800;
  const start = performance.now();

  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 4); // ease-out-quart
    el.textContent = Math.round(target * eased).toLocaleString();
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ════════════ 8. VARIETY CARD EXPANDABLE DETAILS ════════════ */
document.querySelectorAll(".vc-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const details = toggle.nextElementSibling;
    const open = details.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.firstChild.textContent = open ? "Hide notes " : "Tasting notes ";
  });
});

/* ════════════ 9. GALLERY LIGHTBOX ════════════ */
const galleryItems = [...document.querySelectorAll(".g-item")];
const lightbox = document.getElementById("lightbox");
const lbStage = document.getElementById("lbStage");
const lbCaption = document.getElementById("lbCaption");
let lbIndex = 0;

galleryItems.forEach((item, i) => {
  item.addEventListener("click", () => openLightbox(i));
});

function openLightbox(i) {
  lbIndex = i;
  renderLightbox();
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

function renderLightbox() {
  const item = galleryItems[lbIndex];
  lbStage.className = "lb-stage " + ([...item.classList].find((c) => c.startsWith("grad-")) || "");
  lbStage.innerHTML = "";
  const img = item.querySelector("img");
  if (img && !img.hidden) {
    const clone = img.cloneNode();
    clone.loading = "eager";
    lbStage.appendChild(clone);
  }
  lbCaption.textContent = item.dataset.caption || "";
}

/* if a photo fails to load (e.g. offline), fall back to the gradient tile */
document.querySelectorAll(".g-item img").forEach((img) => {
  img.addEventListener("error", () => { img.hidden = true; });
});

function stepLightbox(dir) {
  lbIndex = (lbIndex + dir + galleryItems.length) % galleryItems.length;
  renderLightbox();
}

document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

/* ════════════ 10. TESTIMONIAL SLIDER ════════════ */
const track = document.getElementById("sliderTrack");
const slides = track.children.length;
const dotsWrap = document.getElementById("sliderDots");
let slideIndex = 0;
let autoTimer = null;

for (let i = 0; i < slides; i++) {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
  dot.addEventListener("click", () => goToSlide(i, true));
  dotsWrap.appendChild(dot);
}
const dots = [...dotsWrap.children];

function goToSlide(i, manual = false) {
  slideIndex = (i + slides) % slides;
  track.style.transform = `translateX(-${slideIndex * 100}%)`;
  dots.forEach((d, j) => d.classList.toggle("active", j === slideIndex));
  if (manual) restartAuto();
}

function restartAuto() {
  clearInterval(autoTimer);
  if (!prefersReducedMotion) {
    autoTimer = setInterval(() => goToSlide(slideIndex + 1), 5500);
  }
}

goToSlide(0);
restartAuto();

/* drag / swipe support */
let dragStartX = null;
let dragging = false;

track.addEventListener("pointerdown", (e) => {
  dragStartX = e.clientX;
  dragging = true;
  track.classList.add("dragging");
  clearInterval(autoTimer);
});

window.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  const dx = e.clientX - dragStartX;
  track.style.transform =
    `translateX(calc(-${slideIndex * 100}% + ${dx}px))`;
});

window.addEventListener("pointerup", (e) => {
  if (!dragging) return;
  dragging = false;
  track.classList.remove("dragging");
  const dx = e.clientX - dragStartX;
  if (Math.abs(dx) > 60) {
    goToSlide(slideIndex + (dx < 0 ? 1 : -1));
  } else {
    goToSlide(slideIndex);
  }
  restartAuto();
});

/* pause autoplay when slider is off-screen */
const sliderVisibility = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) restartAuto();
    else clearInterval(autoTimer);
  });
}, { threshold: 0.2 });
sliderVisibility.observe(document.getElementById("slider"));

/* ════════════ 11. ORDER FORM → WHATSAPP ════════════ */
const form = document.getElementById("orderForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const variety = form.variety.value;
  const qty = form.qty.value || "1";
  const message = form.message.value.trim();

  form.fName?.classList?.remove("invalid");
  let valid = true;

  if (name.length < 2) {
    markInvalid(form.name);
    valid = false;
  }
  if (phone.replace(/\D/g, "").length < 10) {
    markInvalid(form.phone);
    valid = false;
  }

  if (!valid) {
    note.textContent = "Please add your name and a valid phone number.";
    note.classList.add("error");
    return;
  }

  const text =
    `🥭 *New Order — Asif Farms*\n\n` +
    `*Name:* ${name}\n` +
    `*Phone:* ${phone}\n` +
    `*Variety:* ${variety}\n` +
    `*Quantity:* ${qty} dozen\n` +
    (message ? `*Note:* ${message}\n` : "") +
    `\nPlease confirm availability and delivery. Thank you!`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
    "_blank",
    "noopener"
  );

  note.classList.remove("error");
  note.textContent = "Opening WhatsApp… we'll confirm your order within the hour 🥭";
  form.reset();
});

function markInvalid(input) {
  input.classList.add("invalid");
  input.addEventListener("input", () => input.classList.remove("invalid"), { once: true });
}

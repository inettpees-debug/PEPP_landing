/* =========================================================
   PEPP Landing — interactions
   - Mobile nav toggle
   - Scroll-reveal (IntersectionObserver, reduced-motion aware)
   - Waitlist form: client-side validation + async submit to MailerLite
   - Footer year
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var mobileNav = document.getElementById("mobile-nav");

  function setMobileNav(open) {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    mobileNav.hidden = !open;
    if (open) mobileNav.setAttribute("data-open", "true");
    else mobileNav.removeAttribute("data-open");
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMobileNav(!isOpen);
    });

    // Close drawer when any link inside it is clicked
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMobileNav(false); });
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMobileNav(false);
    });

    // Reset drawer state when resizing up to desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 880) setMobileNav(false);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Waitlist form ---------- */
  // Das Formular wird jetzt vollständig von MailerLite gerendert
  // (<div class="ml-embedded" data-form="…">) und über das Universal-JS
  // im <head> verarbeitet. Validierung, Submit, Success-State und
  // Auto-Reply laufen dort. Hier gibt es daher keinen eigenen Handler mehr.
})();

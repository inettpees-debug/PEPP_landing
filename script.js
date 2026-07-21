/* =========================================================
   PEPP Landing — interactions
   - Mobile nav toggle
   - Scroll-reveal (IntersectionObserver, reduced-motion aware)
   - Waitlist form: client-side validation + async submit to Formspree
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
  var form = document.getElementById("waitlist-form");
  var successPanel = document.getElementById("form-success");

  function showError(fieldId, message) {
    var errEl = document.querySelector('[data-error-for="' + fieldId + '"]');
    var input = document.getElementById(fieldId);
    if (errEl) errEl.textContent = message;
    if (input) {
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
  }

  function clearErrors() {
    document.querySelectorAll(".field-error").forEach(function (el) { el.textContent = ""; });
    document.querySelectorAll("[aria-invalid]").forEach(function (el) {
      el.removeAttribute("aria-invalid");
    });
  }

  function isEmail(value) {
    // simple but sufficient RFC-ish check
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function validate(data) {
    var ok = true;
    clearErrors();

    if (!data.name || data.name.trim().length < 2) {
      showError("wl-name", "Bitte gib Deinen Namen ein.");
      ok = false;
    }
    if (!data.email || !isEmail(data.email)) {
      showError("wl-email", "Bitte gib eine gültige E-Mail-Adresse ein.");
      ok = false;
    }
    if (!data.consent) {
      showError("wl-consent", "Bitte stimme der Datenschutzerklärung zu.");
      ok = false;
    }
    return ok;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = {
        name: (form.elements["name"] || {}).value || "",
        email: (form.elements["email"] || {}).value || "",
        geschaeft: (form.elements["geschaeft"] || {}).value || "",
        notiz: (form.elements["notiz"] || {}).value || "",
        consent: (form.elements["consent"] || {}).checked || false
      };

      if (!validate(data)) {
        // focus first invalid field
        var firstInvalid = form.querySelector("[aria-invalid='true']");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var action = form.getAttribute("action") || "";
      var isPlaceholder = action.indexOf("DEINE_FORM_ID") !== -1;

      var submitBtn = form.querySelector('button[type="submit"]');
      var originalLabel = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = "Senden …";
      }

      // No endpoint configured yet — simulate success locally so the
      // UX is testable before the user wires up Formspree.
      if (isPlaceholder) {
        window.setTimeout(function () {
          console.warn(
            "[PEPP] Form action ist noch ein Platzhalter ('DEINE_FORM_ID').\n" +
            "Ersetze sie durch deine Formspree- oder Tally-Endpoint-URL, siehe README.md."
          );
          showSuccess();
        }, 600);
        return;
      }

      // Real submit (Formspree expects application/json or form-encoded)
      fetch(action, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(form)
      })
        .then(function (resp) {
          if (resp.ok) {
            showSuccess();
          } else {
            throw new Error("Server antwortete mit " + resp.status);
          }
        })
        .catch(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalLabel;
          }
          alert(
            "Da ist leider etwas schiefgelaufen. Bitte schreib mir direkt " +
            "eine E-Mail. Ich kümmere mich darum!"
          );
        });
    });

    function showSuccess() {
      form.style.display = "none";
      if (successPanel) successPanel.hidden = false;
      successPanel.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
    }

    // Clear a field's error as the user corrects it
    ["wl-name", "wl-email", "wl-consent"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var evt = el.type === "checkbox" ? "change" : "input";
      el.addEventListener(evt, function () { showError(id, ""); });
    });
  }
})();

/* ==========================================================================
   Alex Morgan - Portfolio JavaScript
   ========================================================================== */

(function () {
  "use strict";

  /* ----------------------------------------------------------------------
     1. Active Navigation Highlight
     ---------------------------------------------------------------------- */
  function highlightActiveNav() {
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {
      const linkHref = (link.getAttribute("href") || "").split("/").pop();
      if (linkHref === currentPath) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* ----------------------------------------------------------------------
     2. Sticky Navigation Shadow on Scroll
     ---------------------------------------------------------------------- */
  function initScrollShadow() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    const update = () => {
      if (window.scrollY > 8) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ----------------------------------------------------------------------
     3. Mobile Navigation Toggle
     ---------------------------------------------------------------------- */
  function initMobileMenu() {
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.querySelector(".nav-menu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      toggle.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when clicking a nav link (mobile UX)
    menu.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) {
        menu.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ----------------------------------------------------------------------
     4. Scroll-based Fade-in Animations
     ---------------------------------------------------------------------- */
  function initFadeIn() {
    const elements = document.querySelectorAll(".fade-in");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ----------------------------------------------------------------------
     5. Contact Form Validation & Submission
     ---------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const status = form.querySelector(".form-status");
    const fields = {
      name: form.querySelector("#name"),
      email: form.querySelector("#email"),
      subject: form.querySelector("#subject"),
      message: form.querySelector("#message"),
    };
    const errors = {
      name: form.querySelector("#name-error"),
      email: form.querySelector("#email-error"),
      subject: form.querySelector("#subject-error"),
      message: form.querySelector("#message-error"),
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setFieldError(field, errorEl, message) {
      if (message) {
        field.classList.add("error");
        errorEl.textContent = message;
      } else {
        field.classList.remove("error");
        errorEl.textContent = "";
      }
    }

    function validateField(name) {
      const value = fields[name].value.trim();
      let message = "";

      if (!value) {
        message = "This field is required.";
      } else if (name === "email" && !emailRegex.test(value)) {
        message = "Please enter a valid email address.";
      } else if (name === "name" && value.length < 2) {
        message = "Name must be at least 2 characters.";
      } else if (name === "message" && value.length < 10) {
        message = "Message must be at least 10 characters.";
      } else if (name === "subject" && value.length < 3) {
        message = "Subject must be at least 3 characters.";
      }

      setFieldError(fields[name], errors[name], message);
      return !message;
    }

    function validateAll() {
      let allValid = true;
      Object.keys(fields).forEach((name) => {
        if (!validateField(name)) allValid = false;
      });
      return allValid;
    }

    // Live validation on blur and clear errors on input
    Object.keys(fields).forEach((name) => {
      const field = fields[name];
      field.addEventListener("blur", () => validateField(name));
      field.addEventListener("input", () => {
        if (field.classList.contains("error")) validateField(name);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.classList.remove("success", "error");
      status.textContent = "";

      if (!validateAll()) {
        status.classList.add("error");
        status.textContent = "Please correct the errors above and try again.";
        const firstError = form.querySelector(".error");
        if (firstError) firstError.focus();
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      // Simulate sending (no backend in static site)
      setTimeout(() => {
        status.classList.add("success");
        status.textContent =
          "Thank you, " +
          fields.name.value.trim() +
          "! Your message has been sent successfully. I'll get back to you within 24 hours.";
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }, 900);
    });
  }

  /* ----------------------------------------------------------------------
     6. Footer Year
     ---------------------------------------------------------------------- */
  function updateFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  /* ----------------------------------------------------------------------
     Init
     ---------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    highlightActiveNav();
    initScrollShadow();
    initMobileMenu();
    initFadeIn();
    initContactForm();
    updateFooterYear();
  });
})();

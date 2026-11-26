(() => {
  "use strict";

  const RECIPIENT = "mennatawfeek2001@gmail.com";

  document.documentElement.classList.add("js");

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  const navLinks = [...document.querySelectorAll(".nav__link")];

  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  navLinks.forEach((link) =>
    link.addEventListener("click", () => setMenu(false)),
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  window.matchMedia("(min-width: 821px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });

  const onScroll = () =>
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const revealEls = [...document.querySelectorAll(".reveal")];

  if ("IntersectionObserver" in window) {
    // Stagger siblings slightly for a calmer entrance
    revealEls.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) =>
        c.classList.contains("reveal"),
      );
      el.style.setProperty("--delay", `${siblings.indexOf(el) * 0.08}s`);
    });

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === `#${entry.target.id}`,
            );
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((s) => spy.observe(s));
  }

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = {
    name: (v) => (v.length < 2 ? "Please enter your name." : ""),
    email: (v) =>
      !emailPattern.test(v) ? "Please enter a valid email address." : "",
    subject: (v) => (v.length < 3 ? "Please enter a subject." : ""),
    message: (v) =>
      v.length < 10 ? "Please write a message of at least 10 characters." : "",
  };

  const validateField = (field) => {
    const error = rules[field.name](field.value.trim());
    const errorEl = document.getElementById(`${field.id}-error`);
    errorEl.textContent = error;
    field.classList.toggle("is-invalid", Boolean(error));
    field.setAttribute("aria-invalid", error ? "true" : "false");
    return !error;
  };

  const fields = [...form.querySelectorAll("input, textarea")];

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.classList.contains("is-invalid")) validateField(field);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";

    const results = fields.map(validateField);
    if (results.includes(false)) {
      fields[results.indexOf(false)].focus();
      status.textContent = "Please correct the highlighted fields.";
      return;
    }

    /*
      There is no backend or email service connected, so nothing is sent
      automatically. On valid input, the visitor's own email app opens with
      the message pre-filled; they still need to press Send there.
      To send directly from the page, connect a form service and replace this block.
    */
    const data = Object.fromEntries(
      fields.map((f) => [f.name, f.value.trim()]),
    );
    const body = `${data.message}\n\n— ${data.name} (${data.email})`;
    const href = `mailto:${RECIPIENT}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;

    status.textContent =
      "Your details look good. Your email app should open with the message ready to send. This site does not send messages on its own.";
    window.location.href = href;
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

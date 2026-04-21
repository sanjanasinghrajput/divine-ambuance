/* ============================================
   Divine Ambulance — Main Script
   ============================================ */
(function () {
  "use strict";

  /* ----- Mobile Nav ----- */
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth <= 768) {
          nav.classList.remove("open");
          navToggle.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  /* ----- Active Nav Link ----- */
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(function (link) {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });

  /* ----- Smooth Scroll ----- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const headerOffset = 84;
          const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
          window.scrollTo({ top: top, behavior: "smooth" });
        }
      }
    });
  });

  /* ----- Booking Form ----- */
  const form = document.getElementById("bookingForm");
  const note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      note.textContent = "";
      note.className = "form-note";
      const data = new FormData(form);
      const name = (data.get("name") || "").toString().trim();
      const phone = (data.get("phone") || "").toString().trim();
      const pickup = (data.get("pickup") || "").toString().trim();
      const drop = (data.get("drop") || "").toString().trim();

      if (!name || !phone || !pickup || !drop) {
        note.textContent = "⚠️ Please fill all required fields.";
        note.classList.add("error"); return;
      }
      if (!/^[0-9+\-\s]{7,}$/.test(phone)) {
        note.textContent = "⚠️ Please enter a valid phone number.";
        note.classList.add("error"); return;
      }
      note.textContent = "✅ Request received! Dispatcher will call you in 2 minutes.";
      note.classList.add("success");
      form.reset();
    });
  }

  /* ----- FAQ Accordion ----- */
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = this.closest(".faq-item");
      const answer = item.querySelector(".faq-a");
      const isOpen = this.classList.contains("open");
      // Close all
      document.querySelectorAll(".faq-q.open").forEach(function (b) {
        b.classList.remove("open");
        b.closest(".faq-item").querySelector(".faq-a").classList.remove("open");
      });
      if (!isOpen) {
        this.classList.add("open");
        answer.classList.add("open");
      }
    });
  });

  /* ----- Counter Animation ----- */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-target"), 10);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(function () {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString() + (el.getAttribute("data-suffix") || "");
    }, 16);
  }

  /* ----- Reveal on Scroll ----- */
  const revealEls = document.querySelectorAll(".card, .feature, .section-head, .reveal, .reveal-left, .stat-card");
  revealEls.forEach(function (el) {
    if (!el.classList.contains("reveal") && !el.classList.contains("reveal-left")) {
      el.classList.add("reveal");
    }
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          const counter = entry.target.querySelector("[data-target]");
          if (counter && !counter.classList.contains("counted")) {
            counter.classList.add("counted");
            animateCounter(counter);
          }
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.10 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ----- Footer Year ----- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

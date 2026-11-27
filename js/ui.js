/* UI Interactions: SSH Loader, Navbar, Live IST Clock, Carousels & Contact Form */
"use strict";

window.initPortfolioUI = function () {
  /* ==================== SSH LOADER OVERLAY ==================== */
  (function initSshLoader() {
    const loader = document.getElementById("ssh-loader");
    if (!loader) return;

    if (sessionStorage.getItem("ssh_connected") === "1") {
      loader.remove();
      return;
    }

    const lines = Array.from(loader.querySelectorAll(".ssh-line"));
    const skipBtn = document.getElementById("ssh-skip");
    let closed = false;

    function closeLoader() {
      if (closed) return;
      closed = true;
      sessionStorage.setItem("ssh_connected", "1");
      loader.classList.add("is-hidden");
      setTimeout(() => loader.remove(), 320);
    }

    lines.forEach((line, idx) => {
      setTimeout(() => line.classList.add("show"), idx * 240);
    });

    const autoTimer = setTimeout(closeLoader, lines.length * 240 + 480);

    skipBtn?.addEventListener("click", () => {
      clearTimeout(autoTimer);
      closeLoader();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        clearTimeout(autoTimer);
        closeLoader();
      }
    });
  })();

  const backTop = document.getElementById("back-top");
  window.addEventListener(
    "scroll",
    () => {
      backTop?.classList.toggle("show", window.scrollY > 500);
    },
    { passive: true },
  );

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
    hamburger.setAttribute(
      "aria-expanded",
      navLinks.classList.contains("open"),
    );
  });

  navLinks?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!hamburger?.contains(e.target) && !navLinks?.contains(e.target)) {
      hamburger?.classList.remove("open");
      navLinks?.classList.remove("open");
    }
  });

  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  // Failed project/certificate images receive a CSS placeholder instead of a broken-image icon.
  document
    .querySelectorAll(".proj-thumb img, .cert-preview img")
    .forEach((img) => {
      const markMissing = () =>
        img.parentElement?.classList.add("image-missing");
      img.addEventListener("error", markMissing, { once: true });
      if (img.complete && img.naturalWidth === 0) markMissing();
    });

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((a) => a.classList.remove("active"));
          const active = document.querySelector(
            `.nav-links a[href="#${entry.target.id}"]`,
          );
          active?.classList.add("active");
        }
      });
    },
    { rootMargin: "-50% 0px -45% 0px" },
  );

  sections.forEach((s) => navObserver.observe(s));

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Live local time (IST) in footer */
  const localTimeEl = document.getElementById("local-time");
  function updateLocalTime() {
    if (!localTimeEl) return;
    const now = new Date().toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
    });
    localTimeEl.textContent = `IST ${now}`;
  }
  updateLocalTime();
  setInterval(updateLocalTime, 30000);

  /* Subtle keyboard-symbol & ASCII emoji background watermarks */
  (function initBgSymbols() {
    const glyphs = [
      "{ }",
      "</>",
      "(>_<)",
      "^_^",
      "~/dev",
      "/* */",
      "=>",
      "0x10",
      "[::]",
      "(•_•)",
      "&&",
      "$ _",
    ];
    const spots = [
      { top: "14%", left: "4%", rot: -12, size: "2.1rem" },
      { top: "76%", right: "5%", rot: 10, size: "2.3rem" },
      { top: "24%", right: "7%", rot: -7, size: "1.7rem" },
      { bottom: "12%", left: "6%", rot: 8, size: "1.8rem" },
    ];
    let gIdx = 0;
    document.querySelectorAll("main section").forEach((sec, sIdx) => {
      for (let i = 0; i < 2; i++) {
        const spot = spots[(sIdx + i) % spots.length];
        const el = document.createElement("span");
        el.className = "bg-symbol-mark";
        el.setAttribute("aria-hidden", "true");
        el.textContent = glyphs[gIdx % glyphs.length];
        gIdx++;
        if (spot.top) el.style.top = spot.top;
        if (spot.bottom) el.style.bottom = spot.bottom;
        if (spot.left) el.style.left = spot.left;
        if (spot.right) el.style.right = spot.right;
        el.style.fontSize = spot.size;
        el.style.transform = `rotate(${spot.rot}deg)`;
        sec.appendChild(el);
      }
    });
  })();

  // Optional project filters match space-separated tokens in each card's data-category attribute.
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".proj-card");

  const initialActiveFilter =
    document.querySelector(".filter-btn.active")?.dataset.filter || "all";
  projectCards.forEach((card) => {
    if (card.dataset.category.includes(initialActiveFilter)) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));

      btn.classList.add("active");

      const filterValue = btn.dataset.filter;

      projectCards.forEach((card) => {
        if (
          filterValue === "all" ||
          card.dataset.category.includes(filterValue)
        ) {
          card.style.display = "flex";

          card.style.opacity = "0";
          setTimeout(() => {
            card.style.transition = "opacity 0.3s ease";
            card.style.opacity = "1";
          }, 50);
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // Scroll carousel tracks by one visible card; keep these IDs in sync with the section HTML.
  function setupCarousel(trackId, prevId, nextId, cardSelector) {
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    if (!track) return;

    const cards = Array.from(track.querySelectorAll(cardSelector));
    if (cards.length === 0) return;

    function getCardStep() {
      const gap =
        Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      return cards[0].getBoundingClientRect().width + gap;
    }

    function scrollToCard(direction) {
      track.scrollBy({ left: direction * getCardStep(), behavior: "smooth" });
    }

    prevBtn?.addEventListener("click", () => scrollToCard(-1));
    nextBtn?.addEventListener("click", () => scrollToCard(1));
  }

  setupCarousel("projects-grid", "proj-prev", "proj-next", ".proj-card");
  setupCarousel("cert-track", "cert-prev", "cert-next", ".cert-card");

  /* Contact terminal message form handler (opens mailto draft) */
  const msgForm = document.getElementById("connect-msg-form");
  const msgStatus = document.getElementById("msg-status");

  msgForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("msg-name")?.value.trim();
    const email = document.getElementById("msg-email")?.value.trim();
    const body = document.getElementById("msg-body")?.value.trim();
    if (!name || !email || !body) return;

    const subject = encodeURIComponent(`Portfolio Message from ${name}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${body}`,
    );
    window.location.href = `mailto:nishantnahar2006@gmail.com?subject=${subject}&body=${mailBody}`;

    if (msgStatus) {
      msgStatus.textContent = "> Opening mail client with your message...";
    }
    msgForm.reset();
  });
};

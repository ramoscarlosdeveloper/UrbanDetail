/* ==========================================================================
   Urban Detail — JS compartido
   Navbar, menú móvil, enlaces de contacto, precios, comparativas y animaciones.
   ========================================================================== */

(function () {
  "use strict";

  const cfg = window.UD_CONFIG || {};
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------------------
     Links de contacto
     ---------------------------------------------------------------------- */
  function whatsappUrl(text) {
    const number = String(cfg.whatsappNumber || "").replace(/\D/g, "");
    const message = text || cfg.defaultWhatsappMessage || "¡Hola Urban Detail!";
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
  }

  function hydrateLinks() {
    $$("[data-wa]").forEach((link) => {
      link.href = whatsappUrl(link.dataset.waText);
      link.target = "_blank";
      link.rel = "noopener";
    });

    $$("[data-ig]").forEach((link) => {
      if (cfg.instagramUrl) link.href = cfg.instagramUrl;
    });

    $$("[data-maps]").forEach((link) => {
      if (cfg.mapsUrl) link.href = cfg.mapsUrl;
    });

    $$("[data-map-embed]").forEach((frame) => {
      if (cfg.mapEmbedUrl) frame.src = cfg.mapEmbedUrl;
    });
  }

  /* ----------------------------------------------------------------------
     Navbar
     ---------------------------------------------------------------------- */
  function initNav() {
    const nav = $("#mainNav");
    if (!nav) return;

    let ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        nav.classList.toggle("is-scrolled", window.scrollY > 18);
        ticking = false;
      });
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const burger = $("#burger");
    const menu = $("#mobileMenu");
    if (!burger || !menu) return;

    const firstLink = $(".mobile-menu__link", menu);
    let lastFocused = null;

    function setMenu(open) {
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      document.body.classList.toggle("menu-open", open);

      if (open) {
        lastFocused = document.activeElement;
        window.setTimeout(() => firstLink && firstLink.focus(), 120);
      } else if (lastFocused) {
        lastFocused.focus();
        lastFocused = null;
      }
    }

    burger.addEventListener("click", () => {
      setMenu(!menu.classList.contains("is-open"));
    });

    menu.addEventListener("click", (event) => {
      if (event.target === menu) setMenu(false);
    });

    $$("a", menu).forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        burger.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1060 && menu.classList.contains("is-open")) setMenu(false);
    });
  }

  /* ----------------------------------------------------------------------
     Precios según tipo de vehículo
     ---------------------------------------------------------------------- */
  function initPricing() {
    const tabs = $$(".pricing__tab");
    const plans = $$("[data-plan]");
    if (!tabs.length || !plans.length) return;

    const labels = { auto: "Autos", suv: "SUVs", pickup: "Pick Ups" };
    const formatter = new Intl.NumberFormat("es-AR");
    const timers = new WeakMap();

    function applyCategory(category) {
      tabs.forEach((tab) => {
        const active = tab.dataset.category === category;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-pressed", String(active));
      });

      plans.forEach((plan) => {
        const value = plan.dataset[category];
        if (!value) return;

        $$("[data-price-label]", plan).forEach((label) => {
          label.textContent = labels[category];
        });

        const price = $("[data-price]", plan);
        if (price) {
          const previous = timers.get(price);
          if (previous) window.clearTimeout(previous);
          price.classList.add("is-changing");
          const timer = window.setTimeout(() => {
            price.textContent = formatter.format(Number(value));
            price.classList.remove("is-changing");
          }, reduceMotion ? 0 : 150);
          timers.set(price, timer);
        }

        const link = $("[data-wa]", plan);
        const nameEl = $(".plan__name", plan);
        if (link && nameEl) {
          const name = nameEl.textContent.replace("★", "").trim();
          link.dataset.waText = "¡Hola Urban Detail! Quiero reservar el " + name + " para " + labels[category].toLowerCase() + ".";
          link.href = whatsappUrl(link.dataset.waText);
        }
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => applyCategory(tab.dataset.category));
    });
  }

  /* ----------------------------------------------------------------------
     Comparador antes / después
     ---------------------------------------------------------------------- */
  function initCompare(root) {
    if (!root || root.dataset.compareReady === "true") return;
    root.dataset.compareReady = "true";

    const track = $(".compare__track", root);
    if (!track) return;
    const slides = $$(".compare__slide", root);
    const dots = $$(".compare__dot", root);
    const prev = $(".compare__nav--prev", root);
    const next = $(".compare__nav--next", root);
    let index = 0;

    function update() {
      const width = track.clientWidth || 1;
      index = Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / width)));
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === index);
        dot.setAttribute("aria-current", i === index ? "true" : "false");
      });
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
    }

    function goTo(i) {
      const target = Math.min(slides.length - 1, Math.max(0, i));
      track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
    }

    track.addEventListener("scroll", () => window.requestAnimationFrame(update), { passive: true });
    if (prev) prev.addEventListener("click", () => goTo(index - 1));
    if (next) next.addEventListener("click", () => goTo(index + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => goTo(i)));

    track.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index + 1);
      }
    });

    window.addEventListener("resize", () => {
      track.style.scrollBehavior = "auto";
      track.scrollLeft = index * track.clientWidth;
      track.style.scrollBehavior = "";
    });

    update();
  }

  function initCompares(scope = document) {
    $$("[data-compare]", scope).forEach(initCompare);
  }

  /* ----------------------------------------------------------------------
     Animaciones al hacer scroll
     ---------------------------------------------------------------------- */
  let revealObserver = null;

  function initReveals() {
    const items = $$("[data-reveal]");
    if (!items.length) return;

    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach((item) => revealObserver.observe(item));
  }

  function refreshReveals(scope = document) {
    if (!revealObserver) {
      $$("[data-reveal]", scope).forEach((item) => item.classList.add("is-visible"));
      return;
    }
    $$("[data-reveal]:not(.is-visible)", scope).forEach((item) => revealObserver.observe(item));
  }

  /* ----------------------------------------------------------------------
     Utilidades
     ---------------------------------------------------------------------- */
  function syncScrollbarWidth() {
    // Fixed overlays are sized against the viewport, which can include the
    // scrollbar on desktop. Expose the real gap so they never get clipped.
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.setProperty("--sbw", Math.max(0, gap) + "px");
  }

  function initYear() {
    $$("[data-year]").forEach((node) => {
      node.textContent = String(new Date().getFullYear());
    });
  }

  /* ----------------------------------------------------------------------
     Init
     ---------------------------------------------------------------------- */
  hydrateLinks();
  syncScrollbarWidth();
  window.addEventListener("resize", syncScrollbarWidth, { passive: true });
  initNav();
  initPricing();
  initCompares();
  initReveals();
  initYear();

  window.UD = Object.assign(window.UD || {}, {
    whatsappUrl,
    initCompare,
    initCompares,
    refreshReveals
  });
})();

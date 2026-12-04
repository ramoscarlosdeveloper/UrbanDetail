/* ==========================================================================
   Urban Detail — Trabajos
   Para agregar un trabajo, sumá un objeto al array `works`.
   Reemplazá `before` y `after` por las fotos reales (misma medida idealmente).
   ========================================================================== */

(function () {
  "use strict";

  const grid = document.getElementById("worksGrid");
  const countEl = document.getElementById("worksCount");
  const emptyEl = document.getElementById("worksEmpty");
  if (!grid) return;

  const works = [
    {
      id: "pulido-espejo",
      title: "Pulido espejo",
      category: "pulido",
      tag: "Pulido",
      vehicle: "BMW Serie 5",
      time: "1 día",
      description: "Corrección de pintura y acabado espejo sobre gris metalizado.",
      details:
        "Corrección de micro-rayas y opacidad con pulido en dos etapas. Se trabajó por paneles, con iluminación específica para controlar el acabado y terminar con una protección que realza la profundidad del gris metalizado.",
      before: "../assets/img/work-bmw-plata.jpg",
      after: "../assets/img/work-bmw-plata.jpg"
    },
    {
      id: "lavado-contacto",
      title: "Lavado de contacto",
      category: "lavado",
      tag: "Lavado",
      vehicle: "Porsche Panamera",
      time: "3 horas",
      description: "Lavado exterior con espuma activa y secado sin marcas.",
      details:
        "Lavado con método de dos baldes y espuma activa para remover la suciedad sin generar micro-rayas. Secado con microfibras, limpieza de cristales y terminación de llantas y neumáticos.",
      before: "../assets/img/work-lavado.jpg",
      after: "../assets/img/work-lavado.jpg"
    },
    {
      id: "brillo-profundo",
      title: "Brillo profundo",
      category: "pulido",
      tag: "Pulido",
      vehicle: "BMW Serie 4",
      time: "8 horas",
      description: "Realce del azul y eliminación de marcas finas.",
      details:
        "Pulido de terminación para recuperar el brillo del azul y emparejar los reflejos. Se completó con un sellado que aporta hidrofobia y facilita la limpieza posterior.",
      before: "../assets/img/work-bmw-azul.jpg",
      after: "../assets/img/work-bmw-azul.jpg"
    },
    {
      id: "proteccion-panamera",
      title: "Protección cerámica",
      category: "proteccion",
      tag: "Protección",
      vehicle: "Porsche Panamera",
      time: "2 días",
      description: "Sellado cerámico y brillo profundo sobre negro.",
      details:
        "Preparación de la pintura, descontaminación y aplicación de protección cerámica. El negro gana profundidad, el agua escurre con facilidad y la limpieza diaria se vuelve mucho más simple.",
      before: "../assets/img/work-porsche.jpg",
      after: "../assets/img/work-porsche.jpg"
    },
    {
      id: "full-camaro",
      title: "Full detail",
      category: "full",
      tag: "Full detail",
      vehicle: "Chevrolet Camaro",
      time: "1 día",
      description: "Exterior, interior y protección en un solo trabajo.",
      details:
        "Servicio completo: lavado técnico, corrección de pintura, protección exterior y acondicionamiento interior. Un resultado integral para un auto que se usa todos los días.",
      before: "../assets/img/work-camaro.jpg",
      after: "../assets/img/work-camaro.jpg"
    },
    {
      id: "blanco-impecable",
      title: "Blanco impecable",
      category: "lavado",
      tag: "Lavado",
      vehicle: "Tesla Model Y",
      time: "5 horas",
      description: "Limpieza profunda y terminación sobre blanco.",
      details:
        "Lavado exterior, descontaminación y limpieza de detalles sobre un SUV blanco. Se prestó especial atención a las llantas, pasos de rueda y plásticos, zonas donde la suciedad se acumula.",
      before: "../assets/img/work-tesla.jpg",
      after: "../assets/img/work-tesla.jpg"
    },
    {
      id: "detailing-lujo",
      title: "Detailing de lujo",
      category: "proteccion",
      tag: "Protección",
      vehicle: "Lamborghini Huracán",
      time: "2 días",
      description: "Cuidado de alta gama con protección de largo aliento.",
      details:
        "Tratamiento dedicado para un superdeportivo: preparación cuidadosa de la pintura, protección cerámica y terminación de todos los detalles exteriores con productos específicos.",
      before: "../assets/img/work-lambo.jpg",
      after: "../assets/img/work-lambo.jpg"
    },
    {
      id: "rojo-intenso",
      title: "Rojo intenso",
      category: "pulido",
      tag: "Pulido",
      vehicle: "Jaguar F-Type",
      time: "1 día",
      description: "Recuperación del color y profundidad del rojo.",
      details:
        "El rojo es uno de los colores que más sufre la exposición al sol. Se trabajó la pintura para recuperar saturación y brillo, y se aplicó un sellado con protección UV.",
      before: "../assets/img/work-jaguar.jpg",
      after: "../assets/img/work-jaguar.jpg"
    },
    {
      id: "amarillo-intenso",
      title: "Amarillo intenso",
      category: "proteccion",
      tag: "Protección",
      vehicle: "Mercedes-AMG GT",
      time: "1 día",
      description: "Sellado y protección sobre un color de alto impacto.",
      details:
        "Preparación de la pintura y aplicación de un sellado que protege el color y aporta brillo. Ideal para autos que pasan tiempo a la intemperie.",
      before: "../assets/img/work-amg.jpg",
      after: "../assets/img/work-amg.jpg"
    },
    {
      id: "presencia-total",
      title: "Presencia total",
      category: "full",
      tag: "Full detail",
      vehicle: "Ford Mustang",
      time: "8 horas",
      description: "Detailing integral con foco en el exterior.",
      details:
        "Lavado técnico, corrección de brillo y protección exterior. Un trabajo pensado para devolverle presencia a un auto con mucha personalidad.",
      before: "../assets/img/work-mustang.jpg",
      after: "../assets/img/work-mustang.jpg"
    }
  ];

  const icons = {
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17h14M6 17v2M18 17v2M3 13l2-6h14l2 6v4H3v-4Z"/><path d="M3 13h18"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>'
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function compareMarkup(work) {
    const title = escapeHtml(work.title);
    return (
      '<div class="compare" data-compare role="group" aria-roledescription="carrusel" aria-label="Fotos del antes y después: ' + title + '">' +
        '<div class="compare__track" tabindex="0">' +
          '<figure class="compare__slide" aria-label="Antes">' +
            '<img class="compare__img compare__img--before" src="' + work.before + '" alt="' + title + ' antes del trabajo" loading="lazy">' +
            '<span class="compare__label compare__label--before">Antes</span>' +
          "</figure>" +
          '<figure class="compare__slide" aria-label="Después">' +
            '<img class="compare__img compare__img--after" src="' + work.after + '" alt="' + title + ' después del trabajo" loading="lazy">' +
            '<span class="compare__label compare__label--after">Después</span>' +
          "</figure>" +
        "</div>" +
        '<span class="compare__shade" aria-hidden="true"></span>' +
        '<button class="compare__nav compare__nav--prev" type="button" aria-label="Ver foto anterior">' + icons.prev + "</button>" +
        '<button class="compare__nav compare__nav--next" type="button" aria-label="Ver foto siguiente">' + icons.next + "</button>" +
        '<div class="compare__dots">' +
          '<button class="compare__dot is-active" type="button" aria-label="Ver foto de antes"></button>' +
          '<button class="compare__dot" type="button" aria-label="Ver foto de después"></button>' +
        "</div>" +
      "</div>"
    );
  }

  function cardMarkup(work, index) {
    const title = escapeHtml(work.title);
    const wide = index === 0 ? " work-card--wide" : "";
    return (
      '<article class="work-card' + wide + '" data-category="' + work.category + '" data-work-id="' + work.id + '" data-reveal style="--delay: ' + Math.min(index * 55, 240) + 'ms">' +
        '<div class="work-card__media">' +
          compareMarkup(work) +
          '<button class="work-card__open" type="button" data-open-work="' + work.id + '" aria-label="Ver detalle de ' + title + '">' + icons.arrow + "</button>" +
        "</div>" +
        '<div class="work-card__body">' +
          '<div class="work-card__top"><span class="tag tag--magenta">' + escapeHtml(work.tag) + "</span></div>" +
          "<h3>" + title + "</h3>" +
          '<p class="work-card__desc">' + escapeHtml(work.description) + "</p>" +
          '<div class="work-card__meta">' +
            "<span>" + icons.car + " " + escapeHtml(work.vehicle) + "</span>" +
            "<span>" + icons.clock + " " + escapeHtml(work.time) + "</span>" +
          "</div>" +
          '<div class="work-card__actions">' +
            '<span class="tag">Antes / Después</span>' +
            '<button class="btn btn--link" type="button" data-open-work="' + work.id + '">Ver detalle ' + icons.arrow + "</button>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  grid.innerHTML = works.map(cardMarkup).join("");
  if (countEl) countEl.textContent = String(works.length);

  const filterButtons = Array.from(document.querySelectorAll(".filter"));

  function setFilter(filter) {
    filterButtons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    let visible = 0;
    Array.from(grid.querySelectorAll(".work-card")).forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });

    if (countEl) countEl.textContent = String(visible);
    if (emptyEl) emptyEl.classList.toggle("is-visible", visible === 0);
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => setFilter(button.dataset.filter));
  });

  /* Modal ----------------------------------------------------------------- */
  const modal = document.getElementById("workModal");
  const modalMedia = document.getElementById("workModalMedia");
  const modalTag = document.getElementById("workModalTag");
  const modalTitle = document.getElementById("workModalTitle");
  const modalDesc = document.getElementById("workModalDesc");
  const modalMeta = document.getElementById("workModalMeta");
  const modalWa = document.getElementById("workModalWa");
  const modalClose = document.getElementById("workModalClose");

  function openWork(id) {
    if (!modal || !modalMedia) return;
    const work = works.find((item) => item.id === id);
    if (!work) return;

    modalMedia.innerHTML = compareMarkup(work);
    if (modalTag) modalTag.textContent = work.tag;
    if (modalTitle) modalTitle.textContent = work.title;
    if (modalDesc) modalDesc.textContent = work.details || work.description;
    if (modalMeta) {
      modalMeta.innerHTML =
        "<div><dt>Vehículo</dt><dd>" + escapeHtml(work.vehicle) + "</dd></div>" +
        "<div><dt>Servicio</dt><dd>" + escapeHtml(work.tag) + "</dd></div>" +
        "<div><dt>Tiempo estimado</dt><dd>" + escapeHtml(work.time) + "</dd></div>";
    }
    if (modalWa && window.UD) {
      modalWa.href = window.UD.whatsappUrl(
        '¡Hola Urban Detail! Vi el trabajo "' + work.title + '" y quiero algo así para mi auto. ¿Me asesoran?'
      );
    }

    if (typeof modal.showModal === "function") {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }

    document.body.classList.add("menu-open");
    if (window.UD) window.UD.initCompare(modalMedia.querySelector("[data-compare]"));
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (modal && modal.open) modal.close();
    else if (modal) modal.removeAttribute("open");
    document.body.classList.remove("menu-open");
  }

  grid.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-work]");
    if (!trigger) return;
    openWork(trigger.dataset.openWork);
  });

  if (modal) {
    if (modalClose) modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
    modal.addEventListener("close", () => {
      document.body.classList.remove("menu-open");
      if (modalMedia) modalMedia.innerHTML = "";
    });
  }

  /* Init ------------------------------------------------------------------ */
  if (window.UD) {
    window.UD.initCompares(grid);
    window.UD.refreshReveals(grid);
  }
})();

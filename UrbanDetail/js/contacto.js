/* ==========================================================================
   Urban Detail — Contacto
   El formulario arma un mensaje y abre WhatsApp. No requiere backend.
   ========================================================================== */

(function () {
  "use strict";

  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const dateInput = document.getElementById("date");
  if (!form || !status) return;

  const cfg = window.UD_CONFIG || {};

  function whatsappUrl(text) {
    const number = String(cfg.whatsappNumber || "").replace(/\D/g, "");
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(text);
  }

  function formatDate(value) {
    if (!value) return "";
    const parts = value.split("-");
    if (parts.length !== 3) return value;
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  }

  if (dateInput) {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    dateInput.min = localDate.toISOString().slice(0, 10);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const vehicle = String(data.get("vehicle") || "").trim();
    const service = String(data.get("service") || "").trim();
    const date = String(data.get("date") || "").trim();
    const message = String(data.get("message") || "").trim();

    const lines = [
      "¡Hola Urban Detail! Soy " + name + ".",
      "Quiero consultar por un turno."
    ];

    if (vehicle) lines.push("Vehículo: " + vehicle);
    if (service) lines.push("Servicio: " + service);
    if (date) lines.push("Fecha preferida: " + formatDate(date));
    if (phone) lines.push("Mi WhatsApp: " + phone);
    if (message) lines.push("Detalle: " + message);

    const url = whatsappUrl(lines.join("\n"));
    const popup = window.open(url, "_blank");

    status.classList.add("is-visible");
    status.textContent = "¡Listo, " + name + "! Abrimos WhatsApp con tu consulta lista para enviar.";

    if (popup) {
      try {
        popup.opener = null;
      } catch (error) {
        /* noop */
      }
    } else {
      status.appendChild(document.createTextNode(" Si no se abrió, "));
      const fallback = document.createElement("a");
      fallback.href = url;
      fallback.target = "_blank";
      fallback.rel = "noopener";
      fallback.textContent = "tocá acá para abrir WhatsApp";
      status.appendChild(fallback);
      status.appendChild(document.createTextNode("."));
    }
  });
})();

(() => {
  "use strict";
  const form = document.getElementById("request-form");
  const service = document.getElementById("service");
  const phone = "393278356233";
  document.querySelectorAll(".package-link").forEach(link => {
    link.addEventListener("click", () => {
      service.value = link.dataset.service;
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!document.getElementById("request-privacy").checked || !form.reportValidity()) return;
    const profile = document.getElementById("profile").value;
    const urgency = document.getElementById("urgency").value;
    const description = document.getElementById("description").value.trim();
    const message = [
      "Buongiorno Tecnico Digitale 24, vorrei richiedere un preventivo.",
      "Profilo: " + profile,
      "Servizio: " + service.value,
      "Tempistiche: " + urgency,
      ...(description ? ["Descrizione: " + description] : [])
    ].join("\n");
    window.location.assign("https://wa.me/" + phone + "?text=" + encodeURIComponent(message));
  });
})();

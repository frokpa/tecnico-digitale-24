(() => {
  "use strict";
  const key = "td24-cookie-notice-v1";
  const banner = document.getElementById("cookie-banner");
  const dismiss = document.getElementById("cookie-dismiss");
  const settings = document.querySelectorAll("[data-cookie-settings]");
  let remembered = false;
  try { remembered = localStorage.getItem(key) === "seen"; } catch (_) {}
  if (banner) {
    banner.hidden = remembered;
    dismiss.addEventListener("click", () => {
      try { localStorage.setItem(key, "seen"); } catch (_) {}
      banner.hidden = true;
    });
    settings.forEach(button => button.addEventListener("click", () => {
      banner.hidden = false;
      dismiss.focus();
    }));
  }
  const gate = document.getElementById("wa-contact-form");
  if (gate) {
    const checkbox = document.getElementById("wa-privacy");
    const button = document.getElementById("wa-continue");
    const sync = () => { button.disabled = !checkbox.checked; };
    checkbox.addEventListener("change", sync);
    sync();
    const messages = {
      edilizia: "Buongiorno, vorrei informazioni su: Pratiche edilizie a Viareggio e in Versilia.",
      catasto: "Buongiorno, vorrei informazioni su: Documentazione catastale a Viareggio.",
      imprese: "Buongiorno, vorrei informazioni su: Back office tecnico per imprese edili e studi in Versilia."
    };
    gate.addEventListener("submit", event => {
      event.preventDefault();
      if (!checkbox.checked || !gate.reportValidity()) return;
      const service = new URLSearchParams(window.location.search).get("servizio");
      const message = Object.prototype.hasOwnProperty.call(messages, service) ? messages[service] : "";
      window.location.assign("https://wa.me/393278356233" + (message ? "?text=" + encodeURIComponent(message) : ""));
    });
  }
})();

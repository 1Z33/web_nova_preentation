(() => {
  "use strict";
  // RDC : 097 251 99 06 devient 243 972 519 906 au format international.
  // Ce dépôt étant public, ce numéro est visible dans le code source.
  const number = "243972519906";
  const message = encodeURIComponent("Bonjour Web Nova, je souhaite discuter de la création de ma boutique en ligne.");
  const url = "https://wa.me/" + number + "?text=" + message;

  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Contacter Web Nova sur WhatsApp");
  });

  document.querySelectorAll(".contact-note").forEach(note => {
    note.textContent = "Réponse directe sur WhatsApp · +243 972 519 906";
  });
})();
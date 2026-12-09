(() => {
  "use strict";
  // RDC : 097 251 99 06 devient 243 972 519 906 au format international.
  // Ce dépôt étant public, ce numéro est visible dans le code source.
  const number = "243972519906";
  const message = encodeURIComponent("Bonjour Web Nova, je souhaite discuter de la création de ma boutique en ligne.");
  const url = "https://wa.me/" + number + "?text=" + message;

  const projectForm = document.querySelector("#project-form");
  if (projectForm) {
    projectForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!projectForm.reportValidity()) return;
      const data = new FormData(projectForm);
      const fields = [
        "Bonjour Web Nova, je souhaite discuter d’un projet.",
        "Nom : " + data.get("name"),
        "Boutique : " + data.get("business"),
        "Secteur : " + data.get("sector"),
        "Besoin : " + data.get("need"),
        "Budget : " + (data.get("budget") || "À discuter"),
        "Détails : " + (data.get("details") || "Non précisés")
      ];
      const projectUrl = "https://wa.me/" + number + "?text=" + encodeURIComponent(fields.join("\\n"));
      window.open(projectUrl, "_blank", "noopener,noreferrer");
      const note = document.querySelector("#project-form-note");
      if (note) note.textContent = "Votre message est prêt dans WhatsApp. Vérifiez-le puis envoyez-le.";
    });
  }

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
(() => {
  "use strict";
  // RDC : 097 251 99 06 devient 243 972 519 906 au format international.
  // Ce dépôt étant public, ce numéro est visible dans le code source.
  const number = "243972519906";
  const message = encodeURIComponent("Bonjour Web Nova, je souhaite discuter de la création de ma boutique en ligne.");
  const url = "https://wa.me/" + number + "?text=" + message;

  const projectForm = document.querySelector("#project-form");\n  if (projectForm) {\n    projectForm.addEventListener("submit", event => {\n      event.preventDefault();\n      if (!projectForm.reportValidity()) return;\n      const data = new FormData(projectForm);\n      const fields = [\n        "Bonjour Web Nova, je souhaite discuter d’un projet.",\n        "Nom : " + data.get("name"),\n        "Boutique : " + data.get("business"),\n        "Secteur : " + data.get("sector"),\n        "Besoin : " + data.get("need"),\n        "Budget : " + (data.get("budget") || "À discuter"),\n        "Détails : " + (data.get("details") || "Non précisés")\n      ];\n      const projectUrl = "https://wa.me/" + number + "?text=" + encodeURIComponent(fields.join("\\n"));\n      window.open(projectUrl, "_blank", "noopener,noreferrer");\n      const note = document.querySelector("#project-form-note");\n      if (note) note.textContent = "Votre message est prêt dans WhatsApp. Vérifiez-le puis envoyez-le.";\n    });\n  }\n\n  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Contacter Web Nova sur WhatsApp");
  });

  document.querySelectorAll(".contact-note").forEach(note => {
    note.textContent = "Réponse directe sur WhatsApp · +243 972 519 906";
  });
})();
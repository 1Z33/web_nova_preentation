(() => {
  const number = ""; // À renseigner au format international, sans + ni espaces.
  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    if (!number) {
      link.addEventListener("click", event => {
        event.preventDefault();
        const note = document.querySelector("#contact-note");
        if (note) note.textContent = "Le numéro WhatsApp de Web Nova doit encore être configuré.";
      });
      return;
    }
    const message = encodeURIComponent("Bonjour Web Nova, je souhaite discuter de la création de ma boutique en ligne.");
    link.href = "https://wa.me/" + number + "?text=" + message;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
})();
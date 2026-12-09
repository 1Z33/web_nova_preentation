(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    nav?.classList.toggle("open", open);
    const icon = menuButton.querySelector(".menu-icon");
    if (icon) icon.textContent = open ? "−" : "+";
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    const icon = menuButton?.querySelector(".menu-icon");
    if (icon) icon.textContent = "+";
  }));

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add("visible"));

  const cartPanel = document.querySelector("#cart-panel");
  const cartItemsNode = document.querySelector("#cart-items");
  const cartCount = document.querySelector("#cart-count");
  const cartTotal = document.querySelector("#cart-total");
  const toast = document.querySelector("#toast");
  const cart = [];
  let toastTimer;
  const money = value => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(value) + " $";
  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }
  function renderCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartCount.textContent = count;
    cartTotal.textContent = money(total);
    cartItemsNode.innerHTML = "";
    if (!cart.length) {
      cartItemsNode.innerHTML = '<p class="empty-cart">Votre panier est encore vide.</p>';
      return;
    }
    cart.forEach(item => {
      const row = document.createElement("div");
      row.className = "cart-line";
      const detail = document.createElement("div");
      detail.innerHTML = "<strong></strong><small></small>";
      detail.querySelector("strong").textContent = item.name + " × " + item.quantity;
      detail.querySelector("small").textContent = money(item.price * item.quantity);
      const remove = document.createElement("button");
      remove.textContent = "Retirer";
      remove.addEventListener("click", () => {
        const index = cart.findIndex(entry => entry.id === item.id);
        if (index !== -1) {
          if (cart[index].quantity > 1) cart[index].quantity--;
          else cart.splice(index, 1);
        }
        renderCart();
      });
      row.append(detail, remove);
      cartItemsNode.append(row);
    });
  }
  function openCart() {
    cartPanel.classList.add("open");
    cartPanel.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    cartPanel.classList.remove("open");
    cartPanel.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  document.querySelector("#cart-trigger").addEventListener("click", openCart);
  document.querySelector("#cart-close").addEventListener("click", closeCart);
  document.querySelector("#cart-backdrop").addEventListener("click", closeCart);
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeCart(); });
  document.querySelectorAll(".add-product").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.product;
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity++;
    else cart.push({ id, name: button.dataset.name, price: Number(button.dataset.price), quantity: 1 });
    renderCart();
    notify("Produit ajouté au panier");
  }));
  document.querySelector("#checkout-button").addEventListener("click", () => {
    if (!cart.length) { notify("Ajoutez d’abord un produit au panier"); return; }
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const orderNumber = "WN-" + String(Date.now()).slice(-6);
    const savedOrders = JSON.parse(localStorage.getItem("webnova_orders") || "[]");
    savedOrders.unshift({ id: orderNumber, createdAt: new Date().toISOString(), items: cart.map(item => ({ id: item.id, name: item.name, qty: item.quantity, price: item.price })), total, status: "Nouvelle" });
    localStorage.setItem("webnova_orders", JSON.stringify(savedOrders));
    document.querySelector("#dash-sales").textContent = money(347 + total);
    document.querySelector("#dash-orders").textContent = String(12 + 1);
    document.querySelector("#dash-new-order").textContent = "1 commande simulée";
    document.querySelector("#dash-activity").textContent = orderNumber + " · " + count + " article(s) · " + money(total) + " · Cette session";
    cart.length = 0;
    renderCart();
    closeCart();
    notify("Commande de démonstration transmise au dashboard");
    document.querySelector(".dashboard-preview").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  renderCart();
})();
(() => {
  const hero = document.querySelector(".hero");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero: une scène atmosphérique légère, sans bloquer le contenu.
  if (hero) {
    const canvas = document.createElement("canvas");
    canvas.className = "hero-scene";
    canvas.setAttribute("aria-hidden", "true");
    hero.prepend(canvas);
    const ctx = canvas.getContext("2d");
    let width = 0, height = 0, dpr = 1, frame = 0;
    const pointer = { x: .5, y: .5 };
    const particles = Array.from({ length: 72 }, (_, i) => ({
      angle: i * 2.399, radius: .12 + ((i * 37) % 100) / 125,
      size: .45 + (i % 4) * .25
    }));

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = rect.width; height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      if (!ctx || !width || !height) return;
      ctx.clearRect(0, 0, width, height);
      const cx = width * .76 + (pointer.x - .5) * 24;
      const cy = height * .48 + (pointer.y - .5) * 20;
      const radius = Math.min(width * .255, height * .34);
      const time = reduceMotion ? 0 : frame * .003;
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.55);
      glow.addColorStop(0, "rgba(190,153,107,.13)");
      glow.addColorStop(1, "rgba(190,153,107,0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(cx, cy, radius * 1.55, 0, Math.PI * 2); ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * .35);
      for (let ring = 0; ring < 4; ring++) {
        ctx.save();
        ctx.rotate(ring * Math.PI / 4);
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * (1 + ring * .13), radius * (.28 + ring * .035), 0, 0, Math.PI * 2);
        ctx.strokeStyle = ring === 0 ? "rgba(199,168,121,.52)" : "rgba(199,168,121,.19)";
        ctx.lineWidth = ring === 0 ? 1.15 : .7;
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath(); ctx.arc(0, 0, radius * .66, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(232,214,185,.22)"; ctx.lineWidth = .8; ctx.stroke();
      particles.forEach((particle, index) => {
        const angle = particle.angle + time * (index % 2 ? 1 : -.7);
        const distance = radius * particle.radius;
        ctx.beginPath();
        ctx.arc(Math.cos(angle) * distance, Math.sin(angle) * distance * .58, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = index % 7 === 0 ? "rgba(235,211,175,.9)" : "rgba(199,168,121,.48)";
        ctx.fill();
      });
      ctx.restore();
      if (!reduceMotion) frame++;
    }

    let animationFrame = 0;
    function animate() { draw(); animationFrame = requestAnimationFrame(animate); }
    if (reduceMotion) resize();
    else { resize(); animate(); }
    window.addEventListener("resize", resize, { passive: true });
    if (!reduceMotion) {
      hero.addEventListener("pointermove", event => {
        const rect = hero.getBoundingClientRect();
        pointer.x = (event.clientX - rect.left) / rect.width;
        pointer.y = (event.clientY - rect.top) / rect.height;
      }, { passive: true });
    }
  }

  // Barre de progression globale et profondeur subtile liée au défilement.
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);

  const depthTargets = [
    [".hero-copy", .10],
    [".hero-scene", .16],
    [".vision-title", .035],
    [".section-heading", .045],
    [".shop-banner", .055],
    [".dashboard-window", .04],
    [".method-steps", .035]
  ].flatMap(([selector, speed]) =>
    [...document.querySelectorAll(selector)].map(element => ({ element, speed }))
  );

  let scheduled = false;
  function updateScrollScene() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progressValue = scrollable > 0 ? window.scrollY / scrollable : 0;
    progress.style.transform = "scaleX(" + progressValue + ")";
    if (!reduceMotion) {
      depthTargets.forEach(({ element, speed }) => {
        const rect = element.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
        element.style.setProperty("--cinematic-shift", Math.max(-24, Math.min(24, offset)) + "px");
      });
    }
    scheduled = false;
  }
  function requestUpdate() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateScrollScene);
    }
  }
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  updateScrollScene();

  // Le menu indique la section actuellement parcourue.
  const navLinks = [...document.querySelectorAll("#primary-nav a[href^='#']")];
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length && !reduceMotion) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-current", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach(section => sectionObserver.observe(section));
  }
})();

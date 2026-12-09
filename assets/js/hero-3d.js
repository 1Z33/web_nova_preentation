(() => {
  const hero = document.querySelector(".hero");
  if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.createElement("canvas");
  canvas.className = "hero-webgl";
  canvas.setAttribute("aria-hidden", "true");
  hero.prepend(canvas);

  const start = async () => {
    try {
      const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");
      if (!canvas.isConnected) return;
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(hero.clientWidth, hero.clientHeight, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, hero.clientWidth / hero.clientHeight, 0.1, 100);
      camera.position.set(0, 0, 8);
      const group = new THREE.Group();
      scene.add(group);

      const geometry = new THREE.TorusKnotGeometry(1.55, 0.012, 240, 12, 2, 5);
      const material = new THREE.MeshPhysicalMaterial({
        color: 0xc7a879, metalness: 0.72, roughness: 0.24,
        clearcoat: 1, clearcoatRoughness: 0.18,
        transparent: true, opacity: 0.78
      });
      const sculpture = new THREE.Mesh(geometry, material);
      group.add(sculpture);

      const inner = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.92, 2),
        new THREE.MeshPhysicalMaterial({
          color: 0x9b7950, metalness: 0.45, roughness: 0.2,
          transmission: 0.45, thickness: 0.8, transparent: true, opacity: 0.52
        })
      );
      group.add(inner);
      scene.add(new THREE.AmbientLight(0xe8d7bd, 1.5));
      const key = new THREE.PointLight(0xd9b985, 42, 18);
      key.position.set(3, 3, 5); scene.add(key);
      const rim = new THREE.PointLight(0x8c7354, 28, 16);
      rim.position.set(-4, -2, -2); scene.add(rim);

      const resize = () => {
        const w = hero.clientWidth, h = hero.clientHeight;
        camera.aspect = w / h; camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };
      let frame = 0, pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
      const onPointer = e => {
        const r = hero.getBoundingClientRect();
        targetX = ((e.clientX - r.left) / r.width - .5) * .22;
        targetY = ((e.clientY - r.top) / r.height - .5) * .16;
      };
      hero.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("resize", resize, { passive: true });
      const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) animate();
        else cancelAnimationFrame(frame);
      });
      observer.observe(hero);
      function animate() {
        frame = requestAnimationFrame(animate);
        pointerX += (targetX - pointerX) * .025;
        pointerY += (targetY - pointerY) * .025;
        group.rotation.y += .0022;
        group.rotation.x = Math.sin(performance.now() * .00022) * .08 + pointerY;
        group.rotation.y += pointerX * .006;
        sculpture.rotation.z -= .001;
        renderer.render(scene, camera);
      }
      animate();
    } catch (error) {
      canvas.remove();
      console.info("Web Nova 3D scene unavailable; cinematic Canvas fallback remains active.", error);
    }
  };
  start();
})();
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = document.querySelector(".hero");
  const journey = document.querySelector(".cinematic-journey");

  async function boot() {
    let THREE;
    try {
      THREE = await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");
    } catch (error) {
      console.info("Web Nova 3D unavailable; text and photographic content remain available.", error);
      return;
    }

    // HERO — sculpture signature, indépendante de la scène de défilement.
    if (hero && !reduceMotion) {
      const canvas = document.createElement("canvas");
      canvas.className = "hero-webgl";
      canvas.setAttribute("aria-hidden", "true");
      hero.prepend(canvas);
      try {
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
        renderer.setSize(hero.clientWidth, hero.clientHeight, false);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, hero.clientWidth / hero.clientHeight, .1, 100);
        camera.position.set(0, 0, 8);
        const sculpture = new THREE.Group();
        scene.add(sculpture);
        const knot = new THREE.Mesh(
          new THREE.TorusKnotGeometry(1.5, .018, 220, 10, 2, 5),
          new THREE.MeshPhysicalMaterial({ color: 0xc7a879, metalness: .78, roughness: .2, clearcoat: 1, transparent: true, opacity: .82 })
        );
        sculpture.add(knot);
        const core = new THREE.Mesh(
          new THREE.IcosahedronGeometry(.82, 2),
          new THREE.MeshPhysicalMaterial({ color: 0x9b7950, metalness: .35, roughness: .16, transmission: .55, thickness: .8, transparent: true, opacity: .5 })
        );
        sculpture.add(core);
        scene.add(new THREE.AmbientLight(0xe8d7bd, 1.35));
        const key = new THREE.PointLight(0xd9b985, 38, 18); key.position.set(3, 3, 5); scene.add(key);
        const rim = new THREE.PointLight(0x8c7354, 25, 16); rim.position.set(-4, -2, -2); scene.add(rim);
        const resize = () => {
          const w = hero.clientWidth, h = hero.clientHeight;
          if (!w || !h) return;
          camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h, false);
        };
        window.addEventListener("resize", resize, { passive: true });
        let raf = 0, active = false;
        const animate = () => {
          if (!active) return;
          raf = requestAnimationFrame(animate);
          sculpture.rotation.y += .002;
          sculpture.rotation.x = Math.sin(performance.now() * .0002) * .07;
          knot.rotation.z -= .001;
          renderer.render(scene, camera);
        };
        const observer = new IntersectionObserver(entries => {
          active = entries[0].isIntersecting;
          if (active && !raf) animate();
          if (!active) { cancelAnimationFrame(raf); raf = 0; }
        }, { threshold: 0 });
        observer.observe(hero);
        resize();
      } catch (error) {
        canvas.remove();
        console.info("Hero WebGL fallback active.", error);
      }
    }

    // SCROLL CHAPTERS — une scène 3D abstraite qui évolue avec les trois actes.
    if (journey) {
      const canvas = journey.querySelector(".journey-canvas");
      const stage = journey.querySelector(".journey-stage");
      const chapters = [...journey.querySelectorAll(".journey-chapter")];
      const progressBar = journey.querySelector(".journey-progress span");
      const counter = journey.querySelector(".journey-counter");
      try {
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
        renderer.setSize(stage.clientWidth, stage.clientHeight, false);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, stage.clientWidth / stage.clientHeight, .1, 100);
        camera.position.set(0, 0, 8.5);

        const sculpture = new THREE.Group();
        scene.add(sculpture);
        const gold = new THREE.MeshPhysicalMaterial({ color: 0xc7a879, metalness: .82, roughness: .2, clearcoat: 1 });
        const darkGold = new THREE.MeshStandardMaterial({ color: 0x806342, metalness: .8, roughness: .32, wireframe: true });
        const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.45, .026, 240, 12, 2, 5), gold);
        sculpture.add(knot);
        const haloA = new THREE.Mesh(new THREE.TorusGeometry(2.05, .009, 8, 180), darkGold);
        const haloB = new THREE.Mesh(new THREE.TorusGeometry(2.35, .007, 8, 180), gold);
        sculpture.add(haloA, haloB);
        const crystal = new THREE.Mesh(new THREE.IcosahedronGeometry(.56, 1), new THREE.MeshPhysicalMaterial({
          color: 0xbba17b, metalness: .25, roughness: .08, transmission: .72, thickness: 1.2, transparent: true, opacity: .68
        }));
        sculpture.add(crystal);

        const particleCount = 420;
        const positions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
          const a = i * 2.399963, radius = 2.7 + (i % 17) * .095;
          positions[i * 3] = Math.cos(a) * radius;
          positions[i * 3 + 1] = Math.sin(a * .83) * (1.3 + (i % 9) * .08);
          positions[i * 3 + 2] = Math.sin(a) * radius * .45;
        }
        const particleGeometry = new THREE.BufferGeometry();
        particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0xc7a879, size: .018, transparent: true, opacity: .7 }));
        scene.add(particles);

        scene.add(new THREE.AmbientLight(0xb9a68b, 1.15));
        const key = new THREE.PointLight(0xd7b77e, 46, 22); key.position.set(3, 4, 5); scene.add(key);
        const rim = new THREE.PointLight(0x82613e, 34, 18); rim.position.set(-4, -2, -3); scene.add(rim);

        let scrollProgress = 0, raf = 0, visible = false, lastStep = -1;
        const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
        function paint() {
          const rect = journey.getBoundingClientRect();
          const travel = Math.max(1, rect.height - window.innerHeight);
          scrollProgress = clamp(-rect.top / travel, 0, 1);
          const step = Math.min(2, Math.floor(scrollProgress * 3));
          if (step !== lastStep) {
            chapters.forEach((chapter, index) => {
              chapter.classList.toggle("is-active", index === step);
              chapter.setAttribute("aria-hidden", index === step ? "false" : "true");
            });
            counter.innerHTML = "0" + (step + 1) + " <i>/</i> 03";
            lastStep = step;
          }
          progressBar.style.transform = "scaleX(" + scrollProgress + ")";
          const eased = scrollProgress * scrollProgress * (3 - 2 * scrollProgress);
          sculpture.rotation.y = eased * Math.PI * 2.2 + .25;
          sculpture.rotation.x = .18 + Math.sin(eased * Math.PI * 2) * .34;
          sculpture.rotation.z = eased * .75;
          sculpture.position.x = 1.45 + Math.sin(eased * Math.PI * 2) * .42;
          sculpture.position.y = Math.sin(eased * Math.PI * 3) * .22;
          sculpture.scale.setScalar(1 + Math.sin(eased * Math.PI) * .13);
          haloA.rotation.set(.7 + eased * 1.6, eased * 2.4, .2);
          haloB.rotation.set(1.2, eased * -2.1, eased * 1.5);
          particles.rotation.y = -eased * 1.2;
          camera.position.x = .25 + Math.sin(eased * Math.PI * 2) * .22;
          camera.position.y = Math.cos(eased * Math.PI * 2) * .12;
          camera.position.z = 8.5 - Math.sin(eased * Math.PI) * .65;
          camera.lookAt(0, 0, 0);
          renderer.render(scene, camera);
        }
        function animate() {
          if (!visible || reduceMotion) return;
          knot.rotation.z += .0015;
          particles.rotation.z += .00025;
          renderer.render(scene, camera);
          raf = requestAnimationFrame(animate);
        }
        function onScroll() {
          paint();
          if (visible && !reduceMotion && !raf) animate();
        }
        const resize = () => {
          const w = stage.clientWidth, h = stage.clientHeight;
          if (!w || !h) return;
          camera.aspect = w / h; camera.updateProjectionMatrix();
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
          renderer.setSize(w, h, false);
          paint();
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", resize, { passive: true });
        const observer = new IntersectionObserver(entries => {
          visible = entries[0].isIntersecting;
          if (visible) { paint(); if (!reduceMotion && !raf) animate(); }
          else { cancelAnimationFrame(raf); raf = 0; }
        }, { threshold: 0 });
        observer.observe(journey);
        resize();
        paint();
        journey.classList.add("is-rendered");
      } catch (error) {
        console.info("Scroll scene unavailable; editorial chapters remain readable.", error);
      }
    }
  }
  boot();
})();

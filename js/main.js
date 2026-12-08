/**
 * Main Invitation Enhancements:
 * - Subtle Floating Gold Particles
 * - Smooth Reveal-on-Scroll Transitions
 */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     1. Reveal-on-Scroll Observer
  --------------------------------------------------------- */
  const revealItems = document.querySelectorAll(".reveal-item");

  function showImmediately(el) {
    el.classList.add("is-visible");
  }

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            showImmediately(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(showImmediately);
  }

  // Ensure hero card displays immediately as soon as curtains part
  document.addEventListener("royalCurtainsOpened", function () {
    const heroCard = document.querySelector(".hero-section .reveal-item");
    if (heroCard) {
      showImmediately(heroCard);
    }
  });

  /* ---------------------------------------------------------
     2. Subtle Ambient Gold Particles
  --------------------------------------------------------- */
  const canvas = document.getElementById("gold-particles");
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  const PARTICLE_COUNT = window.innerWidth < 640 ? 22 : 38;

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  }

  function createParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.9,
      vy: -(0.12 + Math.random() * 0.28),
      vx: (Math.random() - 0.5) * 0.16,
      alpha: 0.18 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2
    };
  }

  function initParticles() {
    resizeCanvas();
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      particles.push(createParticle());
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.y += p.vy;
      p.x += p.vx;
      p.phase += 0.015;

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const glowAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(232, 214, 163, " + glowAlpha.toFixed(3) + ")";
      ctx.fill();
    }

    window.requestAnimationFrame(animateParticles);
  }

  initParticles();
  window.addEventListener("resize", resizeCanvas);
  window.requestAnimationFrame(animateParticles);
})();

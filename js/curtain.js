/**
 * Cinematic Theatre Curtain Entrance Controller
 * Parts the left and right emerald velvet curtains on tap and starts background music.
 */
(function () {
  "use strict";

  const overlay = document.getElementById("curtain-overlay");
  const openBtn = document.getElementById("open-invitation-btn");
  const musicBtn = document.getElementById("music-toggle-btn");

  if (!overlay || !openBtn) return;

  let opened = false;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function revealInvitation() {
    overlay.classList.add("is-opened");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("curtain-locked");

    if (musicBtn) {
      musicBtn.classList.remove("is-hidden");
    }

    document.dispatchEvent(new CustomEvent("royalCurtainsOpened"));
  }

  function handleOpenInvitation() {
    if (opened) return;
    opened = true;

    // Start music synchronously inside the tap/click gesture for mobile compatibility
    if (window.RoyalWeddingMusic && typeof window.RoyalWeddingMusic.start === "function") {
      window.RoyalWeddingMusic.start();
    }

    overlay.classList.add("is-opening");

    const curtainDuration = prefersReducedMotion ? 50 : 1950;
    window.setTimeout(revealInvitation, curtainDuration);
  }

  openBtn.addEventListener("click", handleOpenInvitation);
})();

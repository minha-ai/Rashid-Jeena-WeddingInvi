
/**
 * Arabic Wedding Background Music Controller
 * Starts only on curtain tap, never restarts on scroll,
 * handles missing audio gracefully.
 */
(function () {
  "use strict";

  const audio = document.getElementById("wedding-audio");
  const toggleBtn = document.getElementById("music-toggle-btn");
  const statusLabel = document.getElementById("music-status-label");

  if (!audio || !toggleBtn) return;

  // Updated music file
  audio.src = "zariya.mp3";
  audio.load();

  let isAvailable = true;
  let fadeTimer = null;
  const TARGET_VOLUME = 0.55;

  function setUI(playing, available) {
    if (!available) {
      toggleBtn.classList.remove("is-playing");
      toggleBtn.classList.add("is-unavailable");
      toggleBtn.setAttribute("aria-pressed", "false");
      toggleBtn.setAttribute("aria-label", "Wedding music file unavailable");
      if (statusLabel) statusLabel.textContent = "No Audio";
      return;
    }

    toggleBtn.classList.toggle("is-playing", playing);
    toggleBtn.setAttribute("aria-pressed", playing ? "true" : "false");
    toggleBtn.setAttribute(
      "aria-label",
      playing ? "Pause wedding music" : "Play wedding music"
    );

    if (statusLabel) {
      statusLabel.textContent = playing ? "Playing" : "Paused";
    }
  }

  function fadeInVolume() {
    window.clearInterval(fadeTimer);
    audio.volume = 0.05;

    fadeTimer = window.setInterval(function () {
      if (audio.volume < TARGET_VOLUME) {
        audio.volume = Math.min(
          TARGET_VOLUME,
          audio.volume + 0.05
        );
      } else {
        window.clearInterval(fadeTimer);
      }
    }, 90);
  }

  function markUnavailable() {
    isAvailable = false;
    setUI(false, false);
  }

  audio.addEventListener("error", markUnavailable);

  function startMusic() {
    if (!isAvailable || !audio.paused) return;

    const playPromise = audio.play();

    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(function () {
          fadeInVolume();
          setUI(true, true);
        })
        .catch(function () {
          setUI(false, isAvailable);
        });
    } else {
      fadeInVolume();
      setUI(true, true);
    }
  }

  function toggleMusic() {
    if (!isAvailable) return;

    if (audio.paused) {
      startMusic();
    } else {
      window.clearInterval(fadeTimer);
      audio.pause();
      setUI(false, true);
    }
  }

  toggleBtn.addEventListener("click", toggleMusic);

  window.RoyalWeddingMusic = {
    start: startMusic,
    toggle: toggleMusic
  };
})();

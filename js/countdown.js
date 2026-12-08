/**
 * Live Wedding Countdown Timer
 * Target: Sunday, 03 January 2027 at 12:00 PM IST (+05:30)
 */
(function () {
  "use strict";

  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");
  const gridEl = document.getElementById("countdown-grid");
  const completeEl = document.getElementById("countdown-complete");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl || !gridEl || !completeEl) {
    return;
  }

  const TARGET_TIMESTAMP = new Date("2027-01-03T12:00:00+05:30").getTime();
  let timerId = null;

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = TARGET_TIMESTAMP - now;

    if (diff <= 0) {
      gridEl.hidden = true;
      completeEl.hidden = false;
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  updateCountdown();
  timerId = window.setInterval(updateCountdown, 1000);
})();

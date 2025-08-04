(function () {
  const timeDisplay = document.getElementById("time-display");
  const formatToggle = document.getElementById("format-toggle");
  const secondsToggle = document.getElementById("seconds-toggle");
  const formatIcon = document.getElementById("format-icon");
  const formatText = document.getElementById("format-text");
  const secondsIcon = document.getElementById("seconds-icon");
  const secondsText = document.getElementById("seconds-text");
  const ampmText = document.getElementById("ampm-text");
  const ampmIcon = document.getElementById("ampm-icon");

  let use24h = true;
  let showSeconds = true;
  let prevMain = "";
  let prevSeconds = "";

  let hue = 200;
  const hueStep = 0.35;

  function updateHue() {
    hue = (hue + hueStep) % 360;
    document.documentElement.style.setProperty("--hue", hue);
  }

  function pad(n) {
    return n < 10 ? "0" + n : n;
  }

  function getTimeParts(date) {
    let h = date.getHours();
    let ampm = "";
    if (!use24h) {
      ampm = h >= 12 ? "PM" : "AM";
      h = h % 12;
      if (h === 0) h = 12;
    }
    const hour = pad(use24h ? h : h);
    const minute = pad(date.getMinutes());
    const second = pad(date.getSeconds());
    return {
      main: `${hour}:${minute}`,
      seconds: second,
      ampm: ampm || (use24h ? "" : "AM"),
    };
  }

  function makeSegment(char) {
    if (char === ":") {
      const colon = document.createElement("div");
      colon.className = "colon";
      colon.textContent = ":";
      return colon;
    }
    const wrapper = document.createElement("div");
    wrapper.className = "segment";
    const inner = document.createElement("span");
    inner.className = "segment-inner";
    inner.textContent = char;
    wrapper.appendChild(inner);
    return wrapper;
  }

  function renderMain(mainStr) {
    let mainPart = timeDisplay.querySelector(".main-part");
    if (!mainPart) {
      mainPart = document.createElement("div");
      mainPart.className = "flex items-center gap-0 main-part";
      timeDisplay.insertBefore(mainPart, document.getElementById("ampm"));
      for (const ch of mainStr) mainPart.appendChild(makeSegment(ch));
      prevMain = mainStr;
      return;
    }
    if (prevMain.length !== mainStr.length) {
      mainPart.innerHTML = "";
      for (const ch of mainStr) mainPart.appendChild(makeSegment(ch));
      prevMain = mainStr;
      return;
    }
    const segments = mainPart.querySelectorAll(".segment, .colon");
    let idx = 0;
    for (let i = 0; i < mainStr.length; i++) {
      const ch = mainStr[i];
      const target = segments[idx];
      if (!target) { idx++; continue; }
      if (ch === ":") { idx++; continue; }
      const inner = target.querySelector(".segment-inner");
      if (inner && inner.textContent !== ch) {
        target.classList.add("changing");
        setTimeout(() => {
          inner.textContent = ch;
          target.classList.remove("changing");
        }, 180);
      }
      idx++;
    }
    prevMain = mainStr;
  }

  function renderSeconds(secStr) {
    secStr = String(secStr).padStart(2, "0");
    let secondsPart = timeDisplay.querySelector(".seconds-wrapper");
    if (!secondsPart) {
      secondsPart = document.createElement("div");
      secondsPart.className = "seconds-wrapper flex items-center gap-0";
      const colon = document.createElement("div");
      colon.className = "colon";
      colon.textContent = ":";
      secondsPart.appendChild(colon);
      for (const ch of secStr) secondsPart.appendChild(makeSegment(ch));
      const mainPart = timeDisplay.querySelector(".main-part");
      if (mainPart) mainPart.after(secondsPart);
      prevSeconds = secStr;
      return;
    }
    const digits = secondsPart.querySelectorAll(".segment");
    for (let i = 0; i < secStr.length; i++) {
      const ch = secStr[i];
      const target = digits[i];
      if (!target) continue;
      const inner = target.querySelector(".segment-inner");
      if (inner && inner.textContent !== ch) {
        target.classList.add("changing");
        setTimeout(() => {
          inner.textContent = ch;
          target.classList.remove("changing");
        }, 180);
      }
    }
    prevSeconds = secStr;
  }

  function updateDisplay() {
    if (document.visibilityState === "hidden") return;
    const now = new Date();
    const { main, seconds, ampm } = getTimeParts(now);

    renderMain(main);
    renderSeconds(seconds);

    // AM/PM
    if (!use24h) {
      ampmText.textContent = ampm;
      ampmIcon.textContent = ampm === "AM" ? "☀️" : "🌙";
    } else {
      ampmText.textContent = "";
      ampmIcon.textContent = "";
    }

    // format badge
    formatIcon.textContent = use24h ? "24H" : "12H";
    // formatText.textContent = use24h ? "24-hour" : "12-hour";

    // seconds badge
    secondsIcon.textContent = showSeconds ? "ON" : "OFF";
    secondsText.textContent = showSeconds ? "Seconds" : "Seconds";

    // show/hide seconds smoothly
    const secEl = timeDisplay.querySelector(".seconds-wrapper");
    if (secEl) {
      if (showSeconds) {
        secEl.classList.remove("seconds-hidden");
      } else {
        secEl.classList.add("seconds-hidden");
      }
    }

    updateHue();
  }

  // initial
  updateDisplay();
  setInterval(updateDisplay, 1000);

  formatToggle.addEventListener("click", () => {
    use24h = !use24h;
    timeDisplay.classList.add("scale-[1.03]");
    setTimeout(() => timeDisplay.classList.remove("scale-[1.03]"), 150);
    updateDisplay();
  });

  secondsToggle.addEventListener("click", () => {
    showSeconds = !showSeconds;
    timeDisplay.classList.add("pulse");
    setTimeout(() => timeDisplay.classList.remove("pulse"), 200);
    updateDisplay();
  });

  timeDisplay.addEventListener("click", () => {
    showSeconds = !showSeconds;
    updateDisplay();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") updateDisplay();
  });
})();

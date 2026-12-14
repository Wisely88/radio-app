(() => {
  "use strict";

  const version = "20261214-obsidian-2";
  const MODE_SWITCH_KEY = "dreamfm-mode-switch-target-v1";

  // Capture scene selections before multimode.js handles the click. This lets the
  // next document distinguish a deliberate scene switch from a normal refresh.
  document.addEventListener("click", event => {
    const button = event.target.closest?.("[data-mm-scene]");
    if (!button) return;
    const target = button.dataset.mmScene || "auto";
    sessionStorage.setItem(MODE_SWITCH_KEY, target);
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, true);

  const switchedTo = sessionStorage.getItem(MODE_SWITCH_KEY);
  if (switchedTo && "scrollRestoration" in history) history.scrollRestoration = "manual";

  // Unified Obsidian Studio stylesheet is loaded statically via index.html.
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./sw.js", { scope: "./" })
      .catch(error => console.warn("Dream FM offline shell unavailable", error));
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `${src}?v=${version}`;
      script.onload = resolve;
      script.onerror = reject;
      document.body.appendChild(script);
    });
  }

  function settleSceneScroll(target) {
    if (!target) return;
    const settle = () => {
      if (target === "drive") {
        document.getElementById("radioApp")?.scrollIntoView({ block: "start" });
      } else {
        window.scrollTo(0, 0);
      }
    };

    settle();
    requestAnimationFrame(settle);
    window.setTimeout(settle, 120);
    window.setTimeout(() => {
      settle();
      sessionStorage.removeItem(MODE_SWITCH_KEY);
      if ("scrollRestoration" in history) history.scrollRestoration = "auto";
    }, 420);
  }

  // Mobile full-screen Now-Playing Sheet toggle (tapping bottom mini-player opens full console)
  document.addEventListener("click", event => {
    if (event.target.closest?.("#playerSheetCloseBtn")) {
      document.body.classList.remove("player-sheet-open");
      return;
    }
    if (event.target.closest?.(".dock-station")) {
      document.body.classList.toggle("player-sheet-open");
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && document.body.classList.contains("player-sheet-open")) {
      document.body.classList.remove("player-sheet-open");
    }
  });

  loadScript("scripts/on-demand-core.js")
    .then(() => loadScript("scripts/multimode.js"))
    .then(() => loadScript("scripts/play-queue.js"))
    .then(() => loadScript("scripts/scene-entry-fix.js"))
    .then(() => loadScript("scripts/ipod-mobile.js"))
    .then(() => settleSceneScroll(switchedTo))
    .catch(error => console.error("Dream FM UI bootstrap failed", error));
})();

/* Scroll driver for the GolfDeck trailer greybox.
   - Keeps stage-1 headline and CTA in plain HTML before the 3D loads.
   - Lazy-loads Three.js and the scene after first paint.
   - Drives one reversible timeline from native scroll with exponential damping.
   - Falls back to static stages without WebGL, with reduced motion, or on failure. */

export const STAGE_BOUNDS = [0, 0.13, 0.34, 0.54, 0.72, 0.92, 1];

const DAMPING = 5.4; // per second
const OVERLAY_FADE = 0.02; // in timeline units
const STAGE_TARGETS = [0.05, 0.24, 0.44, 0.63, 0.82, 0.975];

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return false;
    const lose = gl.getExtension("WEBGL_lose_context");
    if (lose) lose.loseContext();
    return true;
  } catch {
    return false;
  }
}

function stageOn(index, t) {
  const a = STAGE_BOUNDS[index - 1];
  const b = STAGE_BOUNDS[index];
  const f = OVERLAY_FADE;
  if (index === 1) return 1 - smoothstep(b - f, b, t);
  if (index === 6) return smoothstep(a, a + f, t);
  return smoothstep(a, a + f, t) * (1 - smoothstep(b - f, b, t));
}

export function initTrailer({ root, sceneConfig = {}, onProgress } = {}) {
  if (!root) return;
  const canvas = root.querySelector(".trailer__canvas");
  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const stageEls = Array.from(root.querySelectorAll("[data-stage]"));
  const dotEls = Array.from(root.querySelectorAll("[data-stage-dot]"));
  const progressEls = Array.from(root.querySelectorAll("[data-progress-bar]"));

  let sceneHandle = null;
  let mode = "idle"; // idle | loading | live | static
  let raf = 0;
  let current = 0;
  let target = 0;
  let lastTime = 0;
  let visible = true;
  let disposed = false;
  let resizeObserver = null;
  let intersectionObserver = null;

  function setOverlay(t) {
    root.style.setProperty("--progress", t.toFixed(4));
    for (const el of stageEls) {
      const index = Number(el.dataset.stage);
      if (!index) continue;
      const a = STAGE_BOUNDS[index - 1];
      const b = STAGE_BOUNDS[index];
      const on = stageOn(index, t);
      const p = clamp01((t - a) / (b - a));
      el.style.setProperty("--on", on.toFixed(3));
      el.style.setProperty("--p", p.toFixed(3));
      const active = on > 0.4;
      el.dataset.active = active ? "true" : "false";
      el.inert = !active;
      el.setAttribute("aria-hidden", active ? "false" : "true");
    }
    for (const dot of dotEls) {
      const index = Number(dot.dataset.stageDot);
      const active = stageOn(index, t) > 0.4;
      dot.dataset.active = active ? "true" : "false";
      if (dot.setAttribute) dot.setAttribute("aria-current", active ? "step" : "false");
    }
    for (const bar of progressEls) {
      bar.style.transform = `scaleX(${clamp01(t).toFixed(4)})`;
    }
    if (onProgress) onProgress(t);
  }

  function readScroll() {
    if (mode !== "live") return;
    const total = root.offsetHeight - window.innerHeight;
    const top = root.getBoundingClientRect().top;
    target = total > 0 ? clamp01(-top / total) : 0;
  }

  function frame(now) {
    if (mode !== "live" || disposed) return;
    raf = 0;
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;
    const k = 1 - Math.exp(-DAMPING * dt);
    current += (target - current) * k;
    if (Math.abs(target - current) < 0.00035) current = target;
    setOverlay(current);
    if (sceneHandle) {
      sceneHandle.update(current, now / 1000);
      sceneHandle.render();
    }
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    else lastTime = 0;
  }

  function ensureLoop() {
    if (mode !== "live" || raf || !visible || document.hidden) return;
    lastTime = 0;
    raf = requestAnimationFrame(frame);
  }

  function onScroll() {
    readScroll();
    ensureLoop();
  }

  function onVisibility() {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    } else {
      ensureLoop();
    }
  }

  function onResize() {
    readScroll();
    if (sceneHandle) sceneHandle.resize();
    ensureLoop();
  }

  function onGoto(event) {
    const btn = event.currentTarget;
    const index = Number(btn.dataset.gotoStage);
    if (!index || mode !== "live") return;
    const total = root.offsetHeight - window.innerHeight;
    const top = window.scrollY + root.getBoundingClientRect().top;
    const dest = top + STAGE_TARGETS[index - 1] * total;
    window.scrollTo({ top: dest, behavior: reduceQuery.matches ? "auto" : "smooth" });
  }

  const gotoEls = Array.from(root.querySelectorAll("[data-goto-stage]"));
  for (const el of gotoEls) el.addEventListener("click", onGoto);

  function teardownLive() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (sceneHandle) {
      try {
        sceneHandle.dispose();
      } catch {
        /* ignore dispose errors */
      }
      sceneHandle = null;
    }
  }

  function goStatic() {
    teardownLive();
    mode = "static";
    root.classList.remove("is-loading", "is-live", "is-ready");
    root.classList.add("is-static");
    setOverlay(0);
    stageEls.forEach((el) => {
      el.inert = false;
    });
  }

  async function goLive() {
    if (mode === "loading" || mode === "live" || disposed) return;
    if (reduceQuery.matches || !hasWebGL()) {
      goStatic();
      return;
    }
    mode = "loading";
    root.classList.add("is-loading");
    root.classList.remove("is-static");
    setOverlay(0);
    try {
      // Let the headline and CTA paint before the module graph starts loading.
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 40)));
      const mod = await import("./scene.js");
      if (disposed) return;
      if (!canvas) throw new Error("Missing canvas");
      sceneHandle = await mod.createScene({ canvas, root, config: sceneConfig });
      if (disposed) {
        sceneHandle.dispose();
        sceneHandle = null;
        return;
      }
      mode = "live";
      root.classList.add("is-live");
      root.classList.remove("is-loading");
      readScroll();
      current = target;
      setOverlay(current);
      sceneHandle.resize();
      sceneHandle.update(current, performance.now() / 1000);
      sceneHandle.render();
      // Reveal the canvas on the next frame so the fade runs.
      requestAnimationFrame(() => root.classList.add("is-ready"));
      ensureLoop();
    } catch (error) {
      // Any failure falls back to the static stages. No console noise for visitors.
      goStatic();
      if (window.__GOLFDECK_DEBUG__) console.warn("[trailer] static fallback", error);
    }
  }

  function onReduceChange() {
    if (reduceQuery.matches) {
      goStatic();
    } else if (mode === "static") {
      window.location.reload();
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  if (reduceQuery.addEventListener) reduceQuery.addEventListener("change", onReduceChange);

  if ("IntersectionObserver" in window) {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          if (visible) ensureLoop();
          else if (raf) {
            cancelAnimationFrame(raf);
            raf = 0;
          }
        }
      },
      { rootMargin: "10% 0px" }
    );
    intersectionObserver.observe(root);
  }

  if ("ResizeObserver" in window && canvas) {
    resizeObserver = new ResizeObserver(() => {
      if (sceneHandle) {
        sceneHandle.resize();
        ensureLoop();
      }
    });
    resizeObserver.observe(root);
  }

  goLive();

  return {
    destroy() {
      disposed = true;
      teardownLive();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      if (reduceQuery.removeEventListener) reduceQuery.removeEventListener("change", onReduceChange);
      if (intersectionObserver) intersectionObserver.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      for (const el of gotoEls) el.removeEventListener("click", onGoto);
    },
  };
}

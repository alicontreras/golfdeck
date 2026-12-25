/* Horizontal scroll showcase driver for the "Escenarios" section.
   - Vertical scroll through a tall rail slides the category panels sideways
     and moves the 3D venue strip behind the fixed open trailer.
   - The 3D scene is lazy-loaded when the section approaches the viewport.
   - Falls back to a static category list without WebGL, with reduced motion, or on failure. */

const DAMPING = 6.0; // per second
const HOLD = 0.12; // fraction of each step held at both ends

const clamp01 = (v) => Math.min(1, Math.max(0, v));

function placePos(raw, n) {
  const s = clamp01(raw) * (n - 1);
  const i = Math.min(n - 2, Math.floor(s));
  const u = s - i;
  const t = clamp01((u - HOLD) / (1 - 2 * HOLD));
  return i + t * t * (3 - 2 * t);
}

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

export function initPlaces({ root, sceneConfig = {} } = {}) {
  if (!root) return;
  const rail = root.querySelector("[data-places-rail]");
  const pin = root.querySelector("[data-places-pin]");
  const canvas = root.querySelector(".p4-places__canvas");
  const track = root.querySelector("[data-places-track]");
  const skyEls = Array.from(root.querySelectorAll("[data-place-sky]"));
  const panels = Array.from(root.querySelectorAll("[data-place-panel]"));
  const gotoEls = Array.from(root.querySelectorAll("[data-goto-place]"));
  const countEl = root.querySelector("[data-places-count]");
  const barEl = root.querySelector("[data-places-bar]");
  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const N = panels.length || 5;

  let sceneHandle = null;
  let mode = "idle"; // idle | loading | live | static
  let raf = 0;
  let current = 0;
  let target = 0;
  let currentPlace = -1;
  let lastTime = 0;
  let visible = true;
  let disposed = false;
  let nearObserver = null;
  let viewObserver = null;
  let resizeObserver = null;

  function readScroll() {
    if (!rail) return;
    const total = rail.offsetHeight - window.innerHeight;
    const top = rail.getBoundingClientRect().top;
    target = total > 0 ? clamp01(-top / total) : 0;
  }

  function apply(pos, time) {
    const f = placePos(pos, N);
    if (track) track.style.transform = `translate3d(${(-f * 100).toFixed(3)}%, 0, 0)`;
    for (let i = 0; i < skyEls.length; i += 1) {
      skyEls[i].style.opacity = clamp01(1 - Math.abs(f - i)).toFixed(3);
    }
    if (barEl) barEl.style.transform = `scaleX(${clamp01(pos).toFixed(4)})`;
    const nearest = Math.min(N - 1, Math.max(0, Math.round(f)));
    if (nearest !== currentPlace) {
      currentPlace = nearest;
      root.dataset.place = String(nearest);
      if (countEl) countEl.textContent = `[ ${String(nearest + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")} ]`;
      for (const el of gotoEls) {
        const on = Number(el.dataset.gotoPlace) === nearest;
        el.dataset.active = on ? "true" : "false";
        el.setAttribute("aria-current", on ? "true" : "false");
      }
    }
    if (sceneHandle) {
      sceneHandle.update(f / (N - 1), time);
      sceneHandle.render();
    }
  }

  function frame(now) {
    if (mode !== "live" || disposed) return;
    raf = 0;
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;
    const k = 1 - Math.exp(-DAMPING * dt);
    current += (target - current) * k;
    if (Math.abs(target - current) < 0.00035) current = target;
    apply(current, now / 1000);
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
    const index = Number(event.currentTarget.dataset.gotoPlace);
    if (Number.isNaN(index) || !rail) return;
    const total = rail.offsetHeight - window.innerHeight;
    const top = window.scrollY + rail.getBoundingClientRect().top;
    window.scrollTo({ top: top + (index / (N - 1)) * total, behavior: reduceQuery.matches ? "auto" : "smooth" });
  }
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
    readScroll();
    current = target;
    try {
      const mod = await import("./scene.js");
      if (disposed) return;
      if (!canvas) throw new Error("Missing canvas");
      sceneHandle = await mod.createScene({ canvas, root: pin, config: { ...sceneConfig, places: true } });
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
      sceneHandle.resize();
      apply(current, performance.now() / 1000);
      requestAnimationFrame(() => root.classList.add("is-ready"));
      ensureLoop();
    } catch (error) {
      goStatic();
      if (window.__GOLFDECK_DEBUG__) console.warn("[places] static fallback", error);
    }
  }

  function onReduceChange() {
    if (reduceQuery.matches) goStatic();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  if (reduceQuery.addEventListener) reduceQuery.addEventListener("change", onReduceChange);

  if ("IntersectionObserver" in window) {
    nearObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && mode === "idle") goLive();
        }
      },
      { rootMargin: "80% 0px" }
    );
    nearObserver.observe(root);

    viewObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          if (visible) {
            ensureLoop();
          } else {
            if (raf) cancelAnimationFrame(raf);
            raf = 0;
            // settled off-screen state so returning to the rail starts cleanly
            readScroll();
            current = target;
          }
        }
      },
      { rootMargin: "10% 0px" }
    );
    viewObserver.observe(root);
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

  if (reduceQuery.matches || !hasWebGL()) goStatic();

  return {
    destroy() {
      disposed = true;
      teardownLive();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      if (reduceQuery.removeEventListener) reduceQuery.removeEventListener("change", onReduceChange);
      if (nearObserver) nearObserver.disconnect();
      if (viewObserver) viewObserver.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      for (const el of gotoEls) el.removeEventListener("click", onGoto);
    },
  };
}

const TIPOS = {
  fraunces: "Fraunces",
  newsreader: "Newsreader",
  caslon: "Libre Caslon Display",
  dmserif: "DM Serif Display",
  bodoni: "Bodoni Moda 760",
  gloock: "Gloock",
  literata: "Literata",
  sourceserif: "Source Serif 4",
  petrona: "Petrona",
  spectral: "Spectral",
  baskervville: "Baskervville",
};
function playIntro() {
  const d = document.documentElement;
  if (!d.classList.contains("is-intro")) return;
  const trailer = document.querySelector("[data-trailer]");
  const intro = trailer && trailer.querySelector(".p4-intro");
  const veil = trailer && trailer.querySelector(".p4-intro__bg");
  const logo = trailer && trailer.querySelector(".p4-intro__logo");
  const target = trailer && trailer.querySelector(".p4-nav__brand img");
  const stage = trailer && trailer.querySelector(".stage--hero");
  const hero = trailer && trailer.querySelector(".p4-hero");
  if (!intro || !veil || !logo || !target || !stage || !hero || typeof logo.animate !== "function") {
    d.classList.remove("is-intro");
    return;
  }
  const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
  const GLIDE = "cubic-bezier(0.65, 0, 0.35, 1)";
  const anims = [];
  const timers = [];
  let over = false;

  const cleanup = () => {
    window.removeEventListener("wheel", skip);
    window.removeEventListener("touchmove", skip);
    window.removeEventListener("keydown", skip);
    window.removeEventListener("scroll", skip);
    window.removeEventListener("resize", skip);
  };
  const finishNow = () => {
    if (over) return;
    over = true;
    timers.forEach(clearTimeout);
    anims.forEach((a) => {
      try {
        a.cancel();
      } catch (e) {
        /* ignore */
      }
    });
    cleanup();
    d.classList.remove("is-intro");
    intro.style.display = "none";
  };
  function skip() {
    finishNow();
  }

  window.addEventListener("wheel", skip, { passive: true });
  window.addEventListener("touchmove", skip, { passive: true });
  window.addEventListener("keydown", skip);
  window.addEventListener("scroll", skip, { passive: true });
  window.addEventListener("resize", skip);

  // Step 1: the brand name appears, centered on the golden sky.
  anims.push(
    logo.animate(
      [
        { opacity: 0, filter: "blur(12px)", transform: "translateY(18px) scale(0.985)" },
        { opacity: 1, filter: "blur(0px)", transform: "translateY(0px) scale(1)" },
      ],
      { duration: 720, delay: 60, easing: EASE, fill: "both" }
    )
  );

  // Step 2: the brand glides up to the header slot while the sky veil fades.
  const MOVE_AT = 980;
  const FLY = 640;
  timers.push(
    setTimeout(() => {
      if (over) return;
      if (trailer.classList.contains("is-static")) {
        finishNow();
        return;
      }
      const lr = logo.getBoundingClientRect();
      const tr = target.getBoundingClientRect();
      if (!lr.height || !tr.height) {
        finishNow();
        return;
      }
      const dx = tr.left + tr.width / 2 - (lr.left + lr.width / 2);
      const dy = tr.top + tr.height / 2 - (lr.top + lr.height / 2);
      const sc = tr.height / lr.height;
      anims.push(
        logo.animate(
          [{ transform: "translate(0px, 0px) scale(1)" }, { transform: `translate(${dx}px, ${dy}px) scale(${sc})` }],
          { duration: FLY, easing: GLIDE, fill: "forwards" }
        )
      );
      anims.push(veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FLY + 30, easing: "ease-in-out", fill: "forwards" }));
    }, MOVE_AT)
  );

  // Step 3: logo has landed in the header; reveal the header and the slogan.
  timers.push(
    setTimeout(() => {
      if (over) return;
      anims.push(stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 480, easing: EASE }));
      anims.push(
        hero.animate(
          [
            { opacity: 0, filter: "blur(10px)", transform: "translateY(24px)" },
            { opacity: 1, filter: "blur(0px)", transform: "translateY(0px)" },
          ],
          { duration: 980, easing: EASE }
        )
      );
      over = true;
      timers.forEach(clearTimeout);
      cleanup();
      d.classList.remove("is-intro");
      intro.style.display = "none";
    }, MOVE_AT + FLY - 20)
  );
}

playIntro();

const tipo = new URLSearchParams(window.location.search).get("tipo");
if (tipo && TIPOS[tipo]) {
  document.body.dataset.tipo = tipo;
  if (tipo !== "fraunces") {
    const badge = document.createElement("a");
    badge.className = "tipo-badge";
    badge.href = "../../docs/brand/tipografias.html";
    badge.target = "_blank";
    badge.rel = "noopener";
    badge.textContent = `Tipografía de prueba: ${TIPOS[tipo]} · Cambiar`;
    document.body.appendChild(badge);
  }
}

import { initTrailer } from "../shared/trailer.js";
import { initPlaces } from "../shared/places.js";

const PALETTE = {
  glass: "#4a6472",
  shell: "#12211b",
  shellTrim: "#22382f",
  shellInner: "#0b1612",
  awningUnder: "#172a22",
  accent: "#c9a24a",
  deck: "#16261f",
  deckEdge: "#263c32",
  led: "#ffbf6e",
  matBase: "#1d3a2a",
  matTurf: "#4f8f5c",
  truck: "#12211b",
  truckTrim: "#22382f",
  truckWood: "#b07a45",
  truckWoodDark: "#6e4626",
  truckGlow: "#ffc47a",
  sofa: "#2a3f35",
  sofaCushion: "#3a5145",
  table: "#1b2a22",
  rug: "#4a5f50",
  plaza: null,
  plant: "#4f7f56",
  plantDark: "#35583b",
  pot: "#9a6a45",
  lantern: "#ffc16a",
  ground: "#3d6b45",
  turfLight: "#6f9f65",
  turfDark: "#2c5538",
  tree: "#1c3a29",
  hill: "#6d6048",
  fog: "#e2b98a",
  sun: "#ffd89a",
  screenSkyTop: "#2f63a8",
  screenSkyMid: "#8fb8de",
  screenSkyLow: "#f3e3bd",
  screenGroundFar: "#4f9358",
  screenGroundNear: "#2c5f39",
  screenFairway: "#6fb86a",
  screenGreen: "#93d27d",
  screenSand: "#f1e0b8",
  screenSun: "#fff0cc",
  screenShadow: "#2f4b6e",
  screenAccent: "#e2bc72",
  sideBg: "#0f1e18",
  sideLine: "#ffcf85",
  sideAccent: "#c9a24a",
  skin: ["#d9a27c", "#b9825d", "#e8bd9a", "#8d5f44", "#c9905f"],
  clothes: ["#f2e7d2", "#1e3040", "#365443", "#a9543a", "#d6bf98", "#283c52", "#764a3a", "#e6d6bb", "#5b6e55"],
  pants: ["#1c2a3a", "#cbb896", "#2a2f2c", "#3a3a36", "#e8dcc4"],
  shoe: "#2a2119",
  hair: ["#1c1614", "#3a2a1e", "#6b4a2c", "#151318", "#8a6a45"],
  cup: "#f7f0e2",
  golfer: "#16293a",
  golferPants: "#e8dcc4",
  golferSkin: "#c9905f",
  golferCap: "#f2ead8",
  club: "#c8ccd6",
  ball: "#fff8ea",
  flag: "#c8503c",
  sand: "#efd6a4",
  waterTop: "#ffe9c2",
  waterBottom: "#dfa771",
  fairwayLight: "#6aa061",
  greenLight: "#7bb06a",
  greenFringe: "#3f7448",
  hillMid: "#4f7450",
};

const LIGHT = {
  exposure: 1.12,
  hemi: 0.85,
  key: 3.1,
  keyColor: "#ffe0b0",
  rim: 0.95,
  fillColor: "#8fb8e0",
  hemiSky: "#d6e4f0",
  hemiGround: "#5a4a32",
  led: 9,
  screen: 6,
  truck: 10,
};

const LIVERY = {
  lockup: "logo-lockup-dark.svg",
  symbol: "logo-symbol-dark.svg",
  lockupLight: "logo-lockup-light.svg",
  symbolLight: "logo-symbol-light.svg",
  panelMaxW: 4.1,
  panelMaxH: 1.0,
  wallMax: 1.04,
  headerMaxW: 3.3,
  headerMaxH: 0.5,
  truckSymbolMax: 0.86,
  bagSymbolMax: 0.2,
};

initTrailer({
  root: document.querySelector("[data-trailer]"),
  sceneConfig: {
    intro: "truck",
    fx: { turf: true, sun: false, dust: true, trees: true, course: true },
    palette: PALETTE,
    light: LIGHT,
    livery: LIVERY,
    camera: {
      keys: [
        { t: 0.0, look: [-2.9, 1.95, 0.25], lookP: [-2.95, 1.95, 0.25], az: 17, el: 5.5, fit: 15.6, fitP: 9.8, aim: 1.35, aimP: 1.9 },
        { t: 0.11, look: [-2.9, 1.95, 0.25], lookP: [-2.95, 1.95, 0.25], az: 17, el: 5.5, fit: 15.6, fitP: 9.8, aim: 1.35, aimP: 1.9 },
        { t: 0.30, look: [-2.2, 1.85, 1.2], lookP: [-2.2, 1.85, 1.2], az: 10, el: 8.5, fit: 15.2, fitP: 9.4, aim: 0.8, aimP: -0.3 },
        { t: 0.38, look: [-2.48, 2.15, 0.35], lookP: [-2.48, 2.15, 0.35], az: 3, el: 3.5, fit: 9.2, fitP: 5.9, aim: 0.2, aimP: -0.3 },
        { t: 0.46, look: [-2.5, 2.25, 0.15], lookP: [-2.5, 2.25, 0.15], az: -2, el: 1.8, fit: 6.9, fitP: 4.0, aim: 0.25, aimP: -0.35 },
        { t: 0.56, look: [-2.48, 2.2, 0.55], lookP: [-2.48, 2.2, 0.55], az: 7, el: 3.2, fit: 6.3, fitP: 3.85, aim: 0.2, aimP: -0.45 },
        { t: 0.67, look: [-2.46, 2.15, 0.7], lookP: [-2.46, 2.15, 0.7], az: 11, el: 4, fit: 6.6, fitP: 4.0, aim: 0.2, aimP: -0.45 },
        { t: 0.80, look: [-0.7, 2.0, 0.6], lookP: [-1.1, 2.0, 0.6], az: 6, el: 6.2, fit: 12.6, fitP: 9.2, aim: 0.15, aimP: -0.4 },
        { t: 0.92, look: [0.58, 1.95, 0.6], lookP: [0.5, 1.95, 0.6], az: 2, el: 7.4, fit: 14.2, fitP: 10.4, aim: -1.0, aimP: -1.35 },
        { t: 1.0, look: [0.6, 1.97, 0.6], lookP: [0.52, 1.97, 0.6], az: 0.5, el: 7.4, fit: 14.4, fitP: 10.6, aim: -1.0, aimP: -1.35 },
      ],
    },
  },
});

const PLACES_CAMERA = { t: 0.0, look: [-2.55, 2.1, 0.6], lookP: [-2.55, 2.15, 0.6], az: 10, el: 6.5, fit: 17.5, fitP: 11.5, aim: 0.15, aimP: -0.6 };

initPlaces({
  root: document.querySelector("[data-places]"),
  sceneConfig: {
    places: true,
    fx: { turf: false, sun: false, dust: false, trees: false, course: false },
    palette: PALETTE,
    light: LIGHT,
    livery: LIVERY,
    camera: { keys: [PLACES_CAMERA, { ...PLACES_CAMERA, t: 1.0 }] },
  },
});

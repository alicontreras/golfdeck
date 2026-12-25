const TIPOS = {
  fraunces: "Fraunces",
  newsreader: "Newsreader",
  caslon: "Libre Caslon Display",
  dmserif: "DM Serif Display",
  bodoni: "Bodoni Moda 760",
  gloock: "Gloock",
};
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

initTrailer({
  root: document.querySelector("[data-trailer]"),
  sceneConfig: {
    intro: "truck",
    fx: { turf: true, sun: false, dust: true, trees: true },
    palette: {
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
    },
    light: {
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
    },
    livery: {
      lockup: "logo-lockup-dark.svg",
      symbol: "logo-symbol-dark.svg",
      panelMaxW: 4.1,
      panelMaxH: 1.0,
      wallMax: 1.04,
      headerMaxW: 3.3,
      headerMaxH: 0.5,
      truckSymbolMax: 0.86,
      bagSymbolMax: 0.2,
    },
    camera: {
      keys: [
        { t: 0.0, look: [-2.9, 1.95, 0.25], lookP: [-2.6, 1.95, 0.25], az: 17, el: 5.5, fit: 15.6, fitP: 7.4, aim: 1.35, aimP: 1.15 },
        { t: 0.11, look: [-2.9, 1.95, 0.25], lookP: [-2.6, 1.95, 0.25], az: 17, el: 5.5, fit: 15.6, fitP: 7.4, aim: 1.35, aimP: 1.15 },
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

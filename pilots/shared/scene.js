/* GolfDeck trailer — shared procedural greybox scroll scene.
   One reversible timeline (0..1) covers six stages:
   1 closed trailer, 2 awning + deck + steps + LEDs, 3 simulator inside,
   4 golfer swings and ball flight, 5 event fills up, 6 finished festival. */

import * as THREE from "three";
import { GLTFLoader } from "./vendor/three/addons/loaders/GLTFLoader.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";

export const STAGE_BOUNDS = [0, 0.13, 0.34, 0.54, 0.72, 0.92, 1];
const S2 = STAGE_BOUNDS[1];
const S3 = STAGE_BOUNDS[2];
const S4 = STAGE_BOUNDS[3];
const S5 = STAGE_BOUNDS[4];
const S6 = STAGE_BOUNDS[5];

const DEG = Math.PI / 180;

const DEFAULT_PALETTE = {
  shell: "#101116",
  shellTrim: "#1e2028",
  shellInner: "#0a0b0f",
  awningUnder: "#15161c",
  accent: "#ff5a1f",
  deck: "#17181e",
  deckEdge: "#262832",
  led: "#ffb765",
  matBase: "#14251b",
  matTurf: "#3d8a4f",
  monitor: "#20222b",
  chrome: "#9aa0ad",
  screenSkyTop: "#1c56c4",
  screenSkyMid: "#7db4ee",
  screenSkyLow: "#ffe2b8",
  screenGroundFar: "#3d8a55",
  screenGroundNear: "#225c37",
  screenFairway: "#5cb567",
  screenGreen: "#86d274",
  screenSand: "#f1dfb6",
  screenSun: "#fff2cf",
  screenShadow: "#1d3f63",
  sideBg: "#0a1524",
  sideLine: "#7fe0ff",
  sideAccent: "#ffd05a",
  truck: "#111217",
  truckTrim: "#23252d",
  truckWood: "#8f5f31",
  truckWoodDark: "#5e3c1c",
  truckGlow: "#ffbf73",
  sofa: "#262832",
  sofaCushion: "#343746",
  table: "#1c1d23",
  rug: "#2b2233",
  plaza: "#2a2130",
  plant: "#316a45",
  plantDark: "#21492f",
  pot: "#3d2c25",
  lantern: "#ffb44d",
  skin: ["#d9a27c", "#b9825d", "#e8bd9a", "#8d5f44"],
  clothes: ["#e6dfd2", "#2c3040", "#7d3c3c", "#43584c", "#c9b28a", "#1e1f26", "#5b4a7a"],
  pants: ["#1b1c22", "#2b3040", "#3c3a36", "#23262c"],
  shoe: "#111114",
  hair: ["#1c1614", "#3a2a1e", "#6b4a2c", "#151318"],
  cup: "#e8dcc6",
  golfer: "#16171d",
  golferPants: "#d8cfbd",
  golferSkin: "#c98f6b",
  golferCap: "#f1ece0",
  club: "#c8ccd6",
  ball: "#fff7e8",
  ground: "#221a28",
  tree: "#14111c",
  hill: "#1c1728",
  fog: "#3a2a44",
  sun: "#ffd7a1",
  glass: "#3d5663",
  turfLight: null,
  turfDark: null,
  flag: "#c8503c",
  sand: "#efd6a4",
  waterTop: "#ffe9c2",
  waterBottom: "#dfa771",
  fairwayLight: "#6aa061",
  greenLight: "#7bb06a",
  greenFringe: "#3f7448",
  hillMid: "#4f7450",
};

const DEFAULT_LIGHT = {
  exposure: 1.08,
  hemi: 0.6,
  key: 2.4,
  rim: 0.9,
  led: 10,
  screen: 7,
  truck: 12,
  keyColor: "#ffd6ad",
  fillColor: "#7a8cff",
  hemiSky: "#b9a8ff",
  hemiGround: "#2b1c24",
};

const DEFAULT_LIVERY = {
  wordmark: "GOLFDECK",
  font: '"Big Shoulders", sans-serif',
  weight: 800,
  tracking: 0.04,
  color: null,
  // Optional outlined logo SVGs (resolved relative to the page). When absent, text fallback is used.
  lockup: null,
  symbol: null,
  panelMaxW: 4.05,
  panelMaxH: 0.95,
  wallMax: 1.42,
  headerMaxW: 3.5,
  headerMaxH: 0.52,
  truckSymbolMax: 0.92,
  bagSymbolMax: 0.21,
};

const CAMERA_KEYS = [
  { t: 0.0, look: [-2.45, 1.95, 0.25], az: 17, el: 6, fit: 9.8, fitP: 6.4, aim: 0, aimP: 0.3 },
  { t: 0.11, look: [-2.45, 1.95, 0.25], az: 13, el: 7, fit: 9.8, fitP: 6.4, aim: 0, aimP: 0.3 },
  { t: 0.24, look: [-2.45, 1.8, 1.45], az: 9, el: 10, fit: 13.6, fitP: 8.8, aim: -0.1, aimP: 0.3 },
  { t: 0.34, look: [-2.48, 2.15, 0.35], az: 3, el: 3.5, fit: 8.4, fitP: 5.6, aim: 0, aimP: 0.2 },
  { t: 0.46, look: [-2.5, 2.25, 0.15], az: -2, el: 1.8, fit: 6.4, fitP: 3.95, aim: 0.1, aimP: 0.4 },
  { t: 0.56, look: [-2.48, 2.2, 0.55], az: 7, el: 3.2, fit: 5.6, fitP: 3.75, aim: 0, aimP: 0.5 },
  { t: 0.67, look: [-2.46, 2.15, 0.7], az: 11, el: 4, fit: 5.9, fitP: 3.9, aim: 0, aimP: 0.5 },
  { t: 0.80, look: [-0.7, 2.0, 0.6], az: 6, el: 6.2, fit: 11.8, fitP: 8.4, aim: 0.1, aimP: 0.4 },
  { t: 0.92, look: [0.58, 1.95, 0.6], az: 2, el: 7.4, fit: 13.6, fitP: 9.5, aim: 0.1, aimP: 0.4 },
  { t: 1.0, look: [0.6, 1.97, 0.6], az: 0.5, el: 7.4, fit: 13.8, fitP: 9.6, aim: 0.1, aimP: 0.4 },
];

/* ---------- math helpers ---------- */

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp01((t - a) / (b - a));
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeInOutSine = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInCubic = (t) => t * t * t;
const easeOutBack = (t, s = 1.35) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- generated textures ---------- */

function makeGlowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.22, "rgba(255,255,255,0.62)");
  g.addColorStop(0.5, "rgba(255,255,255,0.18)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return c;
}

function makeWordmarkCanvas(text, livery, color, w = 1024, h = 288) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  let size = h * 0.74;
  const applyFont = () => {
    ctx.font = `${livery.weight} ${size}px ${livery.font}`;
    if ("letterSpacing" in ctx) ctx.letterSpacing = `${Math.round(size * livery.tracking)}px`;
  };
  applyFont();
  const maxW = w * 0.9;
  let guard = 0;
  while (ctx.measureText(text).width > maxW && size > 18 && guard < 40) {
    size *= 0.93;
    applyFont();
    guard += 1;
  }
  ctx.fillText(text, w / 2 + (size * livery.tracking) / 2, h / 2 + size * 0.04);
  return c;
}

function makeScreenCanvas() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 600;
  return c;
}

function drawScreen(canvas, P, flight) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const f = clamp01(flight);

  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.62);
  sky.addColorStop(0, P.screenSkyTop);
  sky.addColorStop(0.62, P.screenSkyMid);
  sky.addColorStop(1, P.screenSkyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H * 0.64);

  // sun
  const sx = W * 0.74;
  const sy = H * 0.36;
  const sunGlow = ctx.createRadialGradient(sx, sy, 4, sx, sy, 190);
  sunGlow.addColorStop(0, P.screenSun);
  sunGlow.addColorStop(0.16, P.screenSun);
  sunGlow.addColorStop(0.2, "rgba(255,244,214,0.5)");
  sunGlow.addColorStop(1, "rgba(255,244,214,0)");
  ctx.fillStyle = sunGlow;
  ctx.fillRect(sx - 200, sy - 200, 400, 400);

  // clouds
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  for (const [cx, cy, rx, ry] of [
    [0.2, 0.16, 0.17, 0.035],
    [0.36, 0.24, 0.12, 0.025],
    [0.82, 0.14, 0.13, 0.03],
    [0.58, 0.1, 0.09, 0.02],
  ]) {
    ctx.beginPath();
    ctx.ellipse(W * cx, H * cy, W * rx, H * ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // far mountains
  ctx.fillStyle = P.screenShadow;
  ctx.beginPath();
  ctx.moveTo(0, H * 0.6);
  ctx.lineTo(W * 0.1, H * 0.45);
  ctx.lineTo(W * 0.22, H * 0.55);
  ctx.lineTo(W * 0.36, H * 0.42);
  ctx.lineTo(W * 0.5, H * 0.54);
  ctx.lineTo(W * 0.62, H * 0.48);
  ctx.lineTo(W * 0.72, H * 0.47);
  ctx.lineTo(W * 0.86, H * 0.4);
  ctx.lineTo(W, H * 0.52);
  ctx.lineTo(W, H * 0.64);
  ctx.lineTo(0, H * 0.64);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  ctx.beginPath();
  ctx.moveTo(W * 0.86, H * 0.4);
  ctx.lineTo(W, H * 0.52);
  ctx.lineTo(W, H * 0.56);
  ctx.lineTo(W * 0.9, H * 0.48);
  ctx.closePath();
  ctx.fill();

  // ground
  const ground = ctx.createLinearGradient(0, H * 0.58, 0, H);
  ground.addColorStop(0, P.screenGroundFar);
  ground.addColorStop(1, P.screenGroundNear);
  ctx.fillStyle = ground;
  ctx.fillRect(0, H * 0.6, W, H * 0.4);

  // fairway
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(W * 0.38, H);
  ctx.bezierCurveTo(W * 0.42, H * 0.82, W * 0.5, H * 0.68, W * 0.62, H * 0.54);
  ctx.bezierCurveTo(W * 0.68, H * 0.49, W * 0.78, H * 0.5, W * 0.8, H * 0.54);
  ctx.bezierCurveTo(W * 0.66, H * 0.62, W * 0.68, H * 0.8, W * 0.76, H);
  ctx.closePath();
  ctx.fillStyle = P.screenFairway;
  ctx.fill();
  ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,0.075)";
  for (let i = -3; i < 8; i += 1) {
    ctx.beginPath();
    ctx.moveTo(W * 0.32 + i * 0.075 * W, H);
    ctx.lineTo(W * 0.44 + i * 0.075 * W, H * 0.5);
    ctx.lineTo(W * 0.475 + i * 0.075 * W, H * 0.5);
    ctx.lineTo(W * 0.385 + i * 0.075 * W, H);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  for (let i = -3; i < 8; i += 1) {
    ctx.beginPath();
    ctx.moveTo(W * 0.36 + i * 0.075 * W, H);
    ctx.lineTo(W * 0.46 + i * 0.075 * W, H * 0.5);
    ctx.lineTo(W * 0.475 + i * 0.075 * W, H * 0.5);
    ctx.lineTo(W * 0.385 + i * 0.075 * W, H);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // left rough bank
  ctx.fillStyle = "rgba(10,40,25,0.35)";
  ctx.beginPath();
  ctx.moveTo(0, H * 0.66);
  ctx.bezierCurveTo(W * 0.2, H * 0.68, W * 0.3, H * 0.8, W * 0.3, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();

  // bunker
  ctx.fillStyle = P.screenSand;
  ctx.beginPath();
  ctx.ellipse(W * 0.53, H * 0.585, 56, 15, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // green
  const gx = W * 0.64;
  const gy = H * 0.545;
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.beginPath();
  ctx.ellipse(gx, gy, 96, 30, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = P.screenGreen;
  ctx.beginPath();
  ctx.ellipse(gx, gy, 84, 25, -0.06, 0, Math.PI * 2);
  ctx.fill();

  // flag
  const fx = gx + 6;
  const fy = gy - 6;
  ctx.strokeStyle = "#f6f2e8";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(fx, fy);
  ctx.lineTo(fx, fy - 58);
  ctx.stroke();
  ctx.fillStyle = P.accent;
  ctx.beginPath();
  ctx.moveTo(fx, fy - 58);
  ctx.lineTo(fx + 34, fy - 48);
  ctx.lineTo(fx, fy - 38);
  ctx.closePath();
  ctx.fill();

  // trees at horizon
  ctx.fillStyle = P.tree;
  for (const [tx, scale] of [
    [0.03, 1.15],
    [0.075, 0.9],
    [0.13, 1.3],
    [0.88, 1.1],
    [0.93, 1.35],
    [0.975, 0.95],
  ]) {
    const baseY = H * 0.61;
    const h = 62 * scale;
    ctx.beginPath();
    ctx.ellipse(W * tx, baseY - h * 0.62, 20 * scale, h * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(W * tx - 3, baseY - h * 0.3, 6, h * 0.34);
  }

  // target reticle on the green
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(gx + 30, gy - 2, 11, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(gx + 30 - 18, gy - 2);
  ctx.lineTo(gx + 30 - 6, gy - 2);
  ctx.moveTo(gx + 30 + 6, gy - 2);
  ctx.lineTo(gx + 30 + 18, gy - 2);
  ctx.stroke();

  // ball flight
  const teeX = W * 0.47;
  const teeY = H * 0.93;
  const landX = gx + 30;
  const landY = gy - 4;
  const ctrlX = W * 0.6;
  const ctrlY = H * 0.02;
  const quad = (u) => {
    const a = (1 - u) * (1 - u);
    const b = 2 * (1 - u) * u;
    const cc = u * u;
    return [a * teeX + b * ctrlX + cc * landX, a * teeY + b * ctrlY + cc * landY];
  };

  if (f > 0.001) {
    // trail
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const drew = Math.max(2, Math.ceil(f * 44));
    for (const [lw, alpha, col] of [
      [15, 0.22, "#ffffff"],
      [6, 0.65, P.screenAccent || "#ffe27a"],
      [2.5, 0.95, "#ffffff"],
    ]) {
      ctx.strokeStyle = col;
      ctx.globalAlpha = alpha * smoothstep(0.0, 0.12, f);
      ctx.lineWidth = lw;
      ctx.beginPath();
      for (let i = 0; i <= drew; i += 1) {
        const [px, py] = quad((i / drew) * f);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const [bx, by] = quad(f);
    const ballGlow = ctx.createRadialGradient(bx, by, 0, bx, by, 30);
    ballGlow.addColorStop(0, "rgba(255,255,255,1)");
    ballGlow.addColorStop(0.3, "rgba(255,240,190,0.75)");
    ballGlow.addColorStop(1, "rgba(255,240,190,0)");
    ctx.fillStyle = ballGlow;
    ctx.fillRect(bx - 32, by - 32, 64, 64);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(bx, by, 6.5, 0, Math.PI * 2);
    ctx.fill();
    if (f >= 0.985) {
      const ring = (f - 0.985) / 0.015;
      ctx.strokeStyle = `rgba(255,255,255,${0.9 * (1 - ring * 0.55)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(landX, landY, 14 + ring * 30, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    // ball waiting on the tee
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.beginPath();
    ctx.arc(teeX, teeY, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // vignette
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(0,0,0,0.34)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // HUD: hole label
  ctx.fillStyle = "rgba(6,12,20,0.55)";
  roundRect(ctx, 28, 26, 252, 50, 12);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 24px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("HOYO 7  ·  PAR 4", 46, 52);
  ctx.fillStyle = "rgba(6,12,20,0.55)";
  roundRect(ctx, W - 178, 26, 150, 50, 12);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.fillText("184 m", W - 158, 52);

  // HUD: data chips after the hit
  const chipAlpha = smoothstep(0.18, 0.5, f);
  if (chipAlpha > 0.01) {
    ctx.globalAlpha = chipAlpha;
    const chips = [
      ["BOLA", "142 km/h"],
      ["SALIDA", "12,4°"],
      ["CARRY", "178 m"],
    ];
    chips.forEach(([label, value], i) => {
      const x = 28 + i * 204;
      const y = H - 92;
      ctx.fillStyle = "rgba(6,12,20,0.62)";
      roundRect(ctx, x, y, 190, 64, 12);
      ctx.fill();
      ctx.fillStyle = P.screenAccent || "#ffe27a";
      ctx.font = "600 15px system-ui, sans-serif";
      ctx.fillText(label, x + 16, y + 21);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 25px system-ui, sans-serif";
      ctx.fillText(value, x + 16, y + 45);
    });
    ctx.globalAlpha = 1;
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function makeSideCanvas(variant) {
  const c = document.createElement("canvas");
  c.width = 260;
  c.height = 500;
  const ctx = c.getContext("2d");
  return { canvas: c, ctx, variant };
}

function drawSideScreen(canvas, P, variant) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  ctx.fillStyle = P.sideBg;
  ctx.fillRect(0, 0, W, H);
  // grid
  ctx.strokeStyle = "rgba(255,255,255,0.07)";
  ctx.lineWidth = 1;
  for (let x = 20; x < W; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 20; y < H; y += 28) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  // header
  ctx.fillStyle = P.sideAccent;
  roundRect(ctx, 20, 22, 54, 10, 5);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  roundRect(ctx, 20, 42, 130, 8, 4);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  roundRect(ctx, 20, 58, 88, 6, 3);
  ctx.fill();

  if (variant === 0) {
    // swing arc graph
    const cx = W / 2;
    const cy = 240;
    const r = 84;
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.85, Math.PI * 2.15);
    ctx.stroke();
    const grad = ctx.createLinearGradient(cx - r, 0, cx + r, 0);
    grad.addColorStop(0, P.sideLine);
    grad.addColorStop(1, P.sideAccent);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.85, Math.PI * 1.62);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.font = "700 34px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("142", cx, cy + 4);
    ctx.font = "500 14px system-ui, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fillText("KM/H", cx, cy + 26);
    // bar chart
    const bars = [0.42, 0.68, 0.55, 0.9, 0.74, 0.5, 0.62];
    bars.forEach((b, i) => {
      const bh = 96 * b;
      ctx.fillStyle = i === 3 ? P.sideAccent : "rgba(127,224,255,0.62)";
      roundRect(ctx, 26 + i * 31, 412 - bh, 19, bh, 5);
      ctx.fill();
    });
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    roundRect(ctx, 26, 432, 200, 7, 3.5);
    ctx.fill();
    roundRect(ctx, 26, 450, 140, 7, 3.5);
    ctx.fill();
  } else {
    // hole map + leaderboard
    ctx.strokeStyle = "rgba(127,224,255,0.75)";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(118, 96);
    ctx.bezierCurveTo(70, 140, 170, 172, 112, 228);
    ctx.bezierCurveTo(78, 262, 156, 290, 140, 330);
    ctx.stroke();
    ctx.fillStyle = "rgba(127,224,255,0.2)";
    ctx.beginPath();
    ctx.ellipse(136, 330, 32, 16, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.sideAccent;
    ctx.beginPath();
    ctx.arc(136, 330, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath();
    ctx.arc(118, 96, 7, 0, Math.PI * 2);
    ctx.fill();

    const rows = [
      ["1", "A. P.", "−4", true],
      ["2", "M. R.", "−3", false],
      ["3", "L. S.", "−2", false],
      ["4", "J. C.", "−1", false],
      ["5", "N. G.", "E", false],
    ];
    rows.forEach(([rank, initials, score, hot], i) => {
      const y = 380 + i * 22 - 6;
      ctx.fillStyle = hot ? "rgba(255,208,90,0.18)" : i % 2 ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.09)";
      roundRect(ctx, 20, y, 220, 19, 5);
      ctx.fill();
      ctx.fillStyle = hot ? P.sideAccent : "rgba(255,255,255,0.7)";
      ctx.font = "600 12px system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(rank, 30, y + 14);
      ctx.fillStyle = "rgba(255,255,255,0.88)";
      ctx.fillText(initials, 54, y + 14);
      ctx.textAlign = "right";
      ctx.fillStyle = hot ? P.sideAccent : "rgba(255,255,255,0.72)";
      ctx.fillText(score, 230, y + 14);
    });
  }
  // scanline sheen
  const sheen = ctx.createLinearGradient(0, 0, 0, H);
  sheen.addColorStop(0, "rgba(255,255,255,0.08)");
  sheen.addColorStop(0.25, "rgba(255,255,255,0)");
  sheen.addColorStop(1, "rgba(0,0,0,0.25)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, H);
}

function makeTruckInteriorCanvas(P) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 224;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 224);
  g.addColorStop(0, "#2a1408");
  g.addColorStop(0.45, P.truckWoodDark);
  g.addColorStop(0.8, P.truckGlow);
  g.addColorStop(1, "#6b3a15");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 224);
  // shelves
  for (const y of [64, 112, 160]) {
    ctx.fillStyle = "rgba(20,10,4,0.55)";
    ctx.fillRect(0, y, 512, 5);
  }
  // bottles and boxes on shelves
  const rng = mulberry32(77);
  for (let i = 0; i < 26; i += 1) {
    const shelf = i % 3;
    const x = 14 + rng() * 470;
    const y = 64 + shelf * 48;
    const bw = 8 + rng() * 9;
    const bh = 16 + rng() * 20;
    ctx.fillStyle = ["rgba(255,220,160,0.55)", "rgba(30,16,8,0.6)", "rgba(255,190,110,0.75)", "rgba(180,60,40,0.6)"][i % 4];
    roundRect(ctx, x, y - bh, bw, bh, 3);
    ctx.fill();
  }
  // hanging lamps
  for (const x of [96, 226, 356, 452]) {
    ctx.strokeStyle = "rgba(15,8,4,0.8)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 22);
    ctx.stroke();
    const lg = ctx.createRadialGradient(x, 32, 2, x, 32, 44);
    lg.addColorStop(0, "rgba(255,244,214,0.95)");
    lg.addColorStop(0.3, "rgba(255,196,110,0.55)");
    lg.addColorStop(1, "rgba(255,180,90,0)");
    ctx.fillStyle = lg;
    ctx.fillRect(x - 46, -12, 92, 92);
  }
  // cook silhouettes
  for (const [x, s] of [
    [138, 1],
    [330, 0.94],
  ]) {
    ctx.fillStyle = "rgba(18,9,5,0.88)";
    ctx.beginPath();
    ctx.ellipse(x, 150, 26 * s, 30 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x, 196, 46 * s, 42 * s, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  }
  return c;
}

function makeTurfCanvas(base, light, dark) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);
  // mowing stripes (diagonal, subtle)
  ctx.save();
  ctx.translate(256, 256);
  ctx.rotate(-Math.PI / 4);
  for (let i = -8; i < 8; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? light : dark;
    ctx.globalAlpha = i % 2 === 0 ? 0.5 : 0.42;
    ctx.fillRect(i * 64, -420, 32, 840);
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  // fine grain
  const rng = mulberry32(555);
  for (let i = 0; i < 2600; i += 1) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.05)";
    ctx.fillRect(rng() * 512, rng() * 512, 2, 2);
  }
  return c;
}

/* ---------- scene ---------- */

export async function createScene({ canvas, root, config = {} }) {
  const P = { ...DEFAULT_PALETTE, ...(config.palette || {}) };
  const L = { ...DEFAULT_LIGHT, ...(config.light || {}) };
  const LIVERY = { ...DEFAULT_LIVERY, ...(config.livery || {}) };
  const FX = { dust: true, sun: true, trees: true, turf: false, ...(config.fx || {}) };
  const PLACES = Boolean(config.places);
  const INTRO = config.intro || null;
  const arrival = INTRO === "truck";
  const CAM = config.camera || {};
  const FOV = CAM.fov || 30;
  const KEYS = CAM.keys || CAMERA_KEYS;

  // Outlined logo SVGs are rasterised on demand by the browser and used as textures.
  const texLoader = new THREE.TextureLoader();
  const loadLiveryTexture = async (url) => {
    if (!url) return null;
    try {
      const tex = await texLoader.loadAsync(new URL(url, document.baseURI).href);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      return tex;
    } catch {
      return null;
    }
  };
  const liveryTex = {
    lockup: await loadLiveryTexture(LIVERY.lockup),
    symbol: await loadLiveryTexture(LIVERY.symbol),
    lockupLight: PLACES ? await loadLiveryTexture(LIVERY.lockupLight) : null,
    symbolLight: PLACES ? await loadLiveryTexture(LIVERY.symbolLight) : null,
  };

  const compact =
    (typeof window !== "undefined" && Math.min(window.innerWidth, window.innerHeight) < 640) ||
    (typeof navigator !== "undefined" && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  const maxDpr = CAM.maxDpr || (compact ? 1.5 : 1.75);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = L.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 180);
  const fogColor = new THREE.Color(P.fog);
  scene.fog = new THREE.Fog(fogColor, 20, 60);

  const meshes = [];
  const glowCanvas = makeGlowTexture();
  const glowTex = new THREE.CanvasTexture(glowCanvas);
  glowTex.colorSpace = THREE.SRGBColorSpace;

  /* lights */
  const hemi = new THREE.HemisphereLight(new THREE.Color(L.hemiSky), new THREE.Color(L.hemiGround), L.hemi);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(new THREE.Color(L.keyColor), L.key);
  keyLight.position.set(8, 10, 8);
  keyLight.target.position.set(-0.5, 1.2, 0.8);
  keyLight.castShadow = true;
  const shadowRes = compact ? 1024 : 2048;
  keyLight.shadow.mapSize.set(shadowRes, shadowRes);
  keyLight.shadow.camera.left = -11;
  keyLight.shadow.camera.right = 11;
  keyLight.shadow.camera.top = 10;
  keyLight.shadow.camera.bottom = -7;
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 34;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.03;
  keyLight.shadow.radius = 3;
  scene.add(keyLight, keyLight.target);

  const rimLight = new THREE.DirectionalLight(new THREE.Color(L.fillColor), L.rim);
  rimLight.position.set(-8, 6, -7);
  scene.add(rimLight);

  /* materials */
  const std = (color, opts = {}) =>
    new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.72, metalness: 0.08, ...opts });

  const M = {
    glass: std(P.glass, { roughness: 0.18, metalness: 0.55 }),
    shell: std(P.shell, { roughness: 0.42, metalness: 0.35 }),
    shellTrim: std(P.shellTrim, { roughness: 0.5, metalness: 0.3 }),
    shellInner: std(P.shellInner, { roughness: 0.95, metalness: 0 }),
    awningUnder: std(P.awningUnder, { roughness: 0.8, metalness: 0.1 }),
    accent: std(P.accent, { roughness: 0.5, metalness: 0.1 }),
    deck: std(P.deck, { roughness: 0.55, metalness: 0.2 }),
    deckEdge: std(P.deckEdge, { roughness: 0.5, metalness: 0.25 }),
    matBase: std(P.matBase, { roughness: 0.95 }),
    matTurf: std(P.matTurf, { roughness: 1 }),
    monitor: std(P.monitor, { roughness: 0.5, metalness: 0.3 }),
    chrome: std(P.chrome, { roughness: 0.25, metalness: 0.85 }),
    tire: std("#0b0b0e", { roughness: 0.95, metalness: 0 }),
    truck: std(P.truck, { roughness: 0.42, metalness: 0.35 }),
    truckTrim: std(P.truckTrim, { roughness: 0.55, metalness: 0.25 }),
    truckWood: std(P.truckWood, { roughness: 0.85, metalness: 0 }),
    truckWoodDark: std(P.truckWoodDark, { roughness: 0.9, metalness: 0 }),
    sofa: std(P.sofa, { roughness: 0.95 }),
    sofaCushion: std(P.sofaCushion, { roughness: 1 }),
    table: std(P.table, { roughness: 0.6, metalness: 0.2 }),
    plant: std(P.plant, { roughness: 0.95 }),
    plantDark: std(P.plantDark, { roughness: 0.95 }),
    pot: std(P.pot, { roughness: 0.85 }),
    ground: std(P.ground, { roughness: 0.95, metalness: 0 }),
    plaza: P.plaza ? std(P.plaza, { roughness: 0.92, metalness: 0 }) : null,
    tree: std(P.tree, { roughness: 1, metalness: 0 }),
    hill: std(P.hill, { roughness: 1, metalness: 0 }),
    skin: P.skin.map((c) => std(c, { roughness: 0.8 })),
    clothes: P.clothes.map((c) => std(c, { roughness: 0.9 })),
    pants: P.pants.map((c) => std(c, { roughness: 0.9 })),
    hair: P.hair.map((c) => std(c, { roughness: 0.95 })),
    shoe: std(P.shoe, { roughness: 0.8 }),
    cup: std(P.cup, { roughness: 0.6 }),
    golfer: std(P.golfer, { roughness: 0.85 }),
    golferPants: std(P.golferPants, { roughness: 0.85 }),
    golferSkin: std(P.golferSkin, { roughness: 0.8 }),
    golferCap: std(P.golferCap, { roughness: 0.85 }),
    club: std(P.club, { roughness: 0.3, metalness: 0.85 }),
  };

  if (liveryTex.symbol) {
    M.bagLogo = new THREE.MeshStandardMaterial({
      map: liveryTex.symbol,
      transparent: true,
      roughness: 0.6,
      metalness: 0,
      depthWrite: false,
    });
  }

  const unitPlane = new THREE.PlaneGeometry(1, 1);
  const makeLiveryMaterial = (tex, { basic = false, fallback = null } = {}) => {
    if (tex) {
      return basic
        ? new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, fog: false, depthWrite: false })
        : new THREE.MeshStandardMaterial({
            map: tex,
            transparent: true,
            roughness: 0.5,
            metalness: 0.05,
            depthWrite: false,
            emissive: new THREE.Color("#ffffff"),
            emissiveMap: tex,
            emissiveIntensity: 0.28,
          });
    }
    if (fallback) return fallback;
    return new THREE.MeshBasicMaterial({ visible: false });
  };
  const fitLiveryPlane = (plane, tex, maxW, maxH, fallbackAspect = 1) => {
    const img = tex && tex.image;
    const aspect = img && img.width && img.height ? img.width / img.height : fallbackAspect;
    let w = maxW;
    let h = maxW / aspect;
    if (h > maxH) {
      h = maxH;
      w = maxH * aspect;
    }
    plane.scale.set(w, h, 1);
  };

  const ledColor = new THREE.Color(P.led);
  M.led = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false, fog: false });
  M.lantern = new THREE.MeshBasicMaterial({ color: new THREE.Color(P.lantern), toneMapped: false });
  M.ball = new THREE.MeshBasicMaterial({ color: new THREE.Color(P.ball), toneMapped: false });
  M.bulb = new THREE.MeshBasicMaterial({ color: new THREE.Color(P.lantern), toneMapped: false });

  const makeGlowMat = (color, additive = true) =>
    new THREE.SpriteMaterial({
      map: glowTex,
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      toneMapped: false,
      fog: false,
    });
  const glowMats = {
    led: makeGlowMat(P.led),
    lantern: makeGlowMat(P.lantern),
    truck: makeGlowMat(P.truckGlow),
    festoon: makeGlowMat(P.lantern),
    screen: makeGlowMat(P.screenSkyMid),
    sun: makeGlowMat(P.sun),
  };

  const addGlow = (parent, mat, x, y, z, sx, sy = sx) => {
    const s = new THREE.Sprite(mat);
    s.position.set(x, y, z);
    s.scale.set(sx, sy, 1);
    parent.add(s);
    return s;
  };

  const mesh = (geo, mat, x = 0, y = 0, z = 0, cast = true, receive = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = receive;
    meshes.push(m);
    return m;
  };
  const rb = (w, h, d, r = 0.04, s = 2) =>
    new RoundedBoxGeometry(w, h, d, s, Math.max(0.001, Math.min(r, Math.min(w, h, d) * 0.45)));

  /* tapered, rounded limb geometry (lathe) shared by people and golfer */
  const geoCache = {};
  const limbGeo = (rTop, rBottom, len, radial = 9) => {
    const key = `limb-${rTop}-${rBottom}-${len}-${radial}`;
    if (geoCache[key]) return geoCache[key];
    const pts = [];
    const cap = 3;
    for (let i = 0; i <= cap; i += 1) {
      const a = -Math.PI / 2 + (i / cap) * (Math.PI / 2);
      pts.push(new THREE.Vector2(Math.max(0.0001, Math.cos(a) * rBottom), -len / 2 + Math.sin(a) * rBottom));
    }
    for (let i = 0; i <= cap; i += 1) {
      const a = (i / cap) * (Math.PI / 2);
      pts.push(new THREE.Vector2(Math.max(0.0001, Math.cos(a) * rTop), len / 2 + Math.sin(a) * rTop));
    }
    geoCache[key] = new THREE.LatheGeometry(pts, radial);
    return geoCache[key];
  };
  const torsoGeo = () => {
    if (geoCache.torso) return geoCache.torso;
    const prof = [
      [0, -0.3], [0.112, -0.3], [0.128, -0.24], [0.138, -0.1], [0.152, 0.05], [0.176, 0.17],
      [0.168, 0.26], [0.125, 0.325], [0.07, 0.36], [0, 0.37],
    ];
    geoCache.torso = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(Math.max(0.0001, r), y)), 12);
    return geoCache.torso;
  };

  /* world ground, trees, hills, sun, dust */
  const world = new THREE.Group();
  scene.add(world);

  let turfTex = null;
  if (FX.turf) {
    turfTex = new THREE.CanvasTexture(makeTurfCanvas(P.ground, P.turfLight || "#6d9a62", P.turfDark || "#2c5538"));
    turfTex.colorSpace = THREE.SRGBColorSpace;
    turfTex.wrapS = turfTex.wrapT = THREE.RepeatWrapping;
    turfTex.repeat.set(7, 7);
    turfTex.anisotropy = 4;
    M.ground.map = turfTex;
    M.ground.color = new THREE.Color("#ffffff");
    M.ground.roughness = 1;
    M.ground.needsUpdate = true;
  }

  const ground = mesh(new THREE.CircleGeometry(70, 48), M.ground, 0, 0, -6, false, true);
  ground.rotation.x = -Math.PI / 2;
  ground.castShadow = false;
  world.add(ground);
  if (PLACES) ground.visible = false; // each venue set brings its own ground

  if (P.plaza) {
    const plaza = mesh(new THREE.CircleGeometry(7.6, 48), M.plaza, -0.3, 0.006, 2.7, false, true);
    plaza.rotation.x = -Math.PI / 2;
    plaza.scale.set(1.12, 0.62, 1);
    plaza.castShadow = false;
    world.add(plaza);
  }

  if (FX.trees && !FX.course) {
    const rng = mulberry32(1234);
    const roundGeo = new THREE.IcosahedronGeometry(1, 1);
    const pineGeo = new THREE.ConeGeometry(1, 2, 7);
    const trunkGeo = new THREE.CylinderGeometry(0.12, 0.16, 1, 6);
    for (let i = 0; i < 18; i += 1) {
      const x = -19 + rng() * 40;
      const z = -11 - rng() * 8;
      const h = 2.8 + rng() * 2.6;
      const pine = rng() > 0.5;
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      const trunk = new THREE.Mesh(trunkGeo, M.tree);
      trunk.scale.set(1.2, h * 0.42, 1.2);
      trunk.position.y = h * 0.21;
      g.add(trunk);
      if (pine) {
        for (let k = 0; k < 2; k += 1) {
          const cone = new THREE.Mesh(pineGeo, M.tree);
          const s = 1 - k * 0.28;
          cone.scale.set(1.45 * s, h * 0.36 * s, 1.45 * s);
          cone.position.y = h * (0.48 + k * 0.24);
          g.add(cone);
        }
      } else {
        for (let k = 0; k < 3; k += 1) {
          const blob = new THREE.Mesh(roundGeo, M.tree);
          const s = h * 0.21 * (1 - k * 0.12);
          blob.scale.set(s * 1.25, s, s * 1.1);
          blob.position.set((k - 1) * h * 0.1, h * (0.62 + k * 0.17), (k % 2) * 0.2 - 0.1);
          g.add(blob);
        }
      }
      world.add(g);
    }
    // bushes along the back
    for (let i = 0; i < 10; i += 1) {
      const x = -12 + i * 2.8 + rng();
      const b = new THREE.Mesh(roundGeo, M.tree);
      const s = 0.4 + rng() * 0.35;
      b.scale.set(s * 1.5, s * 0.75, s);
      b.position.set(x, s * 0.45, -6.8 - rng() * 1.8);
      world.add(b);
    }
    // distant hills
    for (const [hx, hy, hz, sx, sy, sz] of [
      [-16, -1.4, -30, 14, 3.2, 5],
      [0, -1.6, -33, 17, 3.8, 5],
      [16, -1.2, -30, 13, 2.8, 5],
      [34, -1.4, -32, 15, 4.2, 5],
    ]) {
      const hill = new THREE.Mesh(roundGeo, M.hill);
      hill.scale.set(sx, sy, sz);
      hill.position.set(hx, hy, hz);
      world.add(hill);
    }
  }

  const flags = [];
  if (FX.course) {
    /* ---- golf-course dressing: fairway, greens with flags, bunkers, pond, tree line, cart and sign ---- */
    const rng = mulberry32(90210);
    const q = new THREE.Quaternion();
    const m4 = new THREE.Matrix4();
    const vp = new THREE.Vector3();
    const vs = new THREE.Vector3();
    const eul = new THREE.Euler();
    const col = (hex) => new THREE.Color(hex);
    const folBase = col(P.tree);
    const folA = folBase.clone().lerp(col(P.plant || "#4f7f56"), 0.34);
    const folB = folBase.clone().lerp(col(P.plant || "#4f7f56"), 0.62);
    const folC = folBase.clone().lerp(col("#0c1c14"), 0.28);
    const trunkCol = col("#5c4934");
    const pineB = [];
    const blobB = [];
    const trunkB = [];
    const bladeB = [];

    const addTrunkT = (x, z, h, r) => trunkB.push({ x, y: h * 0.34, z, sx: r, sy: h * 0.68, sz: r, color: trunkCol });
    const addPine = (x, z, h, tint = 0) => {
      addTrunkT(x, z, h, 0.2 + h * 0.022);
      const tiers = h > 6.4 ? 4 : 3;
      for (let k = 0; k < tiers; k += 1) {
        const f = k / (tiers - 1);
        const tierH = h * (0.44 - f * 0.12);
        const tierR = h * (0.24 - f * 0.1);
        pineB.push({
          x: x + (rng() - 0.5) * 0.05,
          y: h * (0.45 + f * 0.36),
          z,
          sx: tierR,
          sy: tierH * 0.5,
          sz: tierR,
          ry: rng() * 3,
          color: k % 2 ? (tint ? folB : folA) : tint ? folA : folC,
        });
      }
    };
    const addCypress = (x, z, h) => {
      addTrunkT(x, z, h * 0.5, 0.15);
      pineB.push({ x, y: h * 0.6, z, sx: h * 0.105, sy: h * 0.39, sz: h * 0.105, color: folC });
      pineB.push({ x, y: h * 0.8, z, sx: h * 0.075, sy: h * 0.24, sz: h * 0.075, color: folA });
    };
    const addBroad = (x, z, h) => {
      addTrunkT(x, z, h * 0.86, 0.2 + h * 0.02);
      const r = h * 0.3;
      const offs = [
        [0, 0.68, 0, 1, 0],
        [-0.55, 0.6, 0.18, 0.78, 1],
        [0.56, 0.62, -0.14, 0.76, 0],
        [0.1, 0.84, 0.1, 0.66, 1],
        [-0.2, 0.56, -0.42, 0.66, 2],
      ];
      for (const [ox, oy, oz, sc, ci] of offs) {
        blobB.push({
          x: x + ox * r * 1.3,
          y: oy * h,
          z: z + oz * r * 1.3,
          sx: r * sc * 1.18,
          sy: r * sc * 0.92,
          sz: r * sc * 1.06,
          ry: rng() * 3,
          color: ci === 1 ? folB : ci === 2 ? folC : folA,
        });
      }
    };
    const addBush = (x, z, r, ci = 0) => {
      blobB.push({ x, y: r * 0.62, z, sx: r * 1.45, sy: r * 0.82, sz: r * 1.18, ry: rng() * 3, color: ci ? folB : folA });
    };

    // back tree line: kept low on the left so the hero title sits on clean sky, taller on the right
    const backCount = compact ? 20 : 28;
    for (let i = 0; i < backCount; i += 1) {
      const x = -27 + (i / (backCount - 1)) * 56 + (rng() - 0.5) * 1.6;
      const leftZone = x < 0.8;
      const z = (leftZone ? -17.5 : -15.5) - rng() * 4.5;
      const r = rng();
      if (r < 0.5) addPine(x, z, leftZone ? 3.0 + rng() * 1.3 : 4.2 + rng() * 2.4, rng() > 0.5 ? 1 : 0);
      else if (r < 0.8) addCypress(x, z, leftZone ? 3.2 + rng() * 1.3 : 4.4 + rng() * 2.0);
      else addBroad(x, z, leftZone ? 2.6 + rng() * 1.0 : 3.6 + rng() * 1.6);
    }
    // mid flanks (keep the central fairway open)
    for (const [x, z, h, t] of [
      [-13.2, -5.6, 3.8, 1],
      [-15.8, -7.6, 4.6, 0],
      [-12.4, -9.2, 3.6, 2],
      [-17.6, -5.2, 4.4, 2],
      [-16.4, -10.4, 4.8, 1],
      [8.2, -6.8, 4.4, 3],
      [9.4, -7.8, 3.6, 2],
      [11.4, -5.4, 5.4, 0],
      [13.0, -8.6, 5.6, 1],
      [10.4, -10.2, 4.8, 3],
      [15.2, -6.2, 5.2, 2],
      [6.8, -11.6, 4.8, 0],
      [-6.4, -13.6, 3.6, 2],
      [-1.6, -14.6, 3.4, 0],
    ]) {
      if (t === 0) addPine(x, z, h, rng() > 0.5 ? 1 : 0);
      else if (t === 1) addCypress(x, z, h);
      else if (t === 2) addBroad(x, z, h);
      else addCypress(x, z, h * 0.92);
    }
    // feature trees near the lawn (kept off the hero text area on the left)
    addPine(4.9, -3.8, 4.4, 0);
    addBroad(-8.8, -5.2, 2.9);
    addCypress(7.5, -9.4, 5.2);
    addCypress(8.9, -9.9, 4.6);

    // low bushes and rough
    for (const [x, z, r, ci] of [
      [-11.6, -3.1, 0.46, 0],
      [-9.0, -6.8, 0.52, 1],
      [-5.4, -8.8, 0.5, 0],
      [-1.2, -9.8, 0.48, 1],
      [3.6, -9.8, 0.54, 0],
      [7.0, -5.8, 0.44, 1],
      [9.6, -3.4, 0.42, 0],
      [-6.6, -6.6, 0.4, 1],
      [2.6, -3.5, 0.38, 0],
      [6.0, 1.4, 0.4, 0],
    ]) {
      addBush(x, z, r, ci);
    }
    // fescue tufts
    const bladeCols = [folB, col("#8f9158"), folA];
    for (const [cx, cz, count] of [
      [-10.6, -1.9, 8],
      [-6.4, -2.7, 7],
      [-3.3, -4.9, 6],
      [-0.5, -3.5, 5],
      [3.5, -4.0, 6],
      [4.4, -6.7, 7],
      [6.9, -7.3, 8],
      [7.9, -9.0, 8],
      [-1.9, -8.3, 7],
      [-9.9, -8.5, 6],
      [1.4, -9.3, 6],
      [-11.9, -5.7, 7],
      [-4.9, -10.2, 7],
      [10.6, -3.9, 6],
    ]) {
      for (let i = 0; i < count; i += 1) {
        const s = 0.7 + rng() * 0.9;
        bladeB.push({
          x: cx + (rng() - 0.5) * 1.1,
          y: 0.19 * s,
          z: cz + (rng() - 0.5) * 0.8,
          sx: s,
          sy: s * 1.25,
          sz: s,
          ry: rng() * 3,
          rx: (rng() - 0.5) * 0.35,
          rz: (rng() - 0.5) * 0.35,
          color: bladeCols[i % bladeCols.length],
        });
      }
    }

    const makeInstanced = (geo, items, cast) => {
      if (!items.length) return null;
      const mat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.95, metalness: 0 });
      const im = new THREE.InstancedMesh(geo, mat, items.length);
      items.forEach((it, i) => {
        eul.set(it.rx || 0, it.ry || 0, it.rz || 0);
        q.setFromEuler(eul);
        vp.set(it.x, it.y, it.z);
        vs.set(it.sx, it.sy, it.sz);
        m4.compose(vp, q, vs);
        im.setMatrixAt(i, m4);
        if (it.color) im.setColorAt(i, it.color);
      });
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.castShadow = Boolean(cast);
      im.receiveShadow = false;
      im.frustumCulled = false;
      world.add(im);
      return im;
    };
    makeInstanced(new THREE.CylinderGeometry(0.72, 1, 1, 6), trunkB, true);
    makeInstanced(new THREE.ConeGeometry(1, 2, 8), pineB, true);
    makeInstanced(new THREE.IcosahedronGeometry(1, 1), blobB, true);
    makeInstanced(new THREE.ConeGeometry(0.065, 0.42, 5), bladeB, false);

    // fairway ribbon (lighter, lets the mowing stripes show through)
    const fairwayPts = [
      [-12.8, -1.4], [-8.4, -1.5], [-5.0, -2.0], [-2.8, -2.9], [-1.2, -4.0], [0.6, -4.7],
      [2.6, -4.9], [3.6, -6.2], [1.8, -7.7], [-1.4, -7.0], [-4.6, -5.6], [-8.2, -4.4], [-12.8, -3.6],
    ];
    const fairwayShape = new THREE.Shape();
    fairwayPts.forEach(([x, z], i) => {
      if (i === 0) fairwayShape.moveTo(x, -z);
      else fairwayShape.lineTo(x, -z);
    });
    fairwayShape.closePath();
    const fairwayMesh = new THREE.Mesh(
      new THREE.ShapeGeometry(fairwayShape),
      new THREE.MeshStandardMaterial({
        color: col(P.fairwayLight || "#6aa061"),
        roughness: 1,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      })
    );
    fairwayMesh.rotation.x = -Math.PI / 2;
    fairwayMesh.position.y = 0.012;
    fairwayMesh.receiveShadow = true;
    world.add(fairwayMesh);

    // putting greens with flags
    const sandMat = std(P.sand || "#efd6a4", { roughness: 1 });
    const sandLipMat = std("#c9b27c", { roughness: 1 });
    const greenMat = std(P.greenLight || "#7bb06a", { roughness: 1 });
    const fringeMat = std(P.greenFringe || "#3f7448", { roughness: 1 });
    const holeMat = std("#15261c", { roughness: 1 });
    const cupMat = std("#f6efdf", { roughness: 0.7 });
    const poleMat = std("#f6efdf", { roughness: 0.45, metalness: 0.2 });
    const flagMat = std(P.flag || "#c8503c", { roughness: 0.8, side: THREE.DoubleSide });
    const addGreen = (x, z, rx, rz, rot, flagH) => {
      const fringe = mesh(new THREE.CircleGeometry(1, 36), fringeMat, x, 0.018, z, false, true);
      fringe.rotation.x = -Math.PI / 2;
      fringe.rotation.z = rot;
      fringe.scale.set(rx * 1.22, rz * 1.22, 1);
      fringe.castShadow = false;
      world.add(fringe);
      const green = mesh(new THREE.CircleGeometry(1, 36), greenMat, x, 0.024, z, false, true);
      green.rotation.x = -Math.PI / 2;
      green.rotation.z = rot;
      green.scale.set(rx, rz, 1);
      green.castShadow = false;
      world.add(green);
      const hx = x + 0.22;
      const hz = z + 0.08;
      const hole = mesh(new THREE.CircleGeometry(0.11, 16), holeMat, hx, 0.03, hz, false, false);
      hole.rotation.x = -Math.PI / 2;
      world.add(hole);
      const rim = mesh(new THREE.RingGeometry(0.1, 0.135, 16), cupMat, hx, 0.032, hz, false, false);
      rim.rotation.x = -Math.PI / 2;
      world.add(rim);
      const pole = mesh(new THREE.CylinderGeometry(0.02, 0.026, flagH, 8), poleMat, hx, flagH / 2 + 0.02, hz);
      world.add(pole);
      const fg = new THREE.BufferGeometry();
      fg.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 0, -0.4, 0, 0.64, -0.2, 0], 3));
      fg.setIndex([0, 1, 2]);
      fg.computeVertexNormals();
      const flag = new THREE.Mesh(fg, flagMat);
      flag.position.set(hx, flagH - 0.03, hz);
      flag.rotation.y = -0.35;
      flag.castShadow = true;
      world.add(flag);
      flags.push({ flag, base: -0.35, phase: x * 0.6 + z * 0.25 });
    };
    addGreen(-7.9, -2.7, 1.95, 1.25, 0.25, 2.6);
    addGreen(1.3, -5.7, 2.1, 1.3, -0.2, 2.75);
    addGreen(8.1, -4.7, 1.95, 1.25, 0.15, 2.6);
    addGreen(-2.8, -11.2, 1.75, 1.1, 0.1, 2.45);

    // bunkers
    const moundGeo = new THREE.SphereGeometry(1, 16, 8);
    const addBunker = (x, z, rx, rz, rot = 0) => {
      const lip = mesh(moundGeo, sandLipMat, x, 0.0, z, false, true);
      lip.rotation.y = rot;
      lip.scale.set(rx * 1.14, 0.07, rz * 1.14);
      lip.castShadow = false;
      world.add(lip);
      const sand = mesh(moundGeo, sandMat, x, 0.03, z, false, true);
      sand.rotation.y = rot;
      sand.scale.set(rx, 0.16, rz);
      sand.castShadow = false;
      world.add(sand);
    };
    addBunker(-9.7, -1.9, 1.1, 0.62, 0.3);
    addBunker(-6.1, -3.3, 0.72, 0.46, -0.2);
    addBunker(2.9, -4.9, 1.15, 0.66, 0.2);
    addBunker(-0.4, -6.5, 0.78, 0.48, -0.3);
    addBunker(6.4, -5.6, 0.95, 0.56, 0.25);
    addBunker(-4.1, -5.4, 1.0, 0.56, 0.1);
    addBunker(9.7, -3.7, 0.62, 0.4, 0.4);

    // pond with a warm sky reflection
    {
      const wc = document.createElement("canvas");
      wc.width = 256;
      wc.height = 256;
      const wctx = wc.getContext("2d");
      const wg = wctx.createLinearGradient(0, 0, 0, 256);
      wg.addColorStop(0, P.waterTop || "#ffe9c2");
      wg.addColorStop(0.55, "#f3c88f");
      wg.addColorStop(1, P.waterBottom || "#dfa771");
      wctx.fillStyle = wg;
      wctx.fillRect(0, 0, 256, 256);
      wctx.fillStyle = "rgba(255,255,255,0.22)";
      for (const [yy, ww] of [[56, 130], [92, 90], [124, 150], [160, 70]]) {
        wctx.beginPath();
        wctx.ellipse(128, yy, ww * 0.5, 3, 0, 0, Math.PI * 2);
        wctx.fill();
      }
      const wtex = new THREE.CanvasTexture(wc);
      wtex.colorSpace = THREE.SRGBColorSpace;
      const bank = mesh(new THREE.CircleGeometry(1, 40), std("#3c5f43", { roughness: 1 }), 5.4, 0.014, -8.9, false, true);
      bank.rotation.x = -Math.PI / 2;
      bank.rotation.z = 0.25;
      bank.scale.set(3.05, 1.6, 1);
      bank.castShadow = false;
      world.add(bank);
      const pond = mesh(
        new THREE.CircleGeometry(1, 40),
        new THREE.MeshBasicMaterial({ map: wtex, toneMapped: false, fog: true }),
        5.4,
        0.02,
        -8.9,
        false,
        false
      );
      pond.rotation.x = -Math.PI / 2;
      pond.rotation.z = 0.25;
      pond.scale.set(2.8, 1.4, 1);
      world.add(pond);
      // a couple of warm stones on the bank
      for (const [sx, sz, sr] of [
        [3.0, -7.9, 0.28],
        [7.9, -8.2, 0.24],
        [6.2, -10.2, 0.3],
      ]) {
        const stone = mesh(new THREE.IcosahedronGeometry(1, 1), std("#b9a487", { roughness: 1 }), sx, sr * 0.35, sz, false, true);
        stone.scale.set(sr * 1.3, sr * 0.75, sr);
        world.add(stone);
      }
    }

    // rolling mounds and distant hills
    for (const [hx, hy, hz, sx, sy, sz] of [
      [-15, -1.3, -20, 10, 2.2, 4],
      [-2, -1.5, -22.5, 12, 2.7, 4],
      [11, -1.3, -21, 9, 2.1, 4],
      [24, -1.5, -22, 12, 2.5, 4],
    ]) {
      const mound = mesh(new THREE.IcosahedronGeometry(1, 1), std(P.hillMid || "#4f7450", { roughness: 1 }), hx, hy, hz, false, false);
      mound.scale.set(sx, sy, sz);
      mound.castShadow = false;
      world.add(mound);
    }
    for (const [hx, hy, hz, sx, sy, sz] of [
      [-19, -1.6, -31, 16, 3.8, 5],
      [0, -1.8, -35, 20, 4.6, 5],
      [20, -1.4, -32, 15, 3.4, 5],
      [40, -1.6, -34, 17, 4.8, 5],
    ]) {
      const hill = mesh(new THREE.IcosahedronGeometry(1, 1), M.hill, hx, hy, hz, false, false);
      hill.scale.set(sx, sy, sz);
      hill.castShadow = false;
      world.add(hill);
    }

    // yardage sign
    {
      const sc2 = document.createElement("canvas");
      sc2.width = 512;
      sc2.height = 320;
      const sctx = sc2.getContext("2d");
      sctx.fillStyle = "#132a22";
      sctx.fillRect(0, 0, 512, 320);
      sctx.strokeStyle = "#c9a24a";
      sctx.lineWidth = 12;
      sctx.strokeRect(20, 20, 472, 280);
      sctx.fillStyle = "#f5eddd";
      sctx.textAlign = "center";
      sctx.textBaseline = "middle";
      sctx.font = '700 118px Georgia, "Times New Roman", serif';
      sctx.fillText("HOYO 7", 256, 132);
      sctx.fillStyle = "#e2bc72";
      sctx.font = "600 44px system-ui, sans-serif";
      sctx.fillText("PAR 4  ·  184 m", 256, 238);
      const stex = new THREE.CanvasTexture(sc2);
      stex.colorSpace = THREE.SRGBColorSpace;
      const sign = new THREE.Group();
      sign.position.set(-6.45, 0, 0.8);
      sign.rotation.y = 0.2;
      sign.add(mesh(new THREE.CylinderGeometry(0.045, 0.055, 1.15, 8), std("#5c4934", { roughness: 0.9 }), 0, 0.575, 0));
      sign.add(mesh(new RoundedBoxGeometry(0.98, 0.62, 0.06, 2, 0.025), std("#132a22", { roughness: 0.7 }), 0, 1.36, 0));
      const face = mesh(
        new THREE.PlaneGeometry(0.94, 0.58),
        new THREE.MeshBasicMaterial({ map: stex, toneMapped: false, fog: true }),
        0,
        1.36,
        0.033,
        false,
        false
      );
      sign.add(face);
      world.add(sign);
    }

    // parked golf cart near the left green
    {
      const cart = new THREE.Group();
      cart.position.set(-8.95, 0, -1.05);
      cart.rotation.y = 0.55;
      const cartBody = std("#efe3cc", { roughness: 0.6, metalness: 0.1 });
      const cartDark = std("#1b2f27", { roughness: 0.7 });
      cart.add(mesh(new RoundedBoxGeometry(1.85, 0.3, 0.98, 2, 0.09), cartBody, 0, 0.52, 0));
      cart.add(mesh(new RoundedBoxGeometry(0.62, 0.22, 0.94, 2, 0.08), cartBody, 0.55, 0.74, 0));
      cart.add(mesh(new RoundedBoxGeometry(0.08, 0.24, 1.9, 2, 0.02), M.accent, 0.94, 0.62, 0, false, false));
      cart.add(mesh(new RoundedBoxGeometry(0.72, 0.62, 0.92, 2, 0.07), cartDark, -0.42, 0.92, 0));
      cart.add(mesh(new RoundedBoxGeometry(0.3, 0.42, 0.92, 2, 0.06), cartDark, -0.86, 0.98, 0));
      // roof + posts
      cart.add(mesh(new RoundedBoxGeometry(1.78, 0.08, 1.06, 2, 0.04), cartDark, -0.08, 1.86, 0));
      for (const [px, pz] of [
        [0.72, 0.46],
        [0.72, -0.46],
        [-0.84, 0.46],
        [-0.84, -0.46],
      ]) {
        cart.add(mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.92, 6), cartDark, px, 1.4, pz));
      }
      // steering column
      const col2 = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.5, 6), cartDark, 0.36, 0.95, 0.22);
      col2.rotation.x = 0.5;
      cart.add(col2);
      // wheels
      for (const [wx, wz] of [
        [0.62, 0.54],
        [0.62, -0.54],
        [-0.62, 0.54],
        [-0.62, -0.54],
      ]) {
        const w = mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.16, 14), M.tire, wx, 0.23, wz);
        w.rotation.x = Math.PI / 2;
        cart.add(w);
        const hub = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.17, 10), M.chrome, wx, 0.23, wz, false);
        hub.rotation.x = Math.PI / 2;
        cart.add(hub);
      }
      world.add(cart);
    }
  }

  if (FX.sun) {
    const sunSprite = addGlow(world, glowMats.sun, 10.8, 5.0, -27, 24, 24);
    sunSprite.renderOrder = -1;
    const sunCore = addGlow(world, glowMats.sun, 10.8, 4.8, -26.9, 6.0, 6.0);
    sunCore.renderOrder = -1;
  }

  let dust = null;
  if (FX.dust) {
    const rng = mulberry32(99);
    const count = compact ? 36 : 70;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = -6 + rng() * 13;
      pos[i * 3 + 1] = 0.4 + rng() * 4.2;
      pos[i * 3 + 2] = -1.5 + rng() * 7.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: new THREE.Color(P.sun),
      size: 0.05,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      toneMapped: false,
      fog: false,
    });
    dust = new THREE.Points(geo, mat);
    world.add(dust);
  }

  /* ================= TRAILER ================= */
  const TRAILER_X = -2.55;
  const trailer = new THREE.Group();
  trailer.position.set(TRAILER_X, 0, 0);
  world.add(trailer);

  // chassis
  trailer.add(mesh(rb(5.2, 0.22, 1.72, 0.04), M.shellTrim, 0, 0.63, 0));
  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 22);
  const hubGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.27, 18);

  /* ---- arrival rig: wheels, axles, fenders and cab. Fades out at the start of stage 2 when arrival is on. ---- */
  const rigWheels = [];
  const rigMats = [];
  const rigMat = (src) => {
    const m = src.clone();
    m.transparent = true;
    rigMats.push(m);
    return m;
  };
  const MR = {
    shell: rigMat(M.shell),
    trim: rigMat(M.shellTrim),
    tire: rigMat(M.tire),
    chrome: rigMat(M.chrome),
    accent: rigMat(M.accent),
    glass: rigMat(M.glass),
    head: new THREE.MeshBasicMaterial({ color: 0xfff1d6, toneMapped: false, transparent: true }),
  };
  rigMats.push(MR.head);
  const rigGlowMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: new THREE.Color("#ffe3ad"),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    fog: false,
  });
  const puffMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: new THREE.Color("#ffe6bd"),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.NormalBlending,
    toneMapped: false,
    fog: false,
  });

  const rigParts = new THREE.Group();
  trailer.add(rigParts);
  for (const wx of [-0.6, 0.75]) {
    for (const wz of [-1.0, 1.0]) {
      const wg = new THREE.Group();
      wg.position.set(wx, 0.36, wz);
      const tire = mesh(wheelGeo, MR.tire, 0, 0, 0);
      tire.rotation.x = Math.PI / 2;
      wg.add(tire);
      const hub = mesh(hubGeo, MR.chrome, 0, 0, 0, false);
      hub.rotation.x = Math.PI / 2;
      wg.add(hub);
      rigParts.add(wg);
      rigWheels.push(wg);
    }
    rigParts.add(mesh(rb(0.98, 0.07, 2.2, 0.03), MR.trim, wx, 0.8, 0));
  }
  for (const ax of [-0.6, 0.75, -4.3]) {
    const axle = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.9, 8), MR.trim, ax, 0.36, 0, false);
    axle.rotation.x = Math.PI / 2;
    rigParts.add(axle);
  }

  // tow hitch (only when there is no cab)
  const hitch = new THREE.Group();
  const hitchBar = rb(1.15, 0.08, 0.08, 0.02);
  for (const hz of [-0.34, 0.34]) {
    const bar = mesh(hitchBar, M.shellTrim, 2.92, 0.56, hz * 0.55);
    bar.rotation.y = hz > 0 ? -0.28 : 0.28;
    hitch.add(bar);
  }
  hitch.add(mesh(rb(0.34, 0.16, 0.26, 0.04), M.shellTrim, 3.45, 0.56, 0));
  hitch.add(mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.6, 8), M.chrome, 3.45, 0.28, 0));
  hitch.visible = !arrival;
  trailer.add(hitch);

  // cab joined to the +x end of the box
  const cab = new THREE.Group();
  cab.visible = arrival;
  trailer.add(cab);
  if (arrival) {
    for (const wz of [-1.0, 1.0]) {
      const wg = new THREE.Group();
      wg.position.set(-4.3, 0.4, wz);
      const tire = mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.28, 22), MR.tire, 0, 0, 0);
      tire.rotation.x = Math.PI / 2;
      wg.add(tire);
      const hub = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.29, 18), MR.chrome, 0, 0, 0, false);
      hub.rotation.x = Math.PI / 2;
      wg.add(hub);
      rigParts.add(wg);
      rigWheels.push(wg);
    }
    // cab joined to the -x (left) end of the box, facing left
    cab.add(mesh(rb(2.6, 0.5, 1.86, 0.08), MR.trim, -4.08, 0.82, 0));
    cab.add(mesh(rb(2.6, 2.25, 2.06, 0.3), MR.shell, -4.16, 2.18, 0));
    cab.add(mesh(rb(1.35, 0.2, 1.72, 0.09), MR.trim, -3.72, 3.36, 0));
    cab.add(mesh(rb(0.08, 0.92, 1.78, 0.08), MR.glass, -5.46, 2.5, 0));
    for (const wz of [1.035, -1.035]) {
      cab.add(mesh(rb(1.02, 0.7, 0.05, 0.06), MR.glass, -4.42, 2.5, wz));
      cab.add(mesh(rb(0.035, 1.5, 0.03, 0.01), MR.trim, -4.02, 1.95, wz > 0 ? 1.055 : -1.055, false));
      cab.add(mesh(rb(0.24, 0.05, 0.06, 0.02), MR.chrome, -4.55, 2.02, wz > 0 ? 1.06 : -1.06, false));
      cab.add(mesh(rb(0.05, 0.05, 0.26, 0.02), MR.trim, -5.08, 2.72, wz > 0 ? 1.14 : -1.14, false));
      cab.add(mesh(rb(0.07, 0.32, 0.16, 0.04), MR.trim, -5.1, 2.62, wz > 0 ? 1.28 : -1.28, false));
      cab.add(mesh(rb(2.25, 0.055, 0.02, 0.01), MR.accent, -4.14, 1.22, wz > 0 ? 1.056 : -1.056, false, false));
    }
    cab.add(mesh(rb(0.06, 0.44, 1.25, 0.04), MR.trim, -5.47, 1.48, 0));
    for (const gy of [1.36, 1.48, 1.6]) cab.add(mesh(rb(0.04, 0.05, 1.1, 0.02), MR.chrome, -5.5, gy, 0, false));
    cab.add(mesh(rb(0.2, 0.3, 2.1, 0.08), MR.trim, -5.46, 0.88, 0));
    for (const wz of [-0.82, 0.82]) {
      cab.add(mesh(rb(0.07, 0.16, 0.34, 0.05), MR.head, -5.48, 1.45, wz, false, false));
      addGlow(cab, rigGlowMat, -5.58, 1.45, wz, 1.2, 1.2);
    }
    cab.add(mesh(rb(1.06, 0.07, 2.12, 0.03), MR.trim, -4.3, 0.86, 0));
    // dust puffs for the vanish trick
    addGlow(cab, puffMat, -4.15, 0.75, 0.9, 4.4, 2.4);
    addGlow(cab, puffMat, 0.1, 0.55, 0.95, 3.8, 1.9);
  }

  // body shell
  trailer.add(mesh(rb(5.4, 2.72, 0.16, 0.04), M.shell, 0, 2.1, -1.02)); // back wall
  trailer.add(mesh(rb(0.16, 2.72, 2.2, 0.04), M.shell, -2.62, 2.1, 0)); // left wall
  trailer.add(mesh(rb(0.16, 2.72, 2.2, 0.04), M.shell, 2.62, 2.1, 0)); // right wall
  trailer.add(mesh(rb(5.44, 0.2, 2.28, 0.06), M.shell, 0, 3.43, 0)); // roof
  trailer.add(mesh(rb(5.4, 0.22, 2.2, 0.02), M.shellTrim, 0, 0.83, 0)); // floor
  trailer.add(mesh(rb(5.42, 0.16, 0.14, 0.03), M.shell, 0, 3.28, 1.05)); // header
  trailer.add(mesh(rb(5.42, 0.12, 0.14, 0.03), M.shell, 0, 0.9, 1.05)); // sill
  // roof lip trim
  trailer.add(mesh(rb(5.5, 0.06, 2.36, 0.02), M.shellTrim, 0, 3.53, 0));
  // interior lining
  const lining = mesh(new THREE.PlaneGeometry(5.02, 2.46), M.shellInner, 0, 2.14, -0.935, false, true);
  trailer.add(lining);
  // ceiling LED dot rows / interior strip
  trailer.add(mesh(rb(4.6, 0.03, 0.05, 0.01), M.led, 0, 3.315, 0.9, false, false));
  for (const gx of [-1.8, -0.6, 0.6, 1.8]) addGlow(trailer, glowMats.led, gx, 3.26, 0.9, 0.9, 0.5);

  // end-wall + corner LED strips
  for (const [w, h, d, x, y, z] of [
    [0.032, 2.6, 0.032, 2.715, 2.1, 1.07],
    [0.032, 2.6, 0.032, 2.715, 2.1, -1.07],
    [0.032, 0.032, 2.16, 2.715, 3.43, 0],
    [0.032, 2.6, 0.032, -2.725, 2.1, 1.07],
    [0.032, 0.032, 2.16, -2.725, 3.43, 0],
  ]) {
    trailer.add(mesh(rb(w, h, d, 0.008), M.led, x, y, z, false, false));
  }
  for (const gy of [1.1, 1.9, 2.7, 3.35]) {
    addGlow(trailer, glowMats.led, 2.74, gy, 1.09, 1.1, 1.4);
    addGlow(trailer, glowMats.led, -2.75, gy, 1.09, 1.1, 1.4);
  }
  addGlow(trailer, glowMats.led, 2.74, 3.45, 0, 1.3, 1.1);

  // livery materials: lockup on the awning panel, symbol on the end wall
  const fallbackLockupTex = liveryTex.lockup
    ? null
    : new THREE.CanvasTexture(makeWordmarkCanvas(LIVERY.wordmark, LIVERY, LIVERY.color || P.accent, 1024, 240));
  if (fallbackLockupTex) fallbackLockupTex.colorSpace = THREE.SRGBColorSpace;
  const lockupMat = makeLiveryMaterial(liveryTex.lockup, { fallback: fallbackLockupTex ? new THREE.MeshStandardMaterial({ map: fallbackLockupTex, transparent: true, roughness: 0.5, metalness: 0.05, depthWrite: false }) : null });
  const lockupBasicMat = makeLiveryMaterial(
    liveryTex.lockup,
    {
      basic: true,
      fallback: fallbackLockupTex
        ? new THREE.MeshBasicMaterial({ map: fallbackLockupTex, transparent: true, toneMapped: false, fog: false, depthWrite: false })
        : null,
    }
  );
  const symbolMat = makeLiveryMaterial(liveryTex.symbol, { fallback: null });

  const wallSymbol = mesh(unitPlane, symbolMat, 2.708, 2.08, 0.02, false, false);
  wallSymbol.rotation.y = Math.PI / 2;
  fitLiveryPlane(wallSymbol, liveryTex.symbol, LIVERY.wallMax, LIVERY.wallMax, 1);
  wallSymbol.visible = Boolean(liveryTex.symbol);
  trailer.add(wallSymbol);
  const wallFallback = mesh(unitPlane, lockupMat, 2.708, 2.1, 0.02, false, false);
  wallFallback.rotation.y = Math.PI / 2;
  fitLiveryPlane(wallFallback, liveryTex.lockup, 1.9, 0.75, 4.26);
  wallFallback.visible = !liveryTex.symbol;
  trailer.add(wallFallback);

  /* --- side panel / awning --- */
  const hinge = new THREE.Group();
  hinge.position.set(0, 3.36, 1.1);
  trailer.add(hinge);
  const PANEL_L = 2.5;
  const panelOuter = mesh(rb(5.34, PANEL_L, 0.1, 0.04), M.shell, 0, -PANEL_L / 2, 0.04);
  hinge.add(panelOuter);
  const panelInner = mesh(rb(5.1, PANEL_L - 0.22, 0.05, 0.02), M.awningUnder, 0, -PANEL_L / 2, -0.03);
  hinge.add(panelInner);
  // seams, lock rods, handle
  for (const sx of [-1.65, 1.65]) {
    hinge.add(mesh(rb(0.035, 2.3, 0.03, 0.01), M.shellTrim, sx, -1.25, 0.1, false));
  }
  hinge.add(mesh(rb(0.52, 0.055, 0.07, 0.02), M.chrome, 0.7, -2.32, 0.1, false));
  hinge.add(mesh(rb(5.3, 0.07, 0.03, 0.015), M.accent, 0, -2.42, 0.095, false));
  const panelLivery = mesh(unitPlane, lockupMat, 0, -1.12, 0.094, false, false);
  fitLiveryPlane(panelLivery, liveryTex.lockup, LIVERY.panelMaxW, LIVERY.panelMaxH, 4.26);
  panelLivery.visible = Boolean(liveryTex.lockup || fallbackLockupTex);
  hinge.add(panelLivery);
  // LED perimeter on awning underside
  hinge.add(mesh(rb(5.1, 0.034, 0.034, 0.01), M.led, 0, -2.4, -0.07, false, false));
  for (const sx of [-2.56, 2.56]) hinge.add(mesh(rb(0.034, 2.34, 0.034, 0.01), M.led, sx, -1.25, -0.07, false, false));
  // string of warm downlights under the awning
  for (const lx of [-1.85, -0.62, 0.62, 1.85]) {
    const disc = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 10), M.led, lx, -1.2, -0.075, false, false);
    hinge.add(disc);
    addGlow(hinge, glowMats.led, lx, -1.3, -0.12, 0.62, 0.5);
  }
  for (const lx of [-2.1, 0, 2.1]) addGlow(hinge, glowMats.led, lx, -2.4, -0.12, 1.5, 0.9);

  // hydraulic struts (bars between opening top and awning)
  const barGeo = new THREE.CylinderGeometry(1, 1, 1, 8);
  const struts = [];
  for (const sx of [-2.25, 2.25]) {
    const bar = mesh(barGeo, M.chrome, 0, 0, 0, false, false);
    trailer.add(bar);
    struts.push({ bar, sx });
  }
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);
  const dirVec = new THREE.Vector3();
  const placeBar = (bar, a, b) => {
    dirVec.subVectors(b, a);
    const len = dirVec.length();
    bar.position.copy(a).addScaledVector(dirVec, 0.5);
    bar.quaternion.setFromUnitVectors(upVec, dirVec.normalize());
    bar.scale.set(0.028, len, 0.028);
  };

  /* --- deck --- */
  const deckPivot = new THREE.Group();
  deckPivot.position.set(0, 0.94, 1.1);
  trailer.add(deckPivot);
  deckPivot.add(mesh(rb(5.4, 0.1, 2.34, 0.03), M.deck, 0, -0.05, 1.15));
  const fascia = mesh(rb(5.4, 0.86, 0.14, 0.04), M.deckEdge, 0, -0.47, 2.17);
  fascia.rotation.x = 0.36;
  deckPivot.add(fascia);
  deckPivot.add(mesh(rb(5.2, 0.04, 0.04, 0.01), M.led, 0, -0.82, 2.26, false, false));
  for (const gx of [-2.1, -1.05, 0, 1.05, 2.1]) addGlow(deckPivot, glowMats.led, gx, -0.8, 2.22, 1.25, 0.7);
  // deck side skirts
  for (const sx of [-2.68, 2.68]) deckPivot.add(mesh(rb(0.08, 0.7, 2.1, 0.03), M.deckEdge, sx, -0.42, 1.1));

  /* --- steps --- */
  const stepsRoot = new THREE.Group();
  stepsRoot.position.set(1.55, 0.94, 3.42);
  stepsRoot.visible = false;
  trailer.add(stepsRoot);
  for (let k = 1; k <= 4; k += 1) {
    const y = -k * 0.188 - 0.0375;
    const z = (k - 1) * 0.3 + 0.15;
    stepsRoot.add(mesh(rb(1.52, 0.075, 0.32, 0.025), M.deckEdge, 0, y, z));
    stepsRoot.add(mesh(rb(1.52, 0.17, 0.04, 0.015), M.deck, 0, y + 0.09, z - 0.14));
    stepsRoot.add(mesh(rb(1.36, 0.028, 0.028, 0.01), M.led, 0, y - 0.05, z + 0.15, false, false));
    addGlow(stepsRoot, glowMats.led, 0, y - 0.07, z + 0.16, 1.4, 0.45);
  }
  const stringerGeo = rb(0.07, 1.6, 0.16, 0.02);
  for (const sx of [-0.72, 0.72]) {
    const st = mesh(stringerGeo, M.deck, sx, -0.48, 0.66);
    st.rotation.x = -0.96;
    stepsRoot.add(st);
  }

  /* --- simulator --- */
  const sim = new THREE.Group();
  trailer.add(sim);
  let impactGroup;
  let sideLeftGroup;
  let sideRightGroup;
  let matGroup;
  let monitorGroup;
  let projectorGroup;
  let bagL;
  let bagR;
  let screenCanvas;
  let screenTexture;
  let screenMat;
  let sideMatL;
  let sideMatR;
  let flightState = -1;

  {
    screenCanvas = makeScreenCanvas();
    drawScreen(screenCanvas, P, 0);
    screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    screenTexture.anisotropy = 4;
    screenMat = new THREE.MeshBasicMaterial({ map: screenTexture, toneMapped: false, fog: false });

    impactGroup = new THREE.Group();
    impactGroup.position.set(0, 1.31, -0.93);
    impactGroup.add(mesh(rb(3.1, 1.9, 0.07, 0.03), M.shellTrim, 0, 0.95, 0, false, false));
    const screenPlane = mesh(new THREE.PlaneGeometry(2.86, 1.68), screenMat, 0, 0.95, 0.045, false, false);
    impactGroup.add(screenPlane);
    impactGroup.visible = false;
    sim.add(impactGroup);
    addGlow(sim, glowMats.screen, 0, 2.26, -0.72, 5.4, 3.6);

    const sideCanvasL = makeSideCanvas(0);
    drawSideScreen(sideCanvasL.canvas, P, 0);
    const sideTexL = new THREE.CanvasTexture(sideCanvasL.canvas);
    sideTexL.colorSpace = THREE.SRGBColorSpace;
    sideMatL = new THREE.MeshBasicMaterial({ map: sideTexL, toneMapped: false, fog: false });
    sideLeftGroup = new THREE.Group();
    sideLeftGroup.position.set(-2.02, 1.47, -0.9);
    sideLeftGroup.rotation.y = 0.2;
    sideLeftGroup.add(mesh(rb(0.86, 1.52, 0.06, 0.025), M.shellTrim, 0, 0.76, 0, false, false));
    sideLeftGroup.add(mesh(new THREE.PlaneGeometry(0.7, 1.35), sideMatL, 0, 0.76, 0.036, false, false));
    sideLeftGroup.visible = false;
    sim.add(sideLeftGroup);

    const sideCanvasR = makeSideCanvas(1);
    drawSideScreen(sideCanvasR.canvas, P, 1);
    const sideTexR = new THREE.CanvasTexture(sideCanvasR.canvas);
    sideTexR.colorSpace = THREE.SRGBColorSpace;
    sideMatR = new THREE.MeshBasicMaterial({ map: sideTexR, toneMapped: false, fog: false });
    sideRightGroup = new THREE.Group();
    sideRightGroup.position.set(2.02, 1.47, -0.9);
    sideRightGroup.rotation.y = -0.2;
    sideRightGroup.add(mesh(rb(0.86, 1.52, 0.06, 0.025), M.shellTrim, 0, 0.76, 0, false, false));
    sideRightGroup.add(mesh(new THREE.PlaneGeometry(0.7, 1.35), sideMatR, 0, 0.76, 0.036, false, false));
    sideRightGroup.visible = false;
    sim.add(sideRightGroup);

    // hitting mat (unrolls forward from the screen side)
    matGroup = new THREE.Group();
    matGroup.position.set(0, 0.94, 0.035);
    matGroup.add(mesh(rb(2.9, 0.05, 1.9, 0.02), M.matBase, 0, 0.025, 0.95));
    matGroup.add(mesh(rb(2.3, 0.03, 1.45, 0.015), M.matTurf, 0, 0.065, 0.91));
    for (const [tx, tz] of [
      [-0.08, 0.53],
      [0.28, 0.58],
    ]) {
      const tee = mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.025, 12), M.shellTrim, tx, 0.09, tz, false);
      matGroup.add(tee);
    }
    matGroup.visible = false;
    sim.add(matGroup);

    // launch monitor on the deck behind the mat
    monitorGroup = new THREE.Group();
    monitorGroup.position.set(1.2, 0.94, 2.08);
    monitorGroup.add(mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.035, 16), M.monitor, 0, 0.02, 0));
    monitorGroup.add(mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.6, 8), M.monitor, 0, 0.33, 0));
    const unit = mesh(rb(0.38, 0.27, 0.26, 0.05), M.monitor, 0, 0.76, 0);
    unit.rotation.x = -0.18;
    monitorGroup.add(unit);
    const lens = mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.03, 14), M.chrome, 0, 0.77, -0.14, false);
    lens.rotation.x = Math.PI / 2;
    monitorGroup.add(lens);
    monitorGroup.visible = false;
    sim.add(monitorGroup);

    // ceiling projector
    projectorGroup = new THREE.Group();
    projectorGroup.position.set(0, 3.32, 0.42);
    projectorGroup.add(mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.18, 8), M.monitor, 0, 0.08, 0));
    projectorGroup.add(mesh(rb(0.5, 0.14, 0.36, 0.04), M.monitor, 0, -0.08, 0));
    const pLens = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 12), M.chrome, 0.12, -0.08, -0.19, false);
    pLens.rotation.x = Math.PI / 2;
    projectorGroup.add(pLens);
    projectorGroup.visible = false;
    sim.add(projectorGroup);

    // golf bags
    const makeBag = (accent) => {
      const g = new THREE.Group();
      g.add(mesh(new THREE.CylinderGeometry(0.185, 0.155, 0.86, 16), M.shellTrim, 0, 0.44, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 16), accent, 0, 0.66, 0, false));
      g.add(mesh(new THREE.CylinderGeometry(0.175, 0.19, 0.07, 16), M.shell, 0, 0.88, 0, false));
      g.add(mesh(rb(0.26, 0.3, 0.1, 0.04), M.shellTrim, 0, 0.42, 0.17));
      if (liveryTex.symbol && M.bagLogo) {
        const badgePlane = mesh(unitPlane, M.bagLogo, 0, 0.43, 0.223, false, false);
        fitLiveryPlane(badgePlane, liveryTex.symbol, LIVERY.bagSymbolMax, LIVERY.bagSymbolMax, 1);
        g.add(badgePlane);
      }
      for (let i = 0; i < 5; i += 1) {
        const ang = (i - 2) * 0.16;
        const club = new THREE.Group();
        club.position.set((i - 2) * 0.04, 0.86, 0);
        club.rotation.z = -ang * 0.9;
        club.rotation.x = (i % 2 ? 1 : -1) * 0.07;
        const shaft = mesh(new THREE.CylinderGeometry(0.013, 0.016, 0.78, 6), M.club, 0, 0.36, 0, false);
        club.add(shaft);
        club.add(mesh(rb(0.085, 0.05, 0.035, 0.015), accent, 0.03, 0.76, 0, false));
        g.add(club);
      }
      // stand legs
      for (const s of [-1, 1]) {
        const leg = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.62, 6), M.club, s * 0.2, 0.26, -0.12, false);
        leg.rotation.z = s * 0.34;
        leg.rotation.x = 0.3;
        g.add(leg);
      }
      return g;
    };
    bagL = makeBag(M.accent);
    bagL.position.set(-1.88, 0.94, 1.62);
    bagL.rotation.y = 0.25;
    bagL.visible = false;
    sim.add(bagL);
    bagR = makeBag(M.accent);
    bagR.position.set(2.06, 0.94, 1.45);
    bagR.rotation.y = -0.3;
    bagR.visible = false;
    sim.add(bagR);
  }

  const screenLight = new THREE.PointLight(new THREE.Color(P.screenSkyMid), 0, 8, 2);
  screenLight.position.set(0, 2.3, 0.1);
  trailer.add(screenLight);

  const ledLightA = new THREE.PointLight(ledColor, 0, 11, 2);
  ledLightA.position.set(0, 2.95, 2.25);
  trailer.add(ledLightA);
  const ledLightB = new THREE.PointLight(ledColor, 0, 9, 2);
  ledLightB.position.set(0, 1.25, 4.0);
  trailer.add(ledLightB);

  /* --- golfer --- */
  const golfer = (() => {
    const rootG = new THREE.Group();
    rootG.position.set(0, 1.02, 0.82);
    trailer.add(rootG);
    const body = new THREE.Group();
    rootG.add(body);
    const hips = new THREE.Group();
    hips.position.y = 0.98;
    body.add(hips);

    const makeLeg = (sx) => {
      const thigh = new THREE.Group();
      thigh.position.set(sx * 0.105, 0, 0);
      hips.add(thigh);
      thigh.add(mesh(limbGeo(0.086, 0.064, 0.3, 10), M.golferPants, 0, -0.2, 0));
      const shin = new THREE.Group();
      shin.position.set(0, -0.44, 0);
      thigh.add(shin);
      shin.add(mesh(limbGeo(0.062, 0.046, 0.36, 10), M.golferPants, 0, -0.22, 0));
      const foot = new THREE.Group();
      foot.position.set(0, -0.5, 0);
      shin.add(foot);
      foot.add(mesh(rb(0.125, 0.09, 0.28, 0.04), M.shoe, 0, 0.035, -0.06));
      return { thigh, shin, foot };
    };
    const legL = makeLeg(-1);
    const legR = makeLeg(1);

    const torso = new THREE.Group();
    torso.position.y = 0.02;
    hips.add(torso);
    const belt = mesh(new THREE.CylinderGeometry(0.152, 0.158, 0.07, 16), M.shoe, 0, 0.035, 0);
    belt.scale.z = 0.72;
    torso.add(belt);
    const chest = mesh(torsoGeo(), M.golfer, 0, 0.27, 0);
    chest.scale.set(1.06, 1.04, 0.72);
    torso.add(chest);
    const collar = mesh(new THREE.TorusGeometry(0.07, 0.024, 6, 14), M.golferCap, 0, 0.612, 0, false);
    collar.rotation.x = Math.PI / 2;
    collar.scale.set(1, 0.82, 1);
    torso.add(collar);
    torso.add(mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.14, 10), M.golferSkin, 0, 0.62, 0));
    const head = new THREE.Group();
    head.position.set(0, 0.73, -0.01);
    torso.add(head);
    const skull = mesh(new THREE.SphereGeometry(0.106, 18, 14), M.golferSkin, 0, 0, 0);
    skull.scale.set(0.95, 1.1, 1.02);
    head.add(skull);
    head.add(mesh(new THREE.SphereGeometry(0.112, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), M.golferCap, 0, 0.014, 0.004));
    head.add(mesh(rb(0.17, 0.022, 0.15, 0.01), M.golferCap, 0, 0.028, -0.135));

    const arms = new THREE.Group();
    arms.position.set(0, 0.47, 0);
    torso.add(arms);
    const makeArm = (sx) => {
      const arm = new THREE.Group();
      arm.position.set(sx * 0.205, 0, 0);
      arms.add(arm);
      arm.add(mesh(limbGeo(0.062, 0.056, 0.12, 9), M.golfer, 0, -0.07, 0));
      arm.add(mesh(limbGeo(0.05, 0.044, 0.2, 9), M.golferSkin, 0, -0.2, 0));
      const fore = new THREE.Group();
      fore.position.set(0, -0.3, 0);
      arm.add(fore);
      fore.add(mesh(limbGeo(0.045, 0.036, 0.2, 9), M.golferSkin, 0, -0.11, 0));
      fore.add(mesh(new THREE.SphereGeometry(0.046, 10, 8), M.golferSkin, 0, -0.235, 0));
      return { arm, fore };
    };
    const armL = makeArm(-1);
    const armR = makeArm(1);
    armL.arm.rotation.set(0.55, 0, 0.3);
    armR.arm.rotation.set(0.55, 0, -0.3);
    armL.fore.rotation.x = 0.22;
    armR.fore.rotation.x = 0.22;

    const club = new THREE.Group();
    club.position.set(0, -0.03, -0.3);
    club.rotation.x = 0.68;
    arms.add(club);
    club.add(mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.9, 8), M.club, 0, -0.45, 0));
    club.add(mesh(rb(0.12, 0.055, 0.07, 0.02), M.club, 0.045, -0.905, -0.02));

    rootG.visible = false;
    return { root: rootG, body, hips, torso, head, arms, club, armL, armR, legL, legR };
  })();

  // ball
  const ball = mesh(new THREE.SphereGeometry(0.05, 12, 10), M.ball, 0, 1.07, 0.5, false, false);
  trailer.add(ball);
  ball.visible = false;

  /* ================= FOOD TRUCK ================= */
  const TRUCK_X = 4.15;
  const TRUCK_Z = 0.25;
  const truck = new THREE.Group();
  truck.position.set(TRUCK_X, 0, TRUCK_Z);
  truck.rotation.y = -0.08;
  world.add(truck);
  const truckWheels = [];
  {
    // chassis
    truck.add(mesh(rb(4.2, 0.2, 1.7, 0.04), M.shellTrim, 0, 0.66, 0));
    // wheels
    const twGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.26, 22);
    const thGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.27, 18);
    for (const wx of [-1.35, 1.35]) {
      for (const wz of [-0.95, 0.95]) {
        const wg = new THREE.Group();
        wg.position.set(wx, 0.4, wz);
        const tire = mesh(twGeo, M.tire, 0, 0, 0);
        tire.rotation.x = Math.PI / 2;
        wg.add(tire);
        const hub = mesh(thGeo, M.chrome, 0, 0, 0, false);
        hub.rotation.x = Math.PI / 2;
        wg.add(hub);
        truck.add(wg);
        if (wz > 0) truckWheels.push(wg);
      }
      truck.add(mesh(rb(1.05, 0.07, 0.3, 0.03), M.shellTrim, wx, 0.86, 0.95));
    }
    // lower wooden body
    truck.add(mesh(rb(4.5, 0.76, 2.1, 0.05), M.truckWood, 0, 1.1, 0));
    for (const sy of [0.86, 1.02, 1.18, 1.34]) {
      truck.add(mesh(rb(4.36, 0.028, 0.03, 0.01), M.truckWoodDark, 0, sy, 1.065, false));
    }
    // upper shell: pillars, walls, roof
    truck.add(mesh(rb(4.5, 1.46, 0.14, 0.04), M.truck, 0, 2.2, -1.0));
    truck.add(mesh(rb(0.16, 1.46, 2.1, 0.04), M.truck, -2.17, 2.2, 0));
    truck.add(mesh(rb(0.16, 1.46, 2.1, 0.04), M.truck, 2.17, 2.2, 0));
    truck.add(mesh(rb(0.52, 1.46, 0.16, 0.04), M.truck, -1.99, 2.2, 0.97));
    truck.add(mesh(rb(0.82, 1.46, 0.16, 0.04), M.truck, 1.84, 2.2, 0.97));
    truck.add(mesh(rb(4.5, 0.3, 0.16, 0.04), M.truck, 0, 2.72, 0.97));
    truck.add(mesh(rb(4.56, 0.22, 2.04, 0.09), M.truck, 0, 2.94, -0.02));
    // header fascia with lockup
    truck.add(mesh(rb(4.15, 0.6, 0.2, 0.09), M.truck, 0, 3.22, 0.98));
    const headerPlane = mesh(unitPlane, lockupBasicMat, 0, 3.22, 1.086, false, false);
    fitLiveryPlane(headerPlane, liveryTex.lockup, LIVERY.headerMaxW, LIVERY.headerMaxH, 4.26);
    headerPlane.visible = Boolean(liveryTex.lockup || fallbackLockupTex);
    truck.add(headerPlane);
    truck.add(mesh(rb(3.98, 0.03, 0.03, 0.01), M.led, 0, 2.85, 1.08, false, false));
    for (const gx of [-1.6, -0.55, 0.55, 1.6]) addGlow(truck, glowMats.truck, gx, 2.85, 1.12, 1.5, 0.8);

    // interior back plane (warm lit kitchen)
    const interiorTex = new THREE.CanvasTexture(makeTruckInteriorCanvas(P));
    interiorTex.colorSpace = THREE.SRGBColorSpace;
    const interiorMat = new THREE.MeshBasicMaterial({ map: interiorTex, toneMapped: false, fog: false });
    truck.add(mesh(new THREE.PlaneGeometry(3.2, 1.3), interiorMat, -0.15, 2.12, -0.42, false, false));
    // side interior walls to close the viewing box
    truck.add(mesh(rb(0.06, 1.3, 1.3, 0.01), M.truckWoodDark, -1.3, 2.1, 0.25, false));
    // counter
    truck.add(mesh(rb(3.36, 0.08, 0.5, 0.03), M.truckWood, -0.15, 1.5, 1.18));
    truck.add(mesh(rb(3.36, 0.03, 0.5, 0.01), M.truckWoodDark, -0.15, 1.45, 1.18, false));
    // beer taps
    for (const tx of [-1.32, -1.08, -0.84]) {
      truck.add(mesh(new THREE.CylinderGeometry(0.036, 0.045, 0.42, 12), M.chrome, tx, 1.76, 1.2));
      truck.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 12), M.chrome, tx, 1.56, 1.2, false));
      const tap = mesh(rb(0.035, 0.17, 0.035, 0.012), M.accent, tx, 2.03, 1.2, false);
      tap.rotation.x = -0.25;
      truck.add(tap);
    }
    // cups and boxes on the counter
    for (const [cx, cz, ch] of [
      [0.25, 1.2, 0.1],
      [0.42, 1.24, 0.08],
      [0.6, 1.18, 0.11],
      [1.15, 1.22, 0.16],
    ]) {
      truck.add(mesh(new THREE.CylinderGeometry(0.04, 0.034, ch, 10), M.cup, cx, 1.55 + ch / 2, cz, false));
    }
    // awning over the counter
    const awn = mesh(rb(3.5, 0.05, 0.72, 0.02), M.truck, -0.15, 2.66, 1.36);
    awn.rotation.x = 0.26;
    truck.add(awn);
    truck.add(mesh(rb(3.44, 0.028, 0.028, 0.01), M.led, -0.15, 2.555, 1.69, false, false));
    for (const gx of [-1.5, -0.5, 0.5, 1.5]) addGlow(truck, glowMats.truck, gx, 2.57, 1.72, 1.3, 0.7);
    for (const lx of [-1.05, -0.15, 0.75]) {
      const bulb = mesh(new THREE.SphereGeometry(0.052, 10, 8), M.led, lx, 2.46, 1.36, false, false);
      truck.add(bulb);
      addGlow(truck, glowMats.truck, lx, 2.46, 1.38, 0.8, 0.8);
    }
    // club emblem on the right wall
    const truckSymbol = mesh(unitPlane, symbolMat, 2.262, 2.14, 0.06, false, false);
    truckSymbol.rotation.y = Math.PI / 2;
    fitLiveryPlane(truckSymbol, liveryTex.symbol, LIVERY.truckSymbolMax, LIVERY.truckSymbolMax, 1);
    truckSymbol.visible = Boolean(liveryTex.symbol);
    truck.add(truckSymbol);
    // lower LED line along the wooden side
    truck.add(mesh(rb(4.3, 0.03, 0.03, 0.01), M.led, 0, 0.74, 1.075, false, false));
    for (const gx of [-1.6, 0, 1.6]) addGlow(truck, glowMats.truck, gx, 0.74, 1.12, 1.4, 0.8);
    // small window glow sprites at counter
    for (const gx of [-0.9, 0.2, 1.1]) addGlow(truck, glowMats.truck, gx, 2.05, 1.25, 1.6, 1.4);

    truck.visible = false;
  }
  const truckLight = new THREE.PointLight(new THREE.Color(P.truckGlow), 0, 10, 2);
  truckLight.position.set(0.2, 2.3, 1.9);
  truck.add(truckLight);

  /* ================= EVENT: lounge, tables, lanterns, plants, people ================= */
  const event = new THREE.Group();
  world.add(event);
  const eventItems = []; // { obj, start, dur, rise, from, y0 }

  const addEventItem = (obj, start, dur, opts = {}) => {
    event.add(obj);
    eventItems.push({ obj, start, dur, rise: opts.rise ?? 0.42, from: opts.from ?? 0.86, y0: obj.position.y, ease: opts.ease || easeOutCubic });
  };

  const makeSofa = () => {
    const g = new THREE.Group();
    g.add(mesh(rb(2.1, 0.34, 0.88, 0.07), M.sofa, 0, 0.25, 0));
    for (const sx of [-0.5, 0.5]) g.add(mesh(rb(0.94, 0.16, 0.72, 0.07), M.sofaCushion, sx, 0.49, 0.05));
    g.add(mesh(rb(2.1, 0.64, 0.24, 0.08), M.sofa, 0, 0.72, -0.33));
    for (const sx of [-0.5, 0.5]) {
      const bc = mesh(rb(0.9, 0.42, 0.16, 0.06), M.sofaCushion, sx, 0.8, -0.16);
      bc.rotation.x = -0.14;
      g.add(bc);
    }
    for (const sx of [-1.0, 1.0]) g.add(mesh(rb(0.2, 0.56, 0.86, 0.07), M.sofa, sx, 0.5, 0));
    for (const [lx, lz] of [
      [-0.95, 0.36],
      [0.95, 0.36],
      [-0.95, -0.36],
      [0.95, -0.36],
    ]) {
      g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.1, 8), M.table, lx, 0.05, lz, false));
    }
    return g;
  };

  const makeTable = () => {
    const g = new THREE.Group();
    g.add(mesh(rb(0.98, 0.06, 0.6, 0.025), M.table, 0, 0.37, 0));
    g.add(mesh(rb(0.86, 0.035, 0.48, 0.015), M.table, 0, 0.17, 0));
    for (const [lx, lz] of [
      [-0.43, 0.24],
      [0.43, 0.24],
      [-0.43, -0.24],
      [0.43, -0.24],
    ]) {
      g.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.37, 8), M.table, lx, 0.185, lz, false));
    }
    return g;
  };

  const makeLantern = (r, h) => {
    const g = new THREE.Group();
    g.add(mesh(new THREE.CylinderGeometry(r * 1.15, r * 1.25, 0.025, 12), M.table, 0, 0.012, 0, false));
    g.add(mesh(new THREE.CylinderGeometry(r, r, h, 12), M.lantern, 0, h / 2 + 0.02, 0, false, false));
    g.add(mesh(new THREE.CylinderGeometry(r * 0.7, r * 1.05, 0.035, 12), M.table, 0, h + 0.035, 0, false));
    addGlow(g, glowMats.lantern, 0, h / 2 + 0.05, 0, r * 9, r * 9);
    return g;
  };

  const makePlant = (rng, scale = 1) => {
    const g = new THREE.Group();
    const potH = 0.36 * scale;
    g.add(mesh(new THREE.CylinderGeometry(0.17 * scale, 0.13 * scale, potH, 14), M.pot, 0, potH / 2, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.19 * scale, 0.18 * scale, 0.07 * scale, 14), M.pot, 0, potH, 0, false));
    const blobGeo = new THREE.IcosahedronGeometry(1, 1);
    const n = 5;
    for (let i = 0; i < n; i += 1) {
      const b = mesh(blobGeo, i % 2 ? M.plant : M.plantDark, 0, 0, 0);
      const s = (0.19 + rng() * 0.16) * scale;
      b.scale.set(s * 1.15, s, s * 1.15);
      const a = (i / n) * Math.PI * 2 + rng();
      b.position.set(Math.cos(a) * 0.16 * scale, potH + (0.26 + rng() * 0.52) * scale, Math.sin(a) * 0.14 * scale);
      g.add(b);
    }
    const stem = mesh(new THREE.CylinderGeometry(0.02 * scale, 0.028 * scale, 0.5 * scale, 6), M.pot, 0, potH + 0.25 * scale, 0, false);
    g.add(stem);
    return g;
  };

  const makePerson = (rng, { drink = false, dress = false, top = null, bottom = null } = {}) => {
    const g = new THREE.Group();
    const skinMat = M.skin[Math.floor(rng() * M.skin.length)];
    const topMat = top || M.clothes[Math.floor(rng() * M.clothes.length)];
    const bottomMat = bottom || M.pants[Math.floor(rng() * M.pants.length)];
    const hairMat = M.hair[Math.floor(rng() * M.hair.length)];
    const female = dress || rng() > 0.52;
    const shoulderK = female ? 0.95 : 1.08;
    const dressed = dress || (female && rng() > 0.45);

    // shoes
    for (const sx of [-1, 1]) {
      g.add(mesh(rb(0.115, 0.075, 0.25, 0.035), female ? M.cup : M.shoe, sx * 0.095, 0.04, 0.05, false));
    }
    // legs / skirt
    if (dressed) {
      const skirt = mesh(new THREE.CylinderGeometry(0.142, 0.265, 0.58, 14), topMat, 0, 0.61, 0);
      g.add(skirt);
      for (const sx of [-1, 1]) {
        g.add(mesh(limbGeo(0.048, 0.035, 0.26, 8), skinMat, sx * 0.085, 0.22, 0));
      }
    } else {
      for (const sx of [-1, 1]) {
        g.add(mesh(limbGeo(0.082, 0.062, 0.32, 9), bottomMat, sx * 0.098, 0.62, 0));
        g.add(mesh(limbGeo(0.06, 0.043, 0.34, 9), bottomMat, sx * 0.092, 0.28, 0));
      }
    }
    // torso (shirt / dress)
    const torso = mesh(torsoGeo(), topMat, 0, 1.09, 0);
    torso.scale.set(shoulderK, 0.96, 0.68);
    g.add(torso);
    // arms
    for (const sx of [-1, 1]) {
      const arm = new THREE.Group();
      arm.position.set(sx * 0.212 * shoulderK, 1.31, 0);
      g.add(arm);
      arm.add(mesh(limbGeo(0.056, 0.05, 0.11, 8), dressed && sx === 1 && drink ? topMat : topMat, 0, -0.065, 0));
      arm.add(mesh(limbGeo(0.047, 0.041, 0.19, 8), skinMat, 0, -0.21, 0));
      const fore = new THREE.Group();
      fore.position.set(0, -0.32, 0);
      arm.add(fore);
      fore.add(mesh(limbGeo(0.041, 0.034, 0.2, 8), skinMat, 0, -0.11, 0));
      fore.add(mesh(new THREE.SphereGeometry(0.044, 8, 6), skinMat, 0, -0.235, 0, false));
      if (drink && sx === 1) {
        arm.rotation.set(-0.42, 0, -0.08);
        fore.rotation.x = -1.28;
        const cup = mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.13, 10), M.cup, 0.262 * shoulderK, 1.08, 0.35, false);
        g.add(cup);
      } else {
        arm.rotation.set(0.04, 0, sx * 0.11);
        fore.rotation.x = -0.22;
      }
    }
    // neck + head
    g.add(mesh(new THREE.CylinderGeometry(0.045, 0.052, 0.1, 8), skinMat, 0, 1.455, 0, false));
    const head = new THREE.Group();
    head.position.set(0, 1.57, 0.008);
    g.add(head);
    const skull = mesh(new THREE.SphereGeometry(0.102, 16, 12), skinMat, 0, 0, 0);
    skull.scale.set(0.94, 1.1, 0.98);
    head.add(skull);
    head.add(mesh(new THREE.SphereGeometry(0.108, 14, 9, 0, Math.PI * 2, 0, Math.PI * 0.54), hairMat, 0, 0.014, -0.008, false));
    if (female) {
      const hairBack = mesh(new THREE.SphereGeometry(1, 12, 10), hairMat, 0, -0.09, -0.062, false);
      hairBack.scale.set(0.108, 0.21, 0.07);
      hairBack.rotation.x = 0.12;
      head.add(hairBack);
      const sideL = mesh(new THREE.SphereGeometry(1, 8, 8), hairMat, -0.075, -0.03, -0.02, false);
      sideL.scale.set(0.045, 0.16, 0.06);
      head.add(sideL);
      const sideR = mesh(new THREE.SphereGeometry(1, 8, 8), hairMat, 0.075, -0.03, -0.02, false);
      sideR.scale.set(0.045, 0.16, 0.06);
      head.add(sideR);
    } else {
      const quiff = mesh(new THREE.SphereGeometry(1, 10, 8), hairMat, 0.01, 0.085, 0.035, false);
      quiff.scale.set(0.075, 0.04, 0.06);
      head.add(quiff);
    }
    const h = 0.95 + rng() * 0.1;
    g.scale.setScalar(h);
    return g;
  };

  // rug
  {
    const rug = mesh(new THREE.CircleGeometry(3.2, 40), std(P.rug, { roughness: 1 }), -1.1, 0.014, 4.55, false, true);
    rug.rotation.x = -Math.PI / 2;
    rug.scale.set(1.18, 0.6, 1);
    rug.castShadow = false;
    addEventItem(rug, 0.0, 0.22, { rise: 0, from: 0.9 });
  }
  // sofas
  const sofas = [
    { x: -3.55, z: 5.15, yaw: Math.PI + 0.2 },
    { x: -0.35, z: 5.75, yaw: Math.PI - 0.22 },
    { x: 2.75, z: 5.35, yaw: Math.PI - 0.5 },
  ];
  sofas.forEach((s, i) => {
    const sofa = makeSofa();
    sofa.position.set(s.x, 0, s.z);
    sofa.rotation.y = s.yaw;
    addEventItem(sofa, 0.015 + i * 0.03, 0.24, { rise: 0.4, from: 0.88 });
  });
  // low tables + lanterns
  const tables = [
    { x: -1.95, z: 4.4, yaw: 0.25 },
    { x: 1.1, z: 4.85, yaw: -0.35 },
  ];
  tables.forEach((tb, i) => {
    const table = makeTable();
    table.position.set(tb.x, 0, tb.z);
    table.rotation.y = tb.yaw;
    addEventItem(table, 0.06 + i * 0.035, 0.24, { rise: 0.36, from: 0.9 });
    for (const [lx, lz, r, h] of [
      [-0.26, 0.05, 0.045, 0.13],
      [0.02, -0.08, 0.04, 0.1],
      [0.28, 0.07, 0.05, 0.15],
    ]) {
      const lantern = makeLantern(r, h);
      lantern.position.set(tb.x + lx, 0.4, tb.z + lz);
      addEventItem(lantern, 0.1 + i * 0.035 + lx * 0.1, 0.2, { rise: 0.12, from: 0.5 });
    }
  });
  // floor lantern clusters
  for (const [lx, lz, r, h, s, base] of [
    [-4.85, 4.45, 0.075, 0.24, 0.01, 0.7],
    [-5.1, 4.25, 0.06, 0.17, 0.01, 0.75],
    [-4.65, 4.22, 0.05, 0.13, 0.01, 0.8],
    [3.55, 4.3, 0.07, 0.22, 0.01, 0.72],
    [3.82, 4.15, 0.055, 0.15, 0.01, 0.78],
    [-1.15, 4.95, 0.06, 0.19, 0.01, 0.8],
  ]) {
    const lantern = makeLantern(r, h);
    lantern.position.set(lx, 0.01, lz);
    addEventItem(lantern, base, 0.2, { rise: 0.1, from: 0.5 });
  }
  // plants
  const rngPlants = mulberry32(4242);
  for (const [px, pz, sc, start, rot] of [
    [0.78, 3.02, 1.22, 0.1, 0.4],
    [-5.86, 2.72, 1.1, 0.13, 1.3],
    [-5.15, 4.2, 1.0, 0.16, 2.2],
    [2.15, 3.32, 1.15, 0.19, 3.1],
    [6.1, 3.28, 1.12, 0.22, 4.2],
    [6.35, 5.1, 0.95, 0.25, 5.0],
  ]) {
    const plant = makePlant(rngPlants, sc);
    plant.position.set(px, 0, pz);
    plant.rotation.y = rot;
    addEventItem(plant, start, 0.24, { rise: 0.35, from: 0.2, ease: (t) => easeOutBack(t, 1.2) });
  }
  // people
  const rngPeople = mulberry32(2026);
  const people = [];
  {
    const list = [
      [-4.95, 4.0, Math.PI + 0.35, 1, 0],
      [-4.3, 3.78, Math.PI - 0.12, 1, 1],
      [0.5, 4.65, Math.PI - 0.45, 1, 0],
      [1.08, 3.78, Math.PI + 0.2, 0, 0],
      [-1.58, 5.0, Math.PI + 0.85, 1, 1],
      [1.98, 4.35, Math.PI - 0.5, 1, 0],
      [2.92, 2.48, 0.12, 0, 0],
      [3.68, 2.62, -0.16, 1, 1],
      [4.48, 2.44, 0.18, 0, 0],
      [5.22, 2.7, -0.22, 1, 0],
      [3.05, 4.05, Math.PI - 0.15, 1, 1],
      [0.05, 5.25, Math.PI - 0.9, 1, 0],
      [4.2, 3.6, Math.PI + 0.5, 0, 1],
    ];
    list.forEach(([px, pz, yaw, drink, dress], i) => {
      const person = makePerson(rngPeople, { drink: Boolean(drink), dress: Boolean(dress) });
      person.position.set(px, 0, pz);
      person.rotation.y = yaw;
      addEventItem(person, 0.22 + i * 0.03, 0.26, { rise: 0.5, from: 0.92 });
      person.userData.phase = i * 1.7;
      people.push(person);
    });
  }

  /* ================= FESTOON LIGHTS ================= */
  const festoon = new THREE.Group();
  world.add(festoon);
  const festoonData = {
    strings: [],
    bulbs: null,
    bulbItems: [],
    wireMat: new THREE.LineBasicMaterial({ color: new THREE.Color(P.shellTrim), transparent: true, opacity: 0 }),
    poles: [],
  };
  {
    const polePositions = [
      [-6.05, 4.45, 3.15],
      [1.62, 4.6, 3.2],
      [6.15, 4.5, 3.15],
    ];
    for (const [px, pz, ph] of polePositions) {
      const g = new THREE.Group();
      g.position.set(px, 0, pz);
      const pole = mesh(new THREE.CylinderGeometry(0.032, 0.045, ph, 8), M.shellTrim, 0, ph / 2, 0);
      g.add(pole);
      g.add(mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.06, 12), M.shellTrim, 0, 0.03, 0, false));
      g.visible = false;
      festoon.add(g);
      festoonData.poles.push({ g, ph, x: px, z: pz });
    }
    const defs = [
      { a: [-5.32, 3.44, 0.85], b: [-6.05, 3.12, 4.45], sag: 0.42, n: 9 },
      { a: [0.05, 3.46, 0.92], b: [1.62, 3.17, 4.6], sag: 0.62, n: 11 },
      { a: [1.62, 3.17, 4.6], b: [6.15, 3.12, 4.5], sag: 0.7, n: 12 },
      { a: [6.22, 3.02, 1.25], b: [6.15, 3.12, 4.5], sag: 0.38, n: 9 },
    ];
    const bulbGeo = new THREE.SphereGeometry(0.055, 8, 6);
    const total = defs.reduce((s, d) => s + d.n, 0);
    festoonData.bulbs = new THREE.InstancedMesh(bulbGeo, M.bulb, total);
    festoonData.bulbs.frustumCulled = false;
    festoon.add(festoonData.bulbs);
    let gi = 0;
    for (const def of defs) {
      const A = new THREE.Vector3(...def.a);
      const B = new THREE.Vector3(...def.b);
      const pts = [];
      for (let i = 0; i <= 24; i += 1) {
        const u = i / 24;
        const p = new THREE.Vector3().lerpVectors(A, B, u);
        p.y -= def.sag * 4 * u * (1 - u);
        pts.push(p);
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(geo, festoonData.wireMat);
      festoon.add(line);
      festoonData.strings.push(line);
      for (let k = 0; k < def.n; k += 1) {
        const u = (k + 0.6) / (def.n + 0.2);
        const p = new THREE.Vector3().lerpVectors(A, B, u);
        p.y -= def.sag * 4 * u * (1 - u) + 0.06;
        festoonData.bulbItems.push({ pos: p, order: gi / (total - 1), idx: gi });
        gi += 1;
        if (k % 2 === 0) addGlow(festoon, glowMats.festoon, p.x, p.y, p.z, 0.75, 0.75);
      }
    }
  }

  /* ================= PLACES: open trailer showcase ================= */
  const PLACE_W = 32;
  const PLACE_CX = -2.55;
  const PLACE_N = 5;
  const placeSets = [];
  const placePeople = [];
  const placeTextures = [];
  let girl = null;
  let glbTrailer = null;
  let glbGirl = null;
  let glbAds = null;
  let glbCity = null;
  let glbEstate = null;
  let glbAirport = null;
  let glbFestival = null;
  let glbPeople = null;
  let glbLights = null;

  if (PLACES) {
    const col = (hex) => new THREE.Color(hex);
    const qP = new THREE.Quaternion();
    const m4P = new THREE.Matrix4();
    const vpP = new THREE.Vector3();
    const vsP = new THREE.Vector3();
    const eulP = new THREE.Euler();

    const loadModel = async (file) => {
      try {
        const loader = new GLTFLoader();
        const gltf = await loader.loadAsync(new URL(`./models/${file}`, import.meta.url).href);
        return gltf.scene;
      } catch (err) {
        if (window.__GOLFDECK_DEBUG__) console.warn("[places] model unavailable", file, err);
        return null;
      }
    };

    // glTF UVs use the opposite vertical origin to the canvas/SVG textures used at runtime
    const flipUvY = (mesh) => {
      const uv = mesh.geometry && mesh.geometry.attributes && mesh.geometry.attributes.uv;
      if (!uv) return;
      for (let i = 0; i < uv.count; i += 1) uv.setY(i, 1 - uv.getY(i));
      uv.needsUpdate = true;
    };

    // kick off every Blender model in parallel; each one degrades to its procedural fallback independently
    const modelPromises = {
      trees: loadModel("trees.glb"),
      trailer: loadModel("trailer_open.glb"),
      girl: loadModel("golfer_girl.glb"),
      ads: loadModel("partner_kit.glb"),
      city: loadModel("venue_city.glb"),
      estate: loadModel("venue_estate.glb"),
      airport: loadModel("venue_airport.glb"),
      festival: loadModel("venue_festival.glb"),
      people: loadModel("people.glb"),
    };

    /* --- Blender-built tree kit (instanced across the outdoor venue sets) --- */
    let treeBits = null;
    const treesGltf = await modelPromises.trees;
    if (treesGltf) {
      const bits = { pine: [], cypress: [], broad: [] };
      treesGltf.traverse((o) => {
        if (!o.isMesh) return;
        const type = o.name.split("_")[0];
        if (bits[type]) bits[type].push({ geo: o.geometry, mat: o.material });
      });
      if (bits.pine.length && bits.cypress.length && bits.broad.length) treeBits = bits;
    }

    /* --- Blender-built open trailer (falls back to the procedural trailer if it fails to load) --- */
    const trailerGltf = await modelPromises.trailer;
    if (trailerGltf) {
      trailerGltf.traverse((o) => {
        if (!o.isMesh) return;
        const n = o.name;
        const special = /^screen_|^livery_/.test(n);
        if (special) flipUvY(o);
        if (n === "screen_impact") o.material = screenMat;
        else if (n === "screen_side_l") o.material = sideMatL;
        else if (n === "screen_side_r") o.material = sideMatR;
        else if (n === "livery_panel") {
          o.material = lockupBasicMat;
          if (liveryTex.lockup) fitLiveryPlane(o, liveryTex.lockup, LIVERY.panelMaxW, LIVERY.panelMaxH, 4.26);
        } else if (n === "livery_wall") {
          o.material = symbolMat;
          if (liveryTex.symbol) fitLiveryPlane(o, liveryTex.symbol, LIVERY.wallMax, LIVERY.wallMax, 1);
        } else if (n === "livery_bag_l" || n === "livery_bag_r") {
          o.material = M.bagLogo || symbolMat;
          if (liveryTex.symbol) fitLiveryPlane(o, liveryTex.symbol, LIVERY.bagSymbolMax, LIVERY.bagSymbolMax, 1);
        }
        o.castShadow = !special;
        o.receiveShadow = !special;
      });
      trailerGltf.position.set(TRAILER_X, 0, 0);
      world.add(trailerGltf);
      glbTrailer = trailerGltf;
      glbLights = new THREE.Group();
      glbLights.position.set(TRAILER_X, 0, 0);
      world.add(glbLights);
      const gScreen = new THREE.PointLight(new THREE.Color(P.screenSkyMid), L.screen, 8, 2);
      gScreen.position.set(0, 2.3, 0.1);
      const gLedA = new THREE.PointLight(ledColor, L.led * 0.8, 11, 2);
      gLedA.position.set(0, 2.95, 2.25);
      const gLedB = new THREE.PointLight(ledColor, L.led * 0.3, 9, 2);
      gLedB.position.set(0, 1.25, 4.0);
      glbLights.add(gScreen, gLedA, gLedB);
      glbLights.userData = { screen: gScreen, ledA: gLedA, ledB: gLedB };
      for (const [gx, gy, gz, gsx, gsy] of [[-2.1, 0.17, 3.68, 1.3, 0.5], [-1.05, 0.17, 3.68, 1.3, 0.5], [0, 0.17, 3.68, 1.3, 0.5], [1.05, 0.17, 3.68, 1.3, 0.5], [2.1, 0.17, 3.68, 1.3, 0.5], [-1.9, 3.68, 2.3, 1.0, 0.55], [0, 3.68, 2.3, 1.0, 0.55], [1.9, 3.68, 2.3, 1.0, 0.55], [-2.73, 2.13, 1.08, 0.7, 1.5], [2.73, 2.13, 1.08, 0.7, 1.5]]) {
        addGlow(glbLights, glowMats.led, gx, gy, gz, gsx, gsy);
      }
      addGlow(glbLights, glowMats.screen, 0, 2.3, -0.6, 5.2, 3.4);
    }

    /* --- Blender-built host golfer (replaces the procedural figure when present) --- */
    const girlGltf = await modelPromises.girl;
    if (girlGltf) {
      girlGltf.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = true;
        }
      });
      girlGltf.position.set(TRAILER_X + 0.18, 1.02, 0.8);
      girlGltf.rotation.y = 0.14;
      world.add(girlGltf);
      glbGirl = girlGltf;
    }

    /* --- partner ad spaces: top banner, side hoardings and small signs (all carry the GolfDeck placeholder logo) --- */
    const adTexMat = (tex) =>
      tex ? new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, fog: false, depthWrite: false }) : null;
    const adLockupDarkBg = adTexMat(liveryTex.lockup);
    const adSymbolDarkBg = adTexMat(liveryTex.symbol);
    const adLockupLightBg = adTexMat(liveryTex.lockupLight) || adLockupDarkBg;
    const adSymbolLightBg = adTexMat(liveryTex.symbolLight) || adSymbolDarkBg;
    const adMats = {
      cream: std("#f5eddd", { roughness: 0.82 }),
      forest: std("#132a22", { roughness: 0.76 }),
      gold: std("#c9a24a", { roughness: 0.66 }),
      base: std("#0f1f19", { roughness: 0.85 }),
    };
    const ads = new THREE.Group();
    ads.name = "partner-ads";
    world.add(ads);

    const addLogoPlane = (parent, mat, tex, x, y, z, maxW, maxH, fallbackAspect = 4) => {
      if (!mat || !tex) return null;
      const p = mesh(unitPlane, mat, x, y, z, false, false);
      fitLiveryPlane(p, tex, maxW, maxH, fallbackAspect);
      parent.add(p);
      return p;
    };

    const makeBoard = (x, z, ry, w, h, theme, kind) => {
      const g = new THREE.Group();
      g.position.set(PLACE_CX + x, 0, z);
      g.rotation.y = ry;
      const panel = mesh(rb(w, h, 0.1, 0.03), adMats[theme], 0, 0.72 + h / 2, 0);
      panel.castShadow = false;
      g.add(panel);
      const trimMat = theme === "gold" ? adMats.forest : M.accent;
      g.add(mesh(rb(w - 0.12, 0.045, 0.02, 0.01), trimMat, 0, 0.72 + h - 0.085, 0.06, false, false));
      g.add(mesh(rb(w - 0.12, 0.045, 0.02, 0.01), trimMat, 0, 0.72 + 0.085, 0.06, false, false));
      for (const lx of [-w * 0.32, w * 0.32]) g.add(mesh(rb(0.07, 0.8, 0.07, 0.02), M.shellTrim, lx, 0.4, -0.02));
      g.add(mesh(rb(w * 0.86, 0.07, 0.42, 0.02), adMats.base, 0, 0.035, -0.02, false, true));
      const darkBg = theme === "forest";
      if (kind === "lockup") {
        const tex = darkBg ? liveryTex.lockup : liveryTex.lockupLight || liveryTex.lockup;
        addLogoPlane(g, darkBg ? adLockupDarkBg : adLockupLightBg, tex, 0, 0.72 + h / 2, 0.06, w * 0.74, h * 0.5, 4.3);
      } else {
        const tex = darkBg ? liveryTex.symbol : liveryTex.symbolLight || liveryTex.symbol;
        addLogoPlane(g, darkBg ? adSymbolDarkBg : adSymbolLightBg, tex, 0, 0.72 + h / 2, 0.06, h * 0.56, h * 0.56, 1);
      }
      ads.add(g);
      return g;
    };

    const makeAFrame = (x, z, ry) => {
      const g = new THREE.Group();
      g.position.set(PLACE_CX + x, 0, z);
      g.rotation.y = ry;
      for (const s of [-1, 1]) {
        const panel = mesh(rb(0.66, 0.92, 0.045, 0.02), s === 1 ? adMats.cream : adMats.forest, 0, 0.5, s * 0.14);
        panel.rotation.x = s * -0.24;
        panel.castShadow = false;
        g.add(panel);
      }
      const logo = addLogoPlane(g, adSymbolLightBg, liveryTex.symbolLight || liveryTex.symbol, 0, 0.54, 0.2, 0.4, 0.4, 1);
      if (logo) {
        logo.rotation.x = -0.24;
        logo.position.z = 0.17;
      }
      ads.add(g);
      return g;
    };

    // top banner on two slim posts
    {
      const frame = new THREE.Group();
      frame.position.set(PLACE_CX - 0.15, 0, -2.4);
      const BW = 10.2;
      const BH = 1.14;
      const BY = 5.5;
      const banner = mesh(rb(BW, BH, 0.1, 0.04), adMats.forest, 0, BY, 0);
      banner.castShadow = false;
      frame.add(banner);
      frame.add(mesh(rb(BW - 0.14, 0.05, 0.025, 0.012), M.accent, 0, BY + BH / 2 - 0.1, 0.06, false, false));
      frame.add(mesh(rb(BW - 0.14, 0.05, 0.025, 0.012), M.accent, 0, BY - BH / 2 + 0.1, 0.06, false, false));
      addLogoPlane(frame, adLockupDarkBg, liveryTex.lockup, 0, BY, 0.062, 3.7, 0.7, 4.3);
      for (const px of [-BW / 2 + 0.22, BW / 2 - 0.22]) {
        frame.add(mesh(new THREE.CylinderGeometry(0.06, 0.075, BY - BH / 2, 8), M.shellTrim, px, (BY - BH / 2) / 2, -0.02));
        frame.add(mesh(rb(0.5, 0.08, 0.5, 0.02), adMats.base, px, 0.04, -0.02, false, true));
        frame.add(mesh(new THREE.SphereGeometry(0.11, 10, 8), M.accent, px, BY + BH / 2 + 0.07, 0, false, false));
      }
      ads.add(frame);
    }

    // tall slender partner flags behind the hoardings
    const makePancarta = (x, z, ry, theme) => {
      const g = new THREE.Group();
      g.position.set(PLACE_CX + x, 0, z);
      g.rotation.y = ry;
      const panel = mesh(rb(0.78, 1.95, 0.07, 0.03), adMats[theme], 0, 2.35, 0);
      panel.castShadow = false;
      g.add(panel);
      const trimMat = theme === "gold" ? adMats.forest : M.accent;
      g.add(mesh(rb(0.66, 0.04, 0.02, 0.01), trimMat, 0, 3.28, 0.045, false, false));
      g.add(mesh(rb(0.66, 0.04, 0.02, 0.01), trimMat, 0, 1.42, 0.045, false, false));
      g.add(mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.5, 8), M.shellTrim, 0, 0.75, 0));
      g.add(mesh(rb(0.44, 0.07, 0.44, 0.02), adMats.base, 0, 0.035, 0, false, true));
      g.add(mesh(new THREE.SphereGeometry(0.09, 8, 6), M.accent, 0, 3.42, 0, false, false));
      const darkBg = theme === "forest";
      addLogoPlane(g, darkBg ? adSymbolDarkBg : adSymbolLightBg, darkBg ? liveryTex.symbol : liveryTex.symbolLight || liveryTex.symbol, 0, 2.35, 0.045, 0.56, 0.56, 1);
      ads.add(g);
      return g;
    };

    // side hoardings: one large board per side, clear of each other
    makeBoard(-4.25, 1.6, 0.5, 2.5, 1.5, "forest", "lockup");
    makeBoard(4.05, 1.5, -0.12, 2.45, 1.5, "cream", "lockup");
    makePancarta(-6.35, 0.2, 0.4, "forest");
    makePancarta(5.55, 0.35, -0.15, "gold");
    // small A-frame signs
    makeAFrame(-4.2, 4.55, 0.3);
    makeAFrame(2.78, 4.5, -0.22);

    /* --- Blender-built partner kit (falls back to the procedural ads if it fails to load) --- */
    const adsGltf = await modelPromises.ads;
    if (adsGltf) {
      const adMap = {
        livery_banner: [adLockupDarkBg, liveryTex.lockup, 3.7, 0.72, 4.3],
        livery_board_l: [adLockupDarkBg, liveryTex.lockup, 1.85, 0.74, 4.3],
        livery_board_r: [adLockupLightBg, liveryTex.lockupLight || liveryTex.lockup, 1.85, 0.74, 4.3],
        livery_flag_l: [adSymbolDarkBg, liveryTex.symbol, 0.56, 0.56, 1],
        livery_flag_r: [adSymbolLightBg, liveryTex.symbolLight || liveryTex.symbol, 0.56, 0.56, 1],
        livery_aframe_l: [adSymbolLightBg, liveryTex.symbolLight || liveryTex.symbol, 0.38, 0.38, 1],
        livery_aframe_r: [adSymbolLightBg, liveryTex.symbolLight || liveryTex.symbol, 0.38, 0.38, 1],
      };
      adsGltf.traverse((o) => {
        if (!o.isMesh) return;
        const entry = adMap[o.name];
        if (entry) {
          const [matl, tex, mw, mh, asp] = entry;
          flipUvY(o);
          if (matl) o.material = matl;
          if (tex) fitLiveryPlane(o, tex, mw, mh, asp);
          o.castShadow = false;
          o.receiveShadow = false;
        } else {
          o.castShadow = true;
          o.receiveShadow = true;
        }
      });
      adsGltf.position.set(PLACE_CX, 0, 0);
      world.add(adsGltf);
      glbAds = adsGltf;
      ads.visible = false;
    }

    /* --- host golfer (a girl) standing on the hitting mat --- */
    {
      const rootG = new THREE.Group();
      rootG.position.set(0.18, 1.02, 0.8);
      rootG.rotation.y = 0.14;
      trailer.add(rootG);
      const body = new THREE.Group();
      rootG.add(body);
      const skin = std("#d9a27c", { roughness: 0.82 });
      const polo = std("#f2e7d2", { roughness: 0.86 });
      const skort = std("#1c3b2d", { roughness: 0.9 });
      const shoes = std("#f5eddf", { roughness: 0.7 });
      const hair = std("#3a2a1e", { roughness: 0.95 });
      const visor = std("#132a22", { roughness: 0.85 });
      const hips = new THREE.Group();
      hips.position.y = 0.86;
      body.add(hips);
      const makeLeg = (sx) => {
        const thigh = new THREE.Group();
        thigh.position.set(sx * 0.095, 0, 0);
        hips.add(thigh);
        thigh.add(mesh(limbGeo(0.075, 0.056, 0.28, 10), skin, 0, -0.16, 0));
        const shin = new THREE.Group();
        shin.position.set(0, -0.4, 0);
        thigh.add(shin);
        shin.add(mesh(limbGeo(0.055, 0.04, 0.33, 10), skin, 0, -0.19, 0));
        const foot = new THREE.Group();
        foot.position.set(0, -0.45, 0);
        shin.add(foot);
        foot.add(mesh(rb(0.115, 0.085, 0.26, 0.04), shoes, 0, 0.032, 0.055));
        return { thigh, shin, foot };
      };
      const legL = makeLeg(-1);
      const legR = makeLeg(1);
      legL.thigh.rotation.z = -0.05;
      legR.thigh.rotation.z = 0.05;
      const skirt = mesh(new THREE.CylinderGeometry(0.145, 0.215, 0.26, 16), skort, 0, -0.02, 0);
      skirt.scale.z = 0.82;
      hips.add(skirt);
      hips.add(mesh(new THREE.CylinderGeometry(0.15, 0.155, 0.055, 16), M.accent, 0, 0.115, 0, false));
      const torso = new THREE.Group();
      torso.position.y = 0.02;
      torso.rotation.x = 0.1;
      hips.add(torso);
      const chest = mesh(torsoGeo(), polo, 0, 0.25, 0);
      chest.scale.set(0.93, 0.94, 0.68);
      torso.add(chest);
      torso.add(mesh(new THREE.CylinderGeometry(0.142, 0.15, 0.06, 16), skort, 0, -0.045, 0));
      const collar = mesh(new THREE.TorusGeometry(0.062, 0.022, 6, 14), skort, 0, 0.565, 0, false);
      collar.rotation.x = Math.PI / 2;
      collar.scale.set(1, 0.82, 1);
      torso.add(collar);
      torso.add(mesh(new THREE.CylinderGeometry(0.048, 0.054, 0.13, 10), skin, 0, 0.57, 0));
      const head = new THREE.Group();
      head.position.set(0, 0.68, 0.005);
      torso.add(head);
      const skull = mesh(new THREE.SphereGeometry(0.098, 18, 14), skin, 0, 0, 0, false);
      skull.scale.set(0.93, 1.08, 0.98);
      head.add(skull);
      head.add(mesh(new THREE.SphereGeometry(0.104, 14, 9, 0, Math.PI * 2, 0, Math.PI * 0.56), hair, 0, 0.012, -0.004, false));
      const hairBack = mesh(new THREE.SphereGeometry(1, 12, 10), hair, 0, -0.045, -0.06, false);
      hairBack.scale.set(0.095, 0.135, 0.07);
      head.add(hairBack);
      const tail = new THREE.Group();
      tail.position.set(0, -0.06, -0.105);
      tail.rotation.x = 0.22;
      head.add(tail);
      const tailMesh = mesh(new THREE.SphereGeometry(1, 10, 8), hair, 0, -0.085, 0, false);
      tailMesh.scale.set(0.038, 0.15, 0.042);
      tail.add(tailMesh);
      head.add(mesh(new THREE.CylinderGeometry(0.1, 0.103, 0.036, 16, 1, true), visor, 0, 0.043, 0.004, false));
      const brim = mesh(rb(0.155, 0.02, 0.13, 0.018), visor, 0, 0.05, 0.125, false);
      brim.rotation.x = 0.14;
      head.add(brim);
      const arms = new THREE.Group();
      arms.position.set(0, 0.43, 0);
      torso.add(arms);
      const makeArm = (sx) => {
        const arm = new THREE.Group();
        arm.position.set(sx * 0.185, 0, 0);
        arms.add(arm);
        arm.add(mesh(limbGeo(0.056, 0.05, 0.11, 9), polo, 0, -0.065, 0));
        arm.add(mesh(limbGeo(0.046, 0.04, 0.19, 9), skin, 0, -0.19, 0));
        const fore = new THREE.Group();
        fore.position.set(0, -0.29, 0);
        arm.add(fore);
        fore.add(mesh(limbGeo(0.04, 0.033, 0.19, 9), skin, 0, -0.1, 0));
        fore.add(mesh(new THREE.SphereGeometry(0.042, 10, 8), skin, 0, -0.215, 0, false));
        return { arm, fore };
      };
      const armL = makeArm(-1);
      const armR = makeArm(1);
      armL.arm.rotation.set(-0.72, 0, 0.3);
      armL.fore.rotation.set(-0.5, 0, 0);
      armR.arm.rotation.set(-0.72, 0, -0.3);
      armR.fore.rotation.set(-0.5, 0, 0);
      const club = new THREE.Group();
      club.position.set(0.02, 0.035, 0.43);
      club.rotation.x = 0.12;
      club.rotation.z = -0.06;
      rootG.add(club);
      club.add(mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.96, 8), M.club, 0, 0.5, 0));
      club.add(mesh(rb(0.115, 0.052, 0.07, 0.02), M.club, 0.045, 0.02, 0));
      const ballP = mesh(new THREE.SphereGeometry(0.042, 12, 10), M.ball, 0.15, 0.045, 0.42, false, false);
      rootG.add(ballP);
      rootG.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = false;
        }
      });
      girl = { root: rootG, body, torso, head, tail, club, arms };
    }

    /* --- Blender-built venue models (each falls back to its procedural set if missing) --- */
    const prepVenue = (gltf, receive = true, cast = false) => {
      if (!gltf) return null;
      gltf.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = cast;
          o.receiveShadow = receive;
        }
      });
      return gltf;
    };
    const peopleGltf = await modelPromises.people;
    if (peopleGltf) {
      const templates = {};
      peopleGltf.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = true;
        }
        if (o.name && o.name.startsWith("person_")) {
          let nested = false;
          let pp = o.parent;
          while (pp) {
            if (pp.name && pp.name.startsWith("person_")) nested = true;
            pp = pp.parent;
          }
          if (!nested && !templates[o.name.slice(7)]) templates[o.name.slice(7)] = o;
        }
      });
      if (Object.keys(templates).length) glbPeople = { templates };
    }
    glbCity = prepVenue(await modelPromises.city, true, false);
    glbEstate = prepVenue(await modelPromises.estate, true, false);
    glbAirport = prepVenue(await modelPromises.airport, true, false);
    glbFestival = prepVenue(await modelPromises.festival, true, false);
    if (glbAirport) {
      glbAirport.traverse((o) => {
        if (o.isMesh && ((o.material && o.material.name === "airport_glass") || /airport_glass/i.test(o.name))) {
          o.castShadow = false;
          o.receiveShadow = false;
          o.material.transparent = true;
          o.material.opacity = 0.16;
          o.material.depthWrite = false;
          o.material.metalness = 0.05;
          o.material.roughness = 0.1;
          o.material.needsUpdate = true;
          o.renderOrder = 2;
        }
      });
    }

    /* --- ground textures for the five venues --- */
    const makeGroundCanvas = (kind) => {
      if (kind === "turf") return makeTurfCanvas("#3d6b45", "#6f9f65", "#2c5538");
      const c = document.createElement("canvas");
      c.width = c.height = 512;
      const ctx = c.getContext("2d");
      const rng = mulberry32(kind.length * 977 + 31);
      if (kind === "meadow") {
        ctx.fillStyle = "#6f8b4f";
        ctx.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 90; i += 1) {
          ctx.fillStyle = i % 2 ? "rgba(214,193,126,0.10)" : "rgba(46,79,44,0.16)";
          const r = 20 + rng() * 70;
          ctx.beginPath();
          ctx.ellipse(rng() * 512, rng() * 512, r, r * 0.45, rng() * 3, 0, Math.PI * 2);
          ctx.fill();
        }
        for (let i = 0; i < 1800; i += 1) {
          ctx.fillStyle = rng() > 0.5 ? "rgba(228,210,146,0.22)" : "rgba(38,66,38,0.20)";
          ctx.fillRect(rng() * 512, rng() * 512, 2, 3);
        }
        return c;
      }
      if (kind === "paving") {
        ctx.fillStyle = "#b6a993";
        ctx.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 60; i += 1) {
          ctx.fillStyle = rng() > 0.5 ? "rgba(255,248,230,0.06)" : "rgba(50,42,32,0.06)";
          ctx.fillRect(rng() * 512, rng() * 512, 40 + rng() * 80, 30 + rng() * 60);
        }
        ctx.strokeStyle = "rgba(64,52,38,0.22)";
        ctx.lineWidth = 3;
        for (let i = 0; i <= 4; i += 1) {
          ctx.beginPath();
          ctx.moveTo(0, i * 128);
          ctx.lineTo(512, i * 128);
          ctx.stroke();
          const off = (i % 2) * 64;
          for (let j = 0; j < 4; j += 1) {
            const x = (j * 128 + off) % 512;
            ctx.beginPath();
            ctx.moveTo(x, i * 128);
            ctx.lineTo(x, (i + 1) * 128);
            ctx.stroke();
          }
        }
        return c;
      }
      if (kind === "terrace") {
        ctx.fillStyle = "#cbb591";
        ctx.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 60; i += 1) {
          ctx.fillStyle = rng() > 0.5 ? "rgba(255,244,222,0.08)" : "rgba(86,64,38,0.07)";
          ctx.fillRect(rng() * 512, rng() * 512, 50 + rng() * 70, 30 + rng() * 50);
        }
        ctx.strokeStyle = "rgba(104,78,46,0.34)";
        ctx.lineWidth = 5;
        for (let i = 0; i <= 4; i += 1) {
          ctx.beginPath();
          ctx.moveTo(0, i * 128);
          ctx.lineTo(512, i * 128);
          ctx.stroke();
        }
        for (let r = 0; r < 4; r += 1) {
          const off = (r % 2) * 64;
          for (let j = 0; j < 4; j += 1) {
            const x = (j * 128 + off) % 512;
            ctx.beginPath();
            ctx.moveTo(x, r * 128);
            ctx.lineTo(x, (r + 1) * 128);
            ctx.stroke();
          }
        }
        return c;
      }
      // terminal polished floor tiles
      ctx.fillStyle = "#d6cdbd";
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 40; i += 1) {
        ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,250,0.10)" : "rgba(96,84,66,0.05)";
        ctx.fillRect(rng() * 512, rng() * 512, 80 + rng() * 90, 60 + rng() * 80);
      }
      ctx.strokeStyle = "rgba(104,92,74,0.24)";
      ctx.lineWidth = 3;
      for (let i = 0; i <= 4; i += 1) {
        ctx.beginPath();
        ctx.moveTo(0, i * 128);
        ctx.lineTo(512, i * 128);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(i * 128, 0);
        ctx.lineTo(i * 128, 512);
        ctx.stroke();
      }
      return c;
    };

    const addGround = (parent, kind, repX = 5, repY = 16) => {
      const tex = new THREE.CanvasTexture(makeGroundCanvas(kind));
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repX, repY);
      tex.anisotropy = 4;
      placeTextures.push(tex);
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: kind === "terminal" ? 0.34 : 0.98,
        metalness: kind === "terminal" ? 0.1 : 0,
      });
      const g = mesh(new THREE.PlaneGeometry(PLACE_W, 86), mat, 0, 0, -11, false, true);
      g.rotation.x = -Math.PI / 2;
      parent.add(g);
      return g;
    };

    /* --- shared small builders for the venue sets --- */
    const pTrunkGeo = new THREE.CylinderGeometry(0.72, 1, 1, 6);
    const pPineGeo = new THREE.ConeGeometry(1, 2, 8);
    const pBlobGeo = new THREE.IcosahedronGeometry(1, 1);
    const pSphereGeo = new THREE.SphereGeometry(1, 16, 10);
    const hillMatA = std("#4f7450", { roughness: 1 });

    const placeInstanced = (parent, geo, items, cast = false) => {
      if (!items.length) return null;
      const mat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.95, metalness: 0 });
      const im = new THREE.InstancedMesh(geo, mat, items.length);
      items.forEach((it, i) => {
        eulP.set(it.rx || 0, it.ry || 0, it.rz || 0);
        qP.setFromEuler(eulP);
        vpP.set(it.x, it.y, it.z);
        vsP.set(it.sx, it.sy, it.sz);
        m4P.compose(vpP, qP, vsP);
        im.setMatrixAt(i, m4P);
        if (it.color) im.setColorAt(i, it.color);
      });
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.castShadow = cast;
      im.receiveShadow = false;
      im.frustumCulled = false;
      parent.add(im);
      meshes.push(im);
      return im;
    };

    const makeTreeBuilder = (seed = 1) => {
      const rng = mulberry32(seed);
      const folA = col("#35633f");
      const folB = col("#4b7a50");
      const folC = col("#22452f");
      const trunkCol = col("#5c4934");
      const trunks = [];
      const pines = [];
      const blobs = [];
      const trees = [];
      const addPine = (x, z, h, tone = 0) => {
        if (treeBits) {
          trees.push({ type: "pine", x, z, h, yaw: rng() * 6.28 });
          return;
        }
        const tr = 0.2 + h * 0.022;
        trunks.push({ x, y: h * 0.34, z, sx: tr, sy: h * 0.68, sz: tr, color: trunkCol });
        const tiers = h > 6 ? 4 : 3;
        for (let k = 0; k < tiers; k += 1) {
          const f = k / (tiers - 1);
          const tierH = h * (0.44 - f * 0.12);
          const tierR = h * (0.24 - f * 0.1);
          pines.push({ x: x + (rng() - 0.5) * 0.06, y: h * (0.45 + f * 0.36), z, sx: tierR, sy: tierH * 0.5, sz: tierR, ry: rng() * 3, color: k % 2 ? (tone ? folB : folA) : tone ? folA : folC });
        }
      };
      const addCypress = (x, z, h) => {
        if (treeBits) {
          trees.push({ type: "cypress", x, z, h, yaw: rng() * 6.28 });
          return;
        }
        trunks.push({ x, y: h * 0.25, z, sx: 0.15, sy: h * 0.5, sz: 0.15, color: trunkCol });
        pines.push({ x, y: h * 0.6, z, sx: h * 0.105, sy: h * 0.39, sz: h * 0.105, color: folC });
        pines.push({ x, y: h * 0.8, z, sx: h * 0.075, sy: h * 0.24, sz: h * 0.075, color: folA });
      };
      const addBroad = (x, z, h) => {
        if (treeBits) {
          trees.push({ type: "broad", x, z, h, yaw: rng() * 6.28 });
          return;
        }
        const tr = 0.2 + h * 0.02;
        trunks.push({ x, y: h * 0.4, z, sx: tr, sy: h * 0.8, sz: tr, color: trunkCol });
        const r = h * 0.3;
        const offs = [
          [0, 0.68, 0, 1, 0],
          [-0.5, 0.6, 0.18, 0.78, 1],
          [0.52, 0.62, -0.14, 0.76, 0],
          [0.08, 0.84, 0.1, 0.64, 1],
          [-0.2, 0.56, -0.38, 0.64, 2],
        ];
        for (const [ox, oy, oz, sc, ci] of offs) {
          blobs.push({ x: x + ox * r * 1.25, y: oy * h, z: z + oz * r * 1.2, sx: r * sc * 1.18, sy: r * sc * 0.92, sz: r * sc * 1.06, ry: rng() * 3, color: ci === 1 ? folB : ci === 2 ? folC : folA });
        }
      };
      const addBush = (x, z, r, tone = 0) => {
        blobs.push({ x, y: r * 0.62, z, sx: r * 1.45, sy: r * 0.82, sz: r * 1.18, ry: rng() * 3, color: tone ? folB : folA });
      };
      const finish = (parent) => {
        if (treeBits) {
          for (const type of ["pine", "cypress", "broad"]) {
            const list = trees.filter((t) => t.type === type);
            if (!list.length) continue;
            for (const part of treeBits[type]) {
              const im = new THREE.InstancedMesh(part.geo, part.mat, list.length);
              list.forEach((t, i) => {
                eulP.set(0, t.yaw, 0);
                qP.setFromEuler(eulP);
                vpP.set(t.x, 0, t.z);
                vsP.set(t.h, t.h, t.h);
                m4P.compose(vpP, qP, vsP);
                im.setMatrixAt(i, m4P);
              });
              im.instanceMatrix.needsUpdate = true;
              im.castShadow = true;
              im.receiveShadow = false;
              im.frustumCulled = false;
              parent.add(im);
              meshes.push(im);
            }
          }
          if (blobs.length) placeInstanced(parent, pBlobGeo, blobs);
          return;
        }
        placeInstanced(parent, pTrunkGeo, trunks);
        placeInstanced(parent, pPineGeo, pines);
        placeInstanced(parent, pBlobGeo, blobs);
      };
      return { addPine, addCypress, addBroad, addBush, finish };
    };

    const addMound = (parent, mat, x, y, z, sx, sy, sz) => {
      const m = mesh(pBlobGeo, mat, x, y, z, false, false);
      m.scale.set(sx, sy, sz);
      parent.add(m);
      return m;
    };

    const sandMatP = std(P.sand, { roughness: 1 });
    const sandLipP = std("#c9b27c", { roughness: 1 });
    const greenMatP = std(P.greenLight, { roughness: 1 });
    const fringeMatP = std(P.greenFringe, { roughness: 1 });
    const holeMatP = std("#15261c", { roughness: 1 });
    const cupMatP = std("#f6efdf", { roughness: 0.7 });
    const poleMatP = std("#f6efdf", { roughness: 0.45, metalness: 0.2 });
    const flagMatP = std(P.flag, { roughness: 0.8, side: THREE.DoubleSide });

    const addGreen = (parent, x, z, rx, rz, rot, flagH) => {
      const fringe = mesh(new THREE.CircleGeometry(1, 32), fringeMatP, x, 0.02, z, false, true);
      fringe.rotation.x = -Math.PI / 2;
      fringe.rotation.z = rot;
      fringe.scale.set(rx * 1.22, rz * 1.22, 1);
      parent.add(fringe);
      const green = mesh(new THREE.CircleGeometry(1, 32), greenMatP, x, 0.026, z, false, true);
      green.rotation.x = -Math.PI / 2;
      green.rotation.z = rot;
      green.scale.set(rx, rz, 1);
      parent.add(green);
      const hx = x + 0.2;
      const hz = z + 0.05;
      const hole = mesh(new THREE.CircleGeometry(0.1, 14), holeMatP, hx, 0.032, hz, false, false);
      hole.rotation.x = -Math.PI / 2;
      parent.add(hole);
      const rim = mesh(new THREE.RingGeometry(0.09, 0.125, 14), cupMatP, hx, 0.034, hz, false, false);
      rim.rotation.x = -Math.PI / 2;
      parent.add(rim);
      const pole = mesh(new THREE.CylinderGeometry(0.02, 0.026, flagH, 8), poleMatP, hx, flagH / 2 + 0.02, hz);
      parent.add(pole);
      const fg = new THREE.BufferGeometry();
      fg.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 0, -0.38, 0, 0.6, -0.19, 0], 3));
      fg.setIndex([0, 1, 2]);
      fg.computeVertexNormals();
      const flag = mesh(fg, flagMatP, hx, flagH - 0.02, hz, true, false);
      flag.rotation.y = -0.3;
      parent.add(flag);
      flags.push({ flag, base: -0.3, phase: x * 0.6 + z * 0.25 });
    };

    const addBunkerP = (parent, x, z, rx, rz, rot = 0) => {
      const lip = mesh(pSphereGeo, sandLipP, x, 0.0, z, false, true);
      lip.rotation.y = rot;
      lip.scale.set(rx * 1.14, 0.07, rz * 1.14);
      parent.add(lip);
      const sand = mesh(pSphereGeo, sandMatP, x, 0.03, z, false, true);
      sand.rotation.y = rot;
      sand.scale.set(rx, 0.15, rz);
      parent.add(sand);
    };

    const addPond = (parent, x, z, rx, rz, rot = 0) => {
      const wc = document.createElement("canvas");
      wc.width = wc.height = 256;
      const wctx = wc.getContext("2d");
      const wg = wctx.createLinearGradient(0, 0, 0, 256);
      wg.addColorStop(0, P.waterTop || "#ffe9c2");
      wg.addColorStop(0.55, "#f3c88f");
      wg.addColorStop(1, P.waterBottom || "#dfa771");
      wctx.fillStyle = wg;
      wctx.fillRect(0, 0, 256, 256);
      wctx.fillStyle = "rgba(255,255,255,0.22)";
      for (const [yy, ww] of [[60, 130], [96, 90], [130, 150], [166, 70]]) {
        wctx.beginPath();
        wctx.ellipse(128, yy, ww * 0.5, 3, 0, 0, Math.PI * 2);
        wctx.fill();
      }
      const wtex = new THREE.CanvasTexture(wc);
      wtex.colorSpace = THREE.SRGBColorSpace;
      placeTextures.push(wtex);
      const bank = mesh(new THREE.CircleGeometry(1, 36), std("#3c5f43", { roughness: 1 }), x, 0.015, z, false, true);
      bank.rotation.x = -Math.PI / 2;
      bank.rotation.z = rot;
      bank.scale.set(rx * 1.1, rz * 1.14, 1);
      parent.add(bank);
      const pond = mesh(new THREE.CircleGeometry(1, 36), new THREE.MeshBasicMaterial({ map: wtex, toneMapped: false, fog: true }), x, 0.021, z, false, false);
      pond.rotation.x = -Math.PI / 2;
      pond.rotation.z = rot;
      pond.scale.set(rx, rz, 1);
      parent.add(pond);
    };

    const makeCocktailTable = () => {
      const g = new THREE.Group();
      g.add(mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.04, 16), M.shellTrim, 0, 0.02, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.02, 10), M.shellTrim, 0, 0.53, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.04, 20), M.cup, 0, 1.06, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.3, 0.33, 0.06, 20), M.cup, 0, 0.99, 0, false));
      g.add(mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.12, 10), M.cup, -0.12, 1.14, 0.05, false));
      g.add(mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.12, 10), M.cup, 0.1, 1.14, -0.07, false));
      return g;
    };

    const makeStandBag = (x, z, yaw = 0) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = yaw;
      g.add(mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.84, 16), M.shellTrim, 0, 0.46, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.195, 0.195, 0.07, 16), M.accent, 0, 0.67, 0, false));
      g.add(mesh(new THREE.CylinderGeometry(0.17, 0.185, 0.07, 16), M.shell, 0, 0.88, 0, false));
      if (liveryTex.symbol && M.bagLogo) {
        const badge = mesh(unitPlane, M.bagLogo, 0, 0.45, 0.195, false, false);
        fitLiveryPlane(badge, liveryTex.symbol, 0.22, 0.22, 1);
        g.add(badge);
      }
      for (let i = 0; i < 4; i += 1) {
        const c = new THREE.Group();
        c.position.set((i - 1.5) * 0.045, 0.86, 0);
        c.rotation.z = -(i - 1.5) * 0.14;
        c.add(mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.72, 6), M.club, 0, 0.34, 0, false));
        c.add(mesh(rb(0.08, 0.045, 0.03, 0.012), M.accent, 0.03, 0.71, 0, false));
        g.add(c);
      }
      for (const s of [-1, 1]) {
        const leg = mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.58, 6), M.club, s * 0.19, 0.24, -0.1, false);
        leg.rotation.z = s * 0.32;
        leg.rotation.x = 0.28;
        g.add(leg);
      }
      return g;
    };

    const makeRoundTable = () => {
      const g = new THREE.Group();
      g.add(mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.74, 20), M.cup, 0, 0.37, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.035, 20), M.cup, 0, 0.76, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.012, 20), M.accent, 0, 0.783, 0, false));
      g.add(mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.12, 10), M.cup, 0.22, 0.85, 0.12, false));
      g.add(mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.12, 10), M.cup, -0.2, 0.85, -0.1, false));
      return g;
    };

    const makeSuitcase = (color) => {
      const g = new THREE.Group();
      const mat = std(color, { roughness: 0.6, metalness: 0.1 });
      const body = mesh(rb(0.44, 0.64, 0.24, 0.06), mat, 0, 0.36, 0);
      body.castShadow = false;
      g.add(body);
      for (const rx of [-0.12, 0, 0.12]) g.add(mesh(rb(0.025, 0.58, 0.25, 0.01), M.shellTrim, rx, 0.36, 0, false));
      for (const hx of [-0.1, 0.1]) g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6), M.chrome, hx, 0.88, -0.06, false));
      g.add(mesh(rb(0.26, 0.035, 0.035, 0.012), M.shellTrim, 0, 1.09, -0.06, false));
      for (const wx of [-0.17, 0.17]) {
        for (const wz of [-0.08, 0.08]) {
          const w = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 8), M.tire, wx, 0.035, wz, false);
          w.rotation.x = Math.PI / 2;
          g.add(w);
        }
      }
      return g;
    };

    const makeFacadeCanvas = (base, cols, rows, litProb, seed) => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 512;
      const x = c.getContext("2d");
      const rng = mulberry32(seed);
      x.fillStyle = base;
      x.fillRect(0, 0, 256, 512);
      x.fillStyle = "rgba(255,255,255,0.06)";
      for (let yy = 0; yy < 512; yy += 26) x.fillRect(0, yy, 256, 2);
      const top = 32;
      const bottom = 26;
      const gx = 24;
      const cellW = (256 - gx * 2) / cols;
      const cellH = (512 - top - bottom) / rows;
      for (let r = 0; r < rows; r += 1) {
        for (let cI = 0; cI < cols; cI += 1) {
          const wx = gx + cI * cellW + cellW * 0.22;
          const wy = top + r * cellH + cellH * 0.2;
          const ww = cellW * 0.56;
          const wh = cellH * 0.6;
          x.fillStyle = rng() < litProb ? "#f6d7a0" : "#3f4a44";
          x.fillRect(wx, wy, ww, wh);
          x.fillStyle = "rgba(20,25,22,0.35)";
          x.fillRect(wx + ww / 2, wy, 2, wh);
          x.fillRect(wx, wy + wh / 2, ww, 2);
          x.fillStyle = "rgba(255,255,255,0.18)";
          x.fillRect(wx - 3, wy + wh, ww + 6, 3);
        }
      }
      x.fillStyle = "rgba(30,25,20,0.25)";
      x.fillRect(0, 512 - bottom - 4, 256, bottom + 4);
      return c;
    };

    const makeTerminalCanvas = () => {
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 640;
      const x = c.getContext("2d");
      const sky = x.createLinearGradient(0, 0, 0, 640);
      sky.addColorStop(0, "#f6e8cf");
      sky.addColorStop(0.45, "#f3cf9d");
      sky.addColorStop(0.75, "#e6ac74");
      sky.addColorStop(1, "#d99a68");
      x.fillStyle = sky;
      x.fillRect(0, 0, 1024, 640);
      const sun = x.createRadialGradient(250, 300, 10, 250, 300, 190);
      sun.addColorStop(0, "rgba(255,246,222,0.95)");
      sun.addColorStop(0.35, "rgba(255,224,160,0.55)");
      sun.addColorStop(1, "rgba(255,224,160,0)");
      x.fillStyle = sun;
      x.fillRect(0, 0, 1024, 640);
      x.fillStyle = "rgba(120,120,100,0.5)";
      x.beginPath();
      x.moveTo(0, 470);
      x.quadraticCurveTo(190, 408, 350, 458);
      x.quadraticCurveTo(520, 420, 700, 462);
      x.quadraticCurveTo(860, 425, 1024, 458);
      x.lineTo(1024, 520);
      x.lineTo(0, 520);
      x.fill();
      x.fillStyle = "#766f62";
      x.fillRect(0, 496, 1024, 144);
      x.fillStyle = "rgba(255,255,255,0.14)";
      x.fillRect(0, 496, 1024, 5);
      x.fillStyle = "#ffe1a3";
      for (let i = 0; i < 26; i += 1) x.fillRect(20 + i * 39, 512, 10, 4);
      // control tower (left) and aircraft silhouette (right) — generic, no livery
      x.fillStyle = "rgba(58,66,60,0.86)";
      x.fillRect(170, 250, 26, 260);
      x.fillRect(150, 224, 70, 34);
      x.beginPath();
      x.moveTo(148, 226);
      x.lineTo(185, 200);
      x.lineTo(222, 226);
      x.fill();
      x.fillRect(160, 196, 4, 14);
      x.fillStyle = "rgba(46,54,52,0.9)";
      x.beginPath();
      x.moveTo(760, 492);
      x.lineTo(792, 300);
      x.lineTo(822, 300);
      x.lineTo(864, 492);
      x.fill();
      x.beginPath();
      x.moveTo(690, 492);
      x.quadraticCurveTo(760, 436, 930, 442);
      x.lineTo(930, 492);
      x.fill();
      x.fillStyle = "rgba(255,236,200,0.55)";
      x.beginPath();
      x.arc(834, 356, 7, 0, Math.PI * 2);
      x.fill();
      // glazing reflections
      x.save();
      x.globalAlpha = 0.12;
      x.fillStyle = "#ffffff";
      x.beginPath();
      x.moveTo(80, 0);
      x.lineTo(250, 0);
      x.lineTo(60, 640);
      x.lineTo(-40, 640);
      x.fill();
      x.beginPath();
      x.moveTo(520, 0);
      x.lineTo(600, 0);
      x.lineTo(430, 640);
      x.lineTo(370, 640);
      x.fill();
      x.restore();
      x.fillStyle = "rgba(255,214,160,0.10)";
      x.fillRect(0, 0, 1024, 640);
      // mullions
      x.fillStyle = "#1c2a25";
      for (let i = 0; i <= 8; i += 1) x.fillRect(i * 128 - 9, 0, 18, 640);
      for (const yy of [128, 296, 456, 606]) x.fillRect(0, yy, 1024, 12);
      x.fillStyle = "#22322b";
      x.fillRect(0, 608, 1024, 32);
      return c;
    };

    const addPlacePerson = (parent, rng, x, z, yaw, opts = {}) => {
      let p = null;
      const template = glbPeople && opts.variant ? glbPeople.templates[opts.variant] : null;
      if (template) {
        p = template.clone(true);
        const sv = 0.97 + rng() * 0.06;
        p.scale.set(sv, sv, sv);
      } else {
        p = makePerson(rng, {
          drink: Boolean(opts.drink),
          dress: Boolean(opts.dress),
          top: opts.top || null,
          bottom: opts.bottom || null,
        });
      }
      p.position.set(x, 0, z);
      p.rotation.y = yaw;
      p.userData.phase = rng() * 6.3;
      parent.add(p);
      placePeople.push(p);
      return p;
    };

    /* ---------- 0 · Eventos de empresa: campo de golf ---------- */
    {
      const g = new THREE.Group();
      world.add(g);
      placeSets.push(g);
      addGround(g, "turf");
      const rng = mulberry32(1001);
      const tb = makeTreeBuilder(1101);
      for (let i = 0; i < 17; i += 1) {
        const x = -12.6 + (i / 16) * 25.2 + (rng() - 0.5) * 1.3;
        const z = -13.2 - rng() * 5.2;
        const h = 4.0 + rng() * 2.9;
        const r = rng();
        if (r < 0.54) tb.addPine(x, z, h, rng() > 0.5 ? 1 : 0);
        else if (r < 0.8) tb.addCypress(x, z, 4.4 + rng() * 1.7);
        else tb.addBroad(x, z, 3.6 + rng() * 1.4);
      }
      tb.addPine(-9.4, -7.0, 5.6, 1);
      tb.addCypress(-10.6, -8.8, 5.6);
      tb.addBroad(-8.6, -9.8, 4.0);
      tb.addBroad(8.2, -7.6, 4.2);
      tb.addCypress(9.8, -6.4, 5.4);
      tb.addPine(10.8, -10.0, 5.8, 0);
      for (const [bx, bz, br, tone] of [[-7.4, -5.0, 0.52, 0], [-8.5, -4.0, 0.44, 1], [6.2, -6.0, 0.5, 1], [7.9, -5.2, 0.55, 0], [4.8, -7.4, 0.48, 1], [-5.0, -8.6, 0.46, 0]]) tb.addBush(bx, bz, br, tone);
      tb.finish(g);
      for (const [hx, hy, hz, sx, sy, sz] of [[-11, -1.2, -20, 9, 2.1, 3.6], [-1, -1.4, -22.5, 11, 2.5, 3.8], [10, -1.2, -21, 9, 2.2, 3.6], [20, -1.3, -22, 10, 2.4, 3.6]]) addMound(g, hillMatA, hx, hy, hz, sx, sy, sz);
      for (const [hx, hy, hz, sx, sy, sz] of [[-16, -1.5, -31, 15, 3.6, 4.6], [1, -1.7, -34, 19, 4.4, 4.8], [19, -1.4, -32, 14, 3.3, 4.6]]) addMound(g, M.hill, hx, hy, hz, sx, sy, sz);
      addGreen(g, -6.9, -3.4, 1.85, 1.2, 0.2, 2.75);
      addGreen(g, 5.4, -4.6, 2.0, 1.25, -0.15, 2.9);
      addGreen(g, -0.6, -11.0, 1.7, 1.05, 0.1, 2.5);
      addBunkerP(g, -8.6, -2.0, 1.05, 0.6, 0.3);
      addBunkerP(g, -5.2, -4.4, 0.72, 0.44, -0.2);
      addBunkerP(g, 3.4, -3.2, 1.1, 0.62, 0.22);
      addBunkerP(g, 6.8, -5.8, 0.9, 0.52, -0.25);
      addBunkerP(g, 2.2, -6.2, 0.8, 0.46, 0.1);
      addBunkerP(g, -3.8, -6.6, 0.86, 0.5, -0.1);
      addPond(g, 8.4, -9.4, 2.5, 1.35, 0.2);
      const t1 = makeCocktailTable();
      t1.position.set(1.6, 0, 5.35);
      g.add(t1);
      const guests = [
        [2.15, 4.35, Math.PI + 0.5, 1, 0],
        [3.35, 5.05, Math.PI - 0.3, 1, 1],
        [5.05, 4.25, Math.PI - 0.55, 1, 0],
        [5.75, 5.55, Math.PI - 0.15, 0, 1],
        [5.55, 2.3, Math.PI - 0.4, 1, 1],
        [-5.85, 4.35, Math.PI + 0.35, 1, 0],
        [-4.95, 5.1, Math.PI + 0.1, 1, 1],
      ];
      const cast0 = ["woman_terra_casual", "man_navy_suit", "woman_cream_dress", "man_olive_casual", "woman_navy_skirt", "man_cream_shirt", "woman_forest_dress"];
      guests.forEach(([px, pz, yaw, drink, dress], i) => addPlacePerson(g, rng, px, pz, yaw, { drink, dress, variant: cast0[i % cast0.length] }));
    }

    /* ---------- 1 · Campeonatos: plaza de ciudad ---------- */
    {
      const g = new THREE.Group();
      world.add(g);
      placeSets.push(g);
      addGround(g, "paving");
      const rng = mulberry32(2002);
      if (glbCity) {
        g.add(glbCity);
        for (const [lx, lz] of [[-7.4, -7.2], [0.8, -8.4], [6.2, -7.0]]) addGlow(g, glowMats.lantern, lx, 3.42, lz + 0.56, 1.6, 1.6);
      } else {
        const buildings = [
          [-11.6, 5.4, 3.2, 6.4, "#c9a983", 3, 5, 0.35],
          [-8.1, 7.4, 3.4, 8.4, "#b98f6a", 3, 6, 0.5],
          [-4.4, 5.8, 3.0, 5.4, "#d9c3a4", 3, 4, 0.3],
          [-0.8, 8.8, 3.6, 9.6, "#a98565", 3, 7, 0.55],
          [3.2, 6.4, 3.2, 6.2, "#d3b592", 3, 5, 0.45],
          [6.9, 8.0, 3.2, 8.8, "#8f7b66", 3, 6, 0.5],
          [10.6, 5.6, 3.0, 6.8, "#c2a17d", 2, 5, 0.35],
        ];
        buildings.forEach(([bx, bh, bw, bd, color, cols, rows, lit], i) => {
          const z = -13.8 - (i % 2) * 2.2;
          const body = mesh(rb(bw, bh, bd, 0.06), std(color, { roughness: 0.92 }), bx, bh / 2, z, false, false);
          g.add(body);
          const facTex = new THREE.CanvasTexture(makeFacadeCanvas(color, cols, rows, lit, 330 + i * 17));
          facTex.colorSpace = THREE.SRGBColorSpace;
          facTex.anisotropy = 4;
          placeTextures.push(facTex);
          const fac = mesh(new THREE.PlaneGeometry(bw - 0.12, bh - 0.16), new THREE.MeshStandardMaterial({ map: facTex, roughness: 0.9 }), bx, bh / 2, z + bd / 2 + 0.011, false, false);
          g.add(fac);
          g.add(mesh(rb(bw + 0.24, 0.22, bd + 0.24, 0.04), std("#8d7a63", { roughness: 0.9 }), bx, bh + 0.1, z, false, false));
          g.add(mesh(rb(bw * 0.45, 0.7, bd * 0.55, 0.05), std(color, { roughness: 0.95 }), bx - bw * 0.15, bh + 0.55, z - 0.2, false, false));
        });
        for (const [lx, lz] of [[-7.4, -7.2], [0.8, -8.4], [6.2, -7.0]]) {
          const lamp = new THREE.Group();
          lamp.position.set(lx, 0, lz);
          lamp.add(mesh(new THREE.CylinderGeometry(0.045, 0.07, 3.3, 8), M.shellTrim, 0, 1.65, 0));
          lamp.add(mesh(new THREE.SphereGeometry(0.16, 12, 10), M.lantern, 0, 3.42, 0, false, false));
          addGlow(lamp, glowMats.lantern, 0, 3.42, 0, 1.7, 1.7);
          g.add(lamp);
        }
        for (let i = 0; i < 7; i += 1) g.add(mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.62, 8), M.shellTrim, -10.5 + i * 3.2, 0.31, -6.0, false));
      }
      const tb = makeTreeBuilder(2102);
      tb.addBroad(-9.6, -5.2, 3.9);
      tb.addBroad(8.4, -5.0, 3.7);
      tb.addCypress(-11.2, -6.4, 4.6);
      tb.addBroad(11.2, -6.8, 3.5);
      tb.finish(g);
      const bag1 = makeStandBag(-6.9, 3.6, 0.3);
      g.add(bag1);
      const bag2 = makeStandBag(3.4, 3.3, -0.4);
      g.add(bag2);
      const folks = [
        [-6.15, 4.25, Math.PI + 0.35, 0, 0],
        [-5.5, 5.15, Math.PI - 0.2, 1, 1],
        [2.75, 4.15, Math.PI + 0.25, 0, 0],
        [4.5, 4.75, Math.PI - 0.35, 1, 0],
        [5.75, 4.15, Math.PI - 0.5, 1, 1],
        [2.95, 2.15, -0.2, 0, 1],
        [-4.4, 5.75, Math.PI + 0.1, 0, 0],
        [0.9, 5.9, Math.PI - 0.15, 1, 0],
      ];
      const cast1 = ["man_navy_suit", "woman_navy_skirt", "man_cream_shirt", "woman_cream_dress", "man_olive_casual", "woman_forest_dress", "woman_terra_casual"];
      folks.forEach(([px, pz, yaw, drink, dress], i) => addPlacePerson(g, rng, px, pz, yaw, { drink, dress, variant: cast1[i % cast1.length] }));
    }

    /* ---------- 2 · Festivales: pradera y montaña ---------- */
    {
      const g = new THREE.Group();
      world.add(g);
      placeSets.push(g);
      addGround(g, "meadow");
      const rng = mulberry32(3003);
      if (glbFestival) {
        g.add(glbFestival);
      } else {
        const mountainGeo = new THREE.ConeGeometry(1, 2, 6);
        const peaks = [
          [-11.6, -23.5, 8.4, 5.7, "#7d877c"],
          [-6.8, -26, 10.8, 6.7, "#67746b"],
          [-1.6, -24.5, 9.0, 5.9, "#838f82"],
          [3.4, -27, 11.6, 7.1, "#5f6c64"],
          [8.6, -24.8, 9.2, 6.1, "#758277"],
          [13.0, -23.5, 7.6, 5.3, "#6b7870"],
        ];
        peaks.forEach(([px, pz, ph, pr, c], i) => {
          const m = mesh(mountainGeo, std(c, { roughness: 1, flatShading: true }), px, ph / 2 - 0.3, pz, false, false);
          m.scale.set(pr, ph / 2, pr * 0.82);
          m.rotation.y = i * 0.7;
          g.add(m);
          if (i === 1 || i === 3 || i === 4) {
            const cap = mesh(mountainGeo, std("#f1e4cc", { roughness: 1, flatShading: true }), px, ph - 1.25, pz, false, false);
            cap.scale.set(pr * 0.27, ph * 0.085, pr * 0.22);
            cap.rotation.y = i * 0.7;
            g.add(cap);
          }
        });
      }
      const tb = makeTreeBuilder(3103);
      for (let i = 0; i < 16; i += 1) {
        const x = -12.4 + (i / 15) * 24.8 + (rng() - 0.5) * 1.2;
        const z = -11.4 - rng() * 3.4;
        tb.addPine(x, z, 3.6 + rng() * 2.1, rng() > 0.5 ? 1 : 0);
      }
      tb.addBroad(-8.8, -7.2, 3.5);
      tb.addBroad(8.6, -7.0, 3.4);
      for (const [bx, bz, br, tone] of [[-7.0, -5.0, 0.5, 0], [6.6, -5.4, 0.52, 1], [-9.6, -4.4, 0.46, 1], [9.4, -4.2, 0.44, 0]]) tb.addBush(bx, bz, br, tone);
      tb.finish(g);
      if (!glbFestival) {
        for (const [tx, tz, roofCol] of [[-9.8, -8.2, "#e6dcc6"], [8.9, -8.6, "#c9a24a"]]) {
          const tent = new THREE.Group();
          tent.position.set(tx, 0, tz);
          tent.add(mesh(new THREE.CylinderGeometry(0.85, 0.95, 1.35, 10), std("#efe2c8", { roughness: 0.9 }), 0, 0.68, 0, false));
          tent.add(mesh(new THREE.ConeGeometry(1.15, 1.15, 10), std(roofCol, { roughness: 0.9 }), 0, 1.92, 0, false));
          tent.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.6, 6), M.shellTrim, 0, 1.3, 0, false));
          g.add(tent);
        }
        for (const [rx, rz, rs] of [[-6.2, -2.0, 0.32], [6.4, -1.6, 0.28], [7.2, 5.6, 0.34], [-8.4, 2.4, 0.26]]) {
          const rock = mesh(pBlobGeo, std("#b3a58e", { roughness: 1 }), rx, rs * 0.42, rz, false, true);
          rock.scale.set(rs * 1.3, rs * 0.72, rs);
          g.add(rock);
        }
      }
      const festTops = [M.clothes[0], M.clothes[3], M.clothes[7], M.clothes[4], M.clothes[2], M.clothes[8], M.clothes[0]];
      const folks = [
        [-6.05, 4.3, Math.PI + 0.3, 1, 1],
        [-5.4, 5.0, Math.PI - 0.2, 1, 0],
        [2.95, 4.95, Math.PI + 0.25, 1, 0],
        [4.55, 5.5, Math.PI - 0.3, 1, 1],
        [5.75, 4.35, Math.PI - 0.45, 1, 0],
        [-4.9, 5.9, Math.PI + 0.15, 0, 1],
        [1.45, 6.0, Math.PI - 0.1, 1, 0],
      ];
      const cast2 = ["woman_cream_dress", "woman_terra_casual", "man_olive_casual", "woman_forest_dress", "man_cream_shirt", "woman_navy_skirt", "man_navy_suit"];
      folks.forEach(([px, pz, yaw, drink, dress], i) => addPlacePerson(g, rng, px, pz, yaw, { drink, dress, top: festTops[i % festTops.length], variant: cast2[i % cast2.length] }));
    }

    /* ---------- 3 · Celebraciones: jardín de finca ---------- */
    {
      const g = new THREE.Group();
      world.add(g);
      placeSets.push(g);
      addGround(g, "terrace");
      const rng = mulberry32(4004);
      if (glbEstate) {
        g.add(glbEstate);
      } else {
        const house = new THREE.Group();
        house.position.set(-6.3, 0, -14.8);
        const stone = std("#d8c4a6", { roughness: 0.92 });
        const roofMat = std("#3b3d35", { roughness: 0.85 });
        house.add(mesh(rb(10.6, 4.7, 3.2, 0.08), stone, 0, 2.35, 0, false));
        house.add(mesh(rb(4.0, 6.0, 3.4, 0.08), stone, 1.4, 3.0, 0.15, false));
        house.add(mesh(rb(11.1, 0.45, 3.7, 0.08), roofMat, 0, 4.82, 0, false));
        const hip = mesh(new THREE.ConeGeometry(1, 1, 4), roofMat, 1.4, 7.0, 0.15, false);
        hip.rotation.y = Math.PI / 4;
        hip.scale.set(2.9, 1.8, 2.4);
        house.add(hip);
        house.add(mesh(rb(0.5, 1.4, 0.5, 0.04), stone, -3.8, 5.5, -0.8, false));
        house.add(mesh(rb(0.5, 1.4, 0.5, 0.04), stone, 3.5, 5.5, -0.8, false));
        for (const cx of [0.75, 2.05]) house.add(mesh(new THREE.CylinderGeometry(0.13, 0.15, 3.6, 10), M.cup, cx, 1.8, 1.85, false));
        const facTex = new THREE.CanvasTexture(makeFacadeCanvas("#d8c4a6", 6, 3, 0.86, 4404));
        facTex.colorSpace = THREE.SRGBColorSpace;
        placeTextures.push(facTex);
        const fac = mesh(new THREE.PlaneGeometry(10.3, 4.5), new THREE.MeshStandardMaterial({ map: facTex, roughness: 0.9, emissive: new THREE.Color("#c98f52"), emissiveMap: facTex, emissiveIntensity: 0.42 }), 0, 2.35, 1.615, false, false);
        house.add(fac);
        g.add(house);
        for (const [hx, hz, hw] of [[-8.9, -9.2, 4.2], [7.6, -9.4, 4.6], [-11.4, -7.4, 2.6], [10.6, -7.2, 2.4]]) {
          const hedge = mesh(rb(hw, 1.05, 0.85, 0.22), std("#24432f", { roughness: 1 }), hx, 0.52, hz, false);
          g.add(hedge);
        }
      }
      const tb = makeTreeBuilder(4104);
      tb.addCypress(-10.2, -10.0, 6.4);
      tb.addCypress(-8.2, -10.6, 6.0);
      tb.addCypress(7.2, -10.4, 6.2);
      tb.addCypress(9.6, -9.8, 6.6);
      tb.addCypress(-11.4, -8.4, 5.6);
      tb.addCypress(11.2, -8.2, 5.4);
      tb.addBroad(-10.6, -5.6, 4.0);
      tb.addBroad(9.8, -5.4, 3.8);
      tb.finish(g);
      const bulbGeo = new THREE.SphereGeometry(0.065, 8, 6);
      const wireMat = new THREE.LineBasicMaterial({ color: new THREE.Color(P.shellTrim) });
      const strings = [
        [[-9.8, 4.4, -6.4], [-4.2, 3.9, -8.8], 9],
        [[-4.2, 3.9, -8.8], [2.4, 4.0, -8.4], 9],
        [[2.4, 4.0, -8.4], [7.8, 4.5, -6.2], 9],
      ];
      for (const [a, b, n] of strings) {
        const A = new THREE.Vector3(...a);
        const B = new THREE.Vector3(...b);
        const pts = [];
        for (let i = 0; i <= 16; i += 1) {
          const u = i / 16;
          const p = new THREE.Vector3().lerpVectors(A, B, u);
          p.y -= 0.55 * 4 * u * (1 - u);
          pts.push(p);
        }
        const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireMat);
        meshes.push(line);
        g.add(line);
        for (let k = 0; k < n; k += 1) {
          const u = (k + 0.5) / n;
          const p = new THREE.Vector3().lerpVectors(A, B, u);
          p.y -= 0.55 * 4 * u * (1 - u) + 0.07;
          g.add(mesh(bulbGeo, M.bulb, p.x, p.y, p.z, false, false));
          if (k % 2 === 0) addGlow(g, glowMats.lantern, p.x, p.y, p.z, 0.8, 0.8);
        }
      }
      for (const [px, pz, ph] of [[-9.8, -6.4, 4.6], [7.8, -6.2, 4.7]]) g.add(mesh(new THREE.CylinderGeometry(0.035, 0.05, ph, 8), M.shellTrim, px, ph / 2, pz, false));
      for (const [lx, lz, r, h] of [[-6.5, 4.7, 0.075, 0.24], [-6.85, 4.35, 0.055, 0.16], [2.2, 4.85, 0.07, 0.22], [2.55, 4.55, 0.05, 0.15], [-9.2, 3.2, 0.07, 0.2], [4.6, 4.1, 0.06, 0.18]]) {
        const lan = makeLantern(r, h);
        lan.position.set(lx, 0.01, lz);
        g.add(lan);
      }
      const table = makeRoundTable();
      table.scale.setScalar(0.88);
      table.position.set(5.15, 0, 4.95);
      g.add(table);
      const tableLan = makeLantern(0.05, 0.16);
      tableLan.position.set(5.15, 0.7, 4.95);
      g.add(tableLan);
      const folks = [
        [-6.1, 4.1, Math.PI + 0.4, 1, 1],
        [-5.45, 5.15, Math.PI - 0.15, 1, 0],
        [2.85, 4.3, Math.PI + 0.2, 1, 0],
        [4.1, 4.45, Math.PI - 0.35, 1, 1],
        [6.0, 4.35, Math.PI - 0.4, 1, 0],
        [1.15, 6.0, Math.PI - 0.1, 1, 1],
        [-4.5, 5.9, Math.PI + 0.1, 0, 0],
      ];
      const cast3 = ["woman_forest_dress", "man_navy_suit", "woman_cream_dress", "woman_navy_skirt", "man_cream_shirt", "woman_terra_casual"];
      folks.forEach(([px, pz, yaw, drink, dress], i) => addPlacePerson(g, rng, px, pz, yaw, { drink, dress, variant: cast3[i % cast3.length] }));
    }

    /* ---------- 4 · Actos publicitarios: terminal interior ---------- */
    {
      const g = new THREE.Group();
      world.add(g);
      placeSets.push(g);
      addGround(g, "terminal");
      const rng = mulberry32(5005);
      if (glbAirport) {
        g.add(glbAirport);
      } else {
        const wallTex = new THREE.CanvasTexture(makeTerminalCanvas());
        wallTex.colorSpace = THREE.SRGBColorSpace;
        wallTex.anisotropy = 4;
        placeTextures.push(wallTex);
        const wall = mesh(new THREE.PlaneGeometry(28, 17.5), new THREE.MeshBasicMaterial({ map: wallTex, toneMapped: false, fog: false }), 0, 8.75, -11.8, false, false);
        g.add(wall);
        const ceil = mesh(new THREE.PlaneGeometry(28, 27), std("#e8e0d2", { roughness: 0.9, side: THREE.DoubleSide }), 0, 8.9, -0.5, false, false);
        ceil.rotation.x = Math.PI / 2;
        g.add(ceil);
        const stripMat = new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff4dc"), toneMapped: false });
        for (const [lx, lz] of [[-6.2, -7], [-0.4, -7], [-6.2, -1.5], [-0.4, -1.5], [-6.2, 4], [-0.4, 4], [5.4, -7], [5.4, -1.5], [5.4, 4]]) g.add(mesh(rb(2.6, 0.06, 0.3, 0.02), stripMat, lx, 8.83, lz, false, false));
        const colMat = std("#ddd3c2", { roughness: 0.75 });
        for (const [cx, cz] of [[-9.5, -4.8], [2.95, -4.8]]) {
          g.add(mesh(rb(0.56, 8.9, 0.56, 0.04), colMat, cx, 4.45, cz, false));
          g.add(mesh(rb(0.6, 0.14, 0.6, 0.02), M.accent, cx, 2.7, cz, false, false));
          g.add(mesh(rb(0.7, 0.12, 0.7, 0.02), M.shellTrim, cx, 0.06, cz, false));
        }
        const sc = document.createElement("canvas");
        sc.width = 512;
        sc.height = 128;
        const sx = sc.getContext("2d");
        sx.fillStyle = "#132a22";
        sx.fillRect(0, 0, 512, 128);
        sx.strokeStyle = "#c9a24a";
        sx.lineWidth = 6;
        sx.strokeRect(6, 6, 500, 116);
        sx.fillStyle = "#f5eddd";
        sx.textAlign = "center";
        sx.textBaseline = "middle";
        sx.font = "600 54px system-ui, sans-serif";
        sx.fillText("SALIDAS  →", 256, 68);
        const signTex = new THREE.CanvasTexture(sc);
        signTex.colorSpace = THREE.SRGBColorSpace;
        placeTextures.push(signTex);
        const sign = new THREE.Group();
        sign.position.set(-1.15, 4.38, -3.2);
        sign.add(mesh(rb(2.7, 0.68, 0.08, 0.02), M.shell, 0, 0, 0, false));
        sign.add(mesh(new THREE.PlaneGeometry(2.62, 0.6), new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false, fog: false }), 0, 0, 0.05, false, false));
        for (const rx of [-1.0, 1.0]) sign.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 4.0, 6), M.shellTrim, rx, 2.2, 0, false));
        g.add(sign);
      }
      {
        const posts = [[3.4, 2.0], [4.6, 2.6], [5.8, 3.2]];
        for (const [px, pz] of posts) {
          g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.92, 8), M.chrome, px, 0.46, pz));
          g.add(mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 12), M.chrome, px, 0.02, pz, false));
          g.add(mesh(new THREE.SphereGeometry(0.055, 8, 6), M.accent, px, 0.95, pz, false));
        }
        for (let i = 0; i < posts.length - 1; i += 1) {
          const [ax, az] = posts[i];
          const [bx, bz] = posts[i + 1];
          const dx = bx - ax;
          const dz = bz - az;
          const len = Math.hypot(dx, dz);
          const belt = mesh(rb(len, 0.055, 0.02, 0.01), M.accent, (ax + bx) / 2, 0.82, (az + bz) / 2, false, false);
          belt.rotation.y = -Math.atan2(dz, dx);
          g.add(belt);
        }
      }
      const suit1 = makeSuitcase("#365443");
      suit1.position.set(-6.25, 0, 3.95);
      suit1.rotation.y = 0.7;
      g.add(suit1);
      const suit2 = makeSuitcase("#b98f6a");
      suit2.position.set(4.2, 0, 4.9);
      suit2.rotation.y = -0.4;
      g.add(suit2);
      const suit3 = makeSuitcase("#1e3040");
      suit3.position.set(1.75, 0, 5.65);
      suit3.rotation.y = 0.25;
      g.add(suit3);
      const folks = [
        [-5.95, 4.4, Math.PI + 0.4, 0, 0],
        [-5.35, 5.15, Math.PI - 0.2, 1, 1],
        [3.0, 4.5, Math.PI + 0.2, 1, 0],
        [4.75, 5.45, Math.PI - 0.35, 0, 1],
        [5.9, 4.3, Math.PI - 0.4, 1, 0],
        [1.0, 5.95, Math.PI - 0.1, 0, 1],
        [-4.4, 5.85, Math.PI + 0.15, 0, 0],
      ];
      const cast4 = ["man_navy_suit", "woman_terra_casual", "man_cream_shirt", "woman_navy_skirt", "man_olive_casual", "woman_cream_dress", "woman_forest_dress"];
      folks.forEach(([px, pz, yaw, drink, dress], i) => addPlacePerson(g, rng, px, pz, yaw, { drink, dress, variant: cast4[i % cast4.length] }));
    }
  }

  /* ---------- camera ---------- */
  let aspect = 1;
  let viewW = 1;
  let viewH = 1;
  let curDistance = 15;

  function resize() {
    viewW = canvas.clientWidth || window.innerWidth;
    viewH = canvas.clientHeight || window.innerHeight;
    aspect = Math.max(0.3, viewW / Math.max(1, viewH));
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(viewW, viewH, false);
  }

  function sampleKeys(t) {
    let i = 0;
    while (i < KEYS.length - 2 && t > KEYS[i + 1].t) i += 1;
    const k0 = KEYS[i];
    const k1 = KEYS[i + 1];
    const u = clamp01((t - k0.t) / Math.max(1e-6, k1.t - k0.t));
    const s = 0.5 - 0.5 * Math.cos(Math.PI * u);
    const portrait = aspect < 0.82;
    const l0 = portrait && k0.lookP ? k0.lookP : k0.look;
    const l1 = portrait && k1.lookP ? k1.lookP : k1.look;
    return {
      lx: lerp(l0[0], l1[0], s),
      ly: lerp(l0[1], l1[1], s),
      lz: lerp(l0[2], l1[2], s),
      az: lerp(k0.az, k1.az, s),
      el: lerp(k0.el, k1.el, s),
      fit: portrait ? lerp(k0.fitP ?? k0.fit, k1.fitP ?? k1.fit, s) : lerp(k0.fit, k1.fit, s),
      aim: portrait ? lerp(k0.aimP ?? k0.aim ?? 0, k1.aimP ?? k1.aim ?? 0, s) : lerp(k0.aim ?? 0, k1.aim ?? 0, s),
    };
  }

  function updateCamera(t, time) {
    const k = sampleKeys(t);
    const tanHalf = Math.tan((FOV * DEG) / 2);
    let d = k.fit / (2 * tanHalf * aspect);
    // small idle drift so the scene breathes when the visitor stops scrolling
    const driftAz = Math.sin(time * 0.11) * 0.01;
    const driftEl = Math.sin(time * 0.083 + 1.2) * 0.0035;
    const az = (k.az + driftAz * (180 / Math.PI) * 0.6) * DEG;
    const el = (k.el + driftEl * (180 / Math.PI) * 0.6) * DEG;
    camera.position.set(
      k.lx + d * Math.cos(el) * Math.sin(az),
      k.ly + d * Math.sin(el),
      k.lz + d * Math.cos(el) * Math.cos(az)
    );
    camera.lookAt(k.lx, k.ly + k.aim, k.lz);
    camera.updateMatrixWorld();
    curDistance = d;
    // the Escenarios venues have far backgrounds (mountains, apron, skyline): use a lighter, wider haze
    const fogNear = PLACES ? d + 12 : d + 3;
    const fogFar = PLACES ? d + 110 : d + 30;
    scene.fog.near = fogNear;
    scene.fog.far = fogFar;
  }

  /* ---------- places update (open trailer, sliding venues) ---------- */

  function updatePlaces(t, time) {
    const f = clamp01(t) * (PLACE_N - 1);
    for (let i = 0; i < placeSets.length; i += 1) {
      const g = placeSets[i];
      g.position.x = PLACE_CX + (i - f) * PLACE_W;
      g.visible = Math.abs(i - f) < 0.995;
    }

    // trailer: always open, exactly like the last stage of the scroll film
    trailer.visible = !glbTrailer;
    trailer.position.x = TRAILER_X;
    rigParts.visible = false;
    cab.visible = false;
    rigGlowMat.opacity = 0;
    puffMat.opacity = 0;
    hitch.visible = true;
    const openAngle = -1.72;
    hinge.rotation.x = openAngle;
    const cosO = Math.cos(openAngle);
    const sinO = Math.sin(openAngle);
    for (const st of struts) {
      tmpA.set(st.sx, 3.24, 1.12);
      const ly = -1.62;
      const lz = -0.07;
      tmpB.set(st.sx, 3.36 + ly * cosO - lz * sinO, 1.1 + ly * sinO + lz * cosO);
      placeBar(st.bar, tmpA, tmpB);
      st.bar.visible = true;
    }
    deckPivot.visible = true;
    deckPivot.rotation.x = 0;
    stepsRoot.visible = true;
    stepsRoot.rotation.x = 0;

    const flicker = 1 + Math.sin(time * 2.1) * 0.025;
    M.led.color.copy(ledColor);
    glowMats.led.opacity = 0.46 * flicker;
    ledLightA.intensity = L.led * 0.8 * flicker;
    ledLightB.intensity = L.led * 0.3 * flicker;
    if (glbLights) {
      glbLights.userData.screen.intensity = L.screen;
      glbLights.userData.ledA.intensity = L.led * 0.8 * flicker;
      glbLights.userData.ledB.intensity = L.led * 0.3 * flicker;
    }

    impactGroup.visible = true;
    impactGroup.scale.set(1, 1, 1);
    sideLeftGroup.visible = true;
    sideRightGroup.visible = true;
    sideLeftGroup.scale.set(1, 1, 1);
    sideRightGroup.scale.set(1, 1, 1);
    screenMat.color.setScalar(1);
    sideMatL.color.setScalar(1);
    sideMatR.color.setScalar(1);
    glowMats.screen.opacity = 0.17;
    screenLight.intensity = L.screen;
    matGroup.visible = true;
    matGroup.scale.set(1, 1, 1);
    monitorGroup.visible = true;
    monitorGroup.position.y = 0.94;
    projectorGroup.visible = true;
    projectorGroup.position.y = 3.3;
    bagL.visible = true;
    bagL.scale.setScalar(1);
    bagR.visible = true;
    bagR.scale.setScalar(1);
    updateScreen(0);

    // only the girl on the mat; the film cast, food truck and festival stay out
    golfer.root.visible = false;
    ball.visible = false;
    event.visible = false;
    truck.visible = false;
    truckLight.intensity = 0;
    glowMats.truck.opacity = 0;
    for (const p of festoonData.poles) p.g.visible = false;
    for (const s of festoonData.strings) s.visible = false;
    festoonData.bulbs.visible = false;
    glowMats.festoon.opacity = 0;
    glowMats.lantern.opacity = 0.58 + Math.sin(time * 1.3) * 0.03;
    glowMats.sun.opacity = 0;

    if (girl && !glbGirl) {
      girl.body.rotation.z = Math.sin(time * 0.55) * 0.008;
      girl.torso.rotation.x = 0.1 + Math.sin(time * 0.5 + 0.7) * 0.006;
      girl.head.rotation.y = 0.12 + Math.sin(time * 0.32) * 0.07;
      girl.head.rotation.x = 0.05 + Math.sin(time * 0.41 + 1) * 0.02;
      girl.tail.rotation.x = 0.22 + Math.sin(time * 0.9) * 0.05;
    }
    if (glbGirl) {
      glbGirl.rotation.z = Math.sin(time * 0.5) * 0.007;
      glbGirl.rotation.y = 0.14 + Math.sin(time * 0.3) * 0.025;
    }
    for (const f2 of flags) {
      f2.flag.rotation.y = f2.base + Math.sin(time * 1.6 + f2.phase) * 0.14 + Math.sin(time * 2.7 + f2.phase * 1.3) * 0.05;
    }
    for (const p of placePeople) {
      p.rotation.z = Math.sin(time * 0.65 + p.userData.phase) * 0.012;
    }
    updateCamera(0, time);
  }

  /* ---------- timeline update ---------- */

  const bulbMatrix = new THREE.Matrix4();
  const bulbScaleVec = new THREE.Vector3();
  const bulbQuat = new THREE.Quaternion();
  const bulbZero = new THREE.Vector3(0, 0, 0);

  function updateScreen(flight) {
    if (Math.abs(flight - flightState) < 0.0025) return;
    flightState = flight;
    drawScreen(screenCanvas, P, flight);
    screenTexture.needsUpdate = true;
  }

  function update(t, time = 0) {
    const tt = clamp01(t);
    if (PLACES) {
      updatePlaces(tt, time);
      return;
    }
    const p1 = seg(tt, 0, S2);
    const p2 = seg(tt, S2, S3);
    const p3 = seg(tt, S3, S4);
    const p4 = seg(tt, S4, S5);
    const p5 = seg(tt, S5, S6);
    const stage4On = tt >= S4 - 0.0005;

    /* --- stage 1: the truck drives in, then its cab, wheels and axles vanish --- */
    if (arrival) {
      const drive = easeOutCubic(seg(p1, 0.0, 1.0));
      const travel = (1 - drive) * 8.0;
      trailer.position.x = TRAILER_X + travel;
      const spin = travel / 0.36;
      for (const wg of rigWheels) wg.rotation.z = -spin;
      const fade = 1 - easeInOutCubic(seg(p2, 0.0, 0.15));
      const lift = (1 - fade) * 0.32;
      for (const m of rigMats) m.opacity = fade;
      rigGlowMat.opacity = fade * 0.85;
      cab.position.y = lift;
      rigParts.position.y = lift * 0.5;
      puffMat.opacity = Math.sin(Math.PI * clamp01(seg(p2, 0.0, 0.2))) * 0.5;
      cab.visible = fade > 0.004;
      rigParts.visible = fade > 0.004;
    } else {
      trailer.position.x = TRAILER_X;
      rigGlowMat.opacity = 0;
      puffMat.opacity = 0;
    }

    /* --- stage 2: unfold --- */
    const kOpen = arrival ? 0.13 : 0.02;
    const kDeck = 0.34;
    const kStep = 0.46;
    const kLed = arrival ? 0.54 : 0.52;
    const open = easeInOutCubic(seg(p2, kOpen, kOpen + 0.34));
    hinge.rotation.x = -open * 1.72;
    // struts
    const cosO = Math.cos(hinge.rotation.x);
    const sinO = Math.sin(hinge.rotation.x);
    for (const st of struts) {
      tmpA.set(st.sx, 3.24, 1.12);
      const ly = -1.62;
      const lz = -0.07;
      tmpB.set(st.sx, 3.36 + ly * cosO - lz * sinO, 1.1 + ly * sinO + lz * cosO);
      placeBar(st.bar, tmpA, tmpB);
      st.bar.visible = open > 0.03;
    }
    const dOpen = easeInOutCubic(seg(p2, kDeck, kDeck + 0.34));
    deckPivot.visible = open > 0.04 && dOpen > 0.0005;
    deckPivot.rotation.x = -(1 - dOpen) * 1.45;

    const stepS = easeOutBack(seg(p2, kStep, kStep + 0.32), 0.7);
    stepsRoot.visible = p2 > kStep - 0.02;
    stepsRoot.rotation.x = (1 - stepS) * 1.35;

    const ledOn = easeOutCubic(seg(p2, kLed, kLed + 0.38));
    M.led.color.copy(ledColor).multiplyScalar(0.04 + 0.96 * ledOn);
    const flicker = 1 + Math.sin(time * 2.1) * 0.025 * ledOn;
    glowMats.led.opacity = ledOn * 0.46 * flicker;
    ledLightA.intensity = ledOn * L.led * 0.8 * flicker;
    ledLightB.intensity = ledOn * L.led * 0.3 * flicker;

    /* --- stage 3: simulator --- */
    const screenIn = easeOutCubic(seg(p3, 0.03, 0.28));
    impactGroup.visible = p3 > 0.02;
    impactGroup.scale.set(1, 0.02 + 0.98 * screenIn, 1);
    const screenOn = smoothstep(0.08, 0.34, p3);
    screenMat.color.setScalar(0.22 + 0.78 * screenOn);
    glowMats.screen.opacity = screenOn * 0.17;
    screenLight.intensity = screenOn * L.screen;

    const sideIn = easeOutCubic(seg(p3, 0.07, 0.32));
    sideLeftGroup.visible = p3 > 0.08;
    sideRightGroup.visible = p3 > 0.08;
    sideLeftGroup.scale.set(1, 0.02 + 0.98 * sideIn, 1);
    sideRightGroup.scale.set(1, 0.02 + 0.98 * sideIn, 1);
    const sideOn = smoothstep(0.14, 0.4, p3);
    sideMatL.color.setScalar(0.22 + 0.78 * sideOn);
    sideMatR.color.setScalar(0.22 + 0.78 * sideOn);

    const matIn = easeOutCubic(seg(p3, 0.16, 0.46));
    matGroup.visible = p3 > 0.2;
    matGroup.scale.set(1, 1, 0.02 + 0.98 * matIn);

    const monIn = easeOutBack(seg(p3, 0.34, 0.58), 1.1);
    monitorGroup.visible = p3 > 0.33;
    monitorGroup.position.y = 0.94 - (1 - monIn) * 0.72;

    const projIn = easeOutCubic(seg(p3, 0.3, 0.52));
    projectorGroup.visible = p3 > 0.29;
    projectorGroup.position.y = 3.3 + (1 - projIn) * 0.42;

    const bagA = easeOutBack(seg(p3, 0.42, 0.66), 1.4);
    const bagB = easeOutBack(seg(p3, 0.48, 0.72), 1.4);
    bagL.visible = bagA > 0.01;
    bagL.scale.setScalar(Math.max(0.001, bagA));
    bagR.visible = bagB > 0.01;
    bagR.scale.setScalar(Math.max(0.001, bagB));

    /* --- stage 4: golfer + ball --- */
    const relax = easeInOutCubic(seg(p5, 0.0, 0.26));
    golfer.root.visible = stage4On;
    if (stage4On) {
      const walk = easeInOutCubic(seg(p4, 0.0, 0.22));
      const bob = Math.abs(Math.sin(walk * Math.PI * 3.5)) * 0.035 * (1 - walk);
      const gx = lerp(2.35, 0, walk);
      const gz = lerp(1.42, 0.82, walk);
      golfer.root.position.set(gx, 1.02 + bob, gz);

      const address = easeOutCubic(seg(p4, 0.2, 0.32)) * (1 - relax);
      const back = easeInOutSine(seg(p4, 0.32, 0.53));
      const down = easeInCubic(seg(p4, 0.53, 0.575));
      const follow = easeOutCubic(seg(p4, 0.575, 0.72));
      const settle = seg(p4, 0.72, 1.0);

      let armsAngle;
      if (p4 < 0.53) armsAngle = -2.5 * back;
      else if (p4 < 0.575) armsAngle = -2.5 + 4.25 * down;
      else armsAngle = 1.75 - 0.32 * follow - 0.1 * settle;
      armsAngle = lerp(armsAngle, -0.42, relax);
      golfer.arms.rotation.x = armsAngle;
      golfer.arms.rotation.z = (-0.5 * back * (1 - down) + 0.42 * follow) * (1 - relax);

      let yaw;
      if (p4 < 0.53) yaw = -0.52 * back;
      else if (p4 < 0.575) yaw = -0.52 + 0.68 * down;
      else yaw = 0.16 + 0.36 * follow;
      yaw = lerp(yaw, 0, relax);
      golfer.torso.rotation.y = yaw;

      let lean;
      if (p4 < 0.53) lean = -0.5 + 0.07 * back;
      else if (p4 < 0.575) lean = -0.43 - 0.03 * down;
      else lean = -0.46 + 0.12 * follow;
      lean = lean * (0.2 + 0.8 * address) + 0.02 * (1 - address);
      lean = lerp(lean, -0.04, relax);
      golfer.torso.rotation.x = lean;
      golfer.head.rotation.y = -yaw * 0.55;
      golfer.head.rotation.x = 0.22 * address * (1 - relax);

      const crouch = address * (1 - relax * 0.6);
      golfer.hips.position.y = 0.98 - 0.055 * crouch;
      golfer.legL.thigh.rotation.x = 0.2 * crouch;
      golfer.legR.thigh.rotation.x = 0.2 * crouch;
      golfer.legL.shin.rotation.x = -0.4 * crouch;
      golfer.legR.shin.rotation.x = -0.4 * crouch;
      golfer.legL.foot.rotation.x = 0.2 * crouch;
      golfer.legR.foot.rotation.x = 0.2 * crouch;
      golfer.legL.thigh.rotation.z = -0.09 * crouch;
      golfer.legR.thigh.rotation.z = 0.09 * crouch;
      golfer.torso.position.y = 0.02 - 0.01 * crouch;
      golfer.body.rotation.y = 0;
    }

    const flight = easeOutCubic(seg(p4, 0.565, 0.86));
    updateScreen(flight);
    if (stage4On) {
      const fly = seg(p4, 0.565, 0.70);
      if (fly > 0 && fly < 1) {
        ball.visible = true;
        const bx = lerp(-0.04, 0.32, fly);
        const bz = lerp(0.48, -0.82, fly);
        const by = lerp(1.08, 2.18, fly) + Math.sin(Math.PI * fly) * 0.8;
        ball.position.set(bx, by, bz);
      } else {
        ball.visible = false;
      }
    } else {
      ball.visible = false;
    }

    /* --- stage 5: event fills up --- */
    for (const item of eventItems) {
      const a = item.ease(seg(p5, item.start, item.start + item.dur));
      const show = p5 > item.start - 0.001 && a > 0.001;
      item.obj.visible = show;
      if (show) {
        item.obj.position.y = item.y0 - (1 - a) * item.rise;
        const sc = item.from + (1 - item.from) * a;
        item.obj.scale.setScalar(sc);
      }
    }
    // gentle people sway
    for (const person of people) {
      if (person.visible) {
        person.rotation.z = Math.sin(time * 0.7 + person.userData.phase) * 0.014;
      }
    }
    // lantern glow
    glowMats.lantern.opacity = smoothstep(0.16, 0.36, p5) * 0.62;

    // truck rolls in from the right
    const trIn = easeOutCubic(seg(p5, 0.02, 0.44));
    truck.visible = p5 > 0.004;
    if (truck.visible) {
      const dx = (1 - trIn) * 10.5;
      truck.position.x = TRUCK_X + dx;
      const spin = dx / 0.4;
      for (const wg of truckWheels) wg.rotation.z = -spin;
      truckLight.intensity = trIn * L.truck + Math.sin(time * 3.1) * 0.35 * trIn;
      glowMats.truck.opacity = trIn * 0.5;
    } else {
      truckLight.intensity = 0;
      glowMats.truck.opacity = 0;
    }

    // festoon poles, wires and bulbs
    const poleIn = easeOutCubic(seg(p5, 0.4, 0.54));
    for (const p of festoonData.poles) {
      p.g.visible = p5 > 0.4;
      p.g.scale.set(1, Math.max(0.001, poleIn), 1);
    }
    const fs = seg(p5, 0.44, 0.82);
    festoonData.wireMat.opacity = clamp01(fs * 6) * 0.7;
    glowMats.festoon.opacity = smoothstep(0.35, 0.95, fs) * 0.55 * flicker;
    for (const item of festoonData.bulbItems) {
      const a = easeOutBack(clamp01((fs - 0.04 - item.order * 0.62) / 0.3), 1.3);
      const s = fs > 0.001 ? Math.max(0.0001, a) : 0.0001;
      if (a > 0.01) {
        bulbScaleVec.set(s, s, s);
        bulbMatrix.compose(item.pos, bulbQuat, bulbScaleVec);
      } else {
        bulbMatrix.compose(item.pos, bulbQuat, bulbZero);
      }
      festoonData.bulbs.setMatrixAt(item.idx, bulbMatrix);
    }
    festoonData.bulbs.instanceMatrix.needsUpdate = true;
    festoonData.bulbs.visible = fs > 0.01;

    for (const f of flags) {
      f.flag.rotation.y = f.base + Math.sin(time * 1.6 + f.phase) * 0.14 + Math.sin(time * 2.7 + f.phase * 1.3) * 0.05;
    }

    // sun + dust + atmosphere
    glowMats.sun.opacity = 0.5 + 0.32 * smoothstep(0.6, 0.95, tt) + Math.sin(time * 0.4) * 0.015;
    if (dust) {
      dust.rotation.y = Math.sin(time * 0.08) * 0.05;
      dust.position.y = Math.sin(time * 0.22) * 0.08;
    }

    updateCamera(tt, time);
  }

  /* ---------- render loop support ---------- */
  let frameAcc = 0;
  let frameCount = 0;
  let lastFrame = 0;
  let curDpr = Math.min(window.devicePixelRatio || 1, maxDpr);

  function render() {
    const now = performance.now();
    if (lastFrame) {
      const dt = now - lastFrame;
      if (dt < 120) {
        frameAcc += dt;
        frameCount += 1;
        if (frameCount >= 75) {
          const avg = frameAcc / frameCount;
          frameAcc = 0;
          frameCount = 0;
          if (avg > 27 && curDpr > 1) {
            curDpr = Math.max(1, curDpr - 0.25);
            renderer.setPixelRatio(curDpr);
            renderer.setSize(viewW, viewH, false);
          }
        }
      }
    }
    lastFrame = now;
    renderer.render(scene, camera);
  }

  function dispose() {
    for (const m of meshes) {
      if (m.geometry) m.geometry.dispose();
    }
    const mats = new Set(meshes.map((m) => m.material));
    for (const m of mats) if (m && m.dispose) m.dispose();
    Object.values(M).forEach((v) => {
      if (Array.isArray(v)) v.forEach((m) => m.dispose && m.dispose());
      else if (v && v.dispose) v.dispose();
    });
    Object.values(glowMats).forEach((m) => m.dispose());
    if (glowTex) glowTex.dispose();
    if (screenTexture) screenTexture.dispose();
    if (sideMatL && sideMatL.map) sideMatL.map.dispose();
    if (sideMatR && sideMatR.map) sideMatR.map.dispose();
    if (liveryTex.lockup) liveryTex.lockup.dispose();
    if (liveryTex.symbol) liveryTex.symbol.dispose();
    if (liveryTex.lockupLight) liveryTex.lockupLight.dispose();
    if (liveryTex.symbolLight) liveryTex.symbolLight.dispose();
    for (const t of placeTextures) t.dispose();
    if (fallbackLockupTex) fallbackLockupTex.dispose();
    if (turfTex) turfTex.dispose();
    for (const m of rigMats) if (m && m.dispose) m.dispose();
    rigGlowMat.dispose();
    puffMat.dispose();
    Object.values(geoCache).forEach((g) => g && g.dispose && g.dispose());
    // Blender GLB models
    const gltfRoots = [glbTrailer, glbGirl, glbAds, glbCity, glbEstate, glbAirport, glbFestival].filter(Boolean);
    if (glbPeople) gltfRoots.push(...Object.values(glbPeople.templates));
    const seenGeo = new Set();
    const seenMat = new Set();
    for (const root of gltfRoots) {
      root.traverse((o) => {
        if (o.geometry && !seenGeo.has(o.geometry)) {
          seenGeo.add(o.geometry);
          o.geometry.dispose();
        }
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (!m || seenMat.has(m)) continue;
          seenMat.add(m);
          for (const key of ["map", "emissiveMap", "normalMap", "roughnessMap", "metalnessMap"]) if (m[key] && m[key].dispose) m[key].dispose();
          if (m.dispose) m.dispose();
        }
      });
    }
    renderer.dispose();
  }

  resize();
  update(0, 0);
  if (window.__GOLFDECK_DEBUG__) {
    if (PLACES) window.__gdPlaces = { scene, camera, renderer, M, P, FX, placeSets, girl, glbTrailer, glbGirl, glbAds, glbCity, glbEstate, glbAirport, glbFestival, glbPeople };
    else window.__gdScene = { scene, camera, renderer, M, P, FX };
  }

  return { update, render, resize, dispose };
}

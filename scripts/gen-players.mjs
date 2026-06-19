// Generates premium, non-copyrighted SVG placeholder portraits for each team's
// featured player. Run with: node scripts/gen-players.mjs
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = join(__dirname, "..", "public", "assets", "players");

/**
 * @typedef {Object} Player
 * @property {string} id        team id / file name
 * @property {string} initials  player initials shown on the kit
 * @property {string} num       shirt number
 * @property {string} primary   main jersey colour
 * @property {string} secondary secondary / accent colour
 * @property {string} hair      hair colour
 * @property {string} skin      skin tone
 * @property {"solid"|"stripes"|"sash"} style jersey pattern
 */

/** @type {Player[]} */
const players = [
  { id: "france", initials: "KM", num: "10", primary: "#1e40af", secondary: "#ef4444", hair: "#2b1d14", skin: "#a9744f", style: "solid" },
  { id: "argentina", initials: "LM", num: "10", primary: "#75aadb", secondary: "#ffffff", hair: "#3b2a1a", skin: "#d8a878", style: "stripes" },
  { id: "brazil", initials: "VJ", num: "7", primary: "#facc15", secondary: "#16a34a", hair: "#0f0a06", skin: "#7a4a2b", style: "solid" },
  { id: "portugal", initials: "CR", num: "7", primary: "#b91c1c", secondary: "#15803d", hair: "#1a120b", skin: "#c4895c", style: "sash" },
  { id: "england", initials: "JB", num: "10", primary: "#f8fafc", secondary: "#1d4ed8", hair: "#1c140d", skin: "#9c6a44", style: "solid" },
  { id: "spain", initials: "LY", num: "19", primary: "#dc2626", secondary: "#fbbf24", hair: "#100a05", skin: "#b07a4e", style: "sash" },
];

const pattern = (p) => {
  if (p.style === "stripes") {
    return `
    <g clip-path="url(#torso)">
      ${[60, 100, 140, 180, 220, 260]
        .map(
          (x) =>
            `<rect x="${x}" y="196" width="20" height="160" fill="${p.secondary}" fill-opacity="0.85"/>`
        )
        .join("")}
    </g>`;
  }
  if (p.style === "sash") {
    return `
    <g clip-path="url(#torso)">
      <path d="M70 196 L130 196 L250 330 L250 360 L190 360 Z" fill="${p.secondary}" fill-opacity="0.9"/>
    </g>`;
  }
  return "";
};

const svg = (p) => `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">
  <defs>
    <radialGradient id="bg" cx="50%" cy="32%" r="80%">
      <stop offset="0%" stop-color="${p.primary}" stop-opacity="0.95"/>
      <stop offset="55%" stop-color="${p.primary}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#05080f"/>
    </radialGradient>
    <radialGradient id="spot" cx="50%" cy="30%" r="45%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.35"/>
    </linearGradient>
    <clipPath id="torso">
      <path d="M58 320 C58 232 104 196 160 196 C216 196 262 232 262 320 Z"/>
    </clipPath>
  </defs>

  <!-- backdrop -->
  <rect width="320" height="320" fill="url(#bg)"/>
  <rect width="320" height="320" fill="url(#spot)"/>

  <!-- neck -->
  <rect x="142" y="158" width="36" height="50" rx="14" fill="${p.skin}"/>
  <rect x="142" y="158" width="36" height="50" rx="14" fill="#000000" fill-opacity="0.12"/>

  <!-- torso / jersey -->
  <path d="M58 320 C58 232 104 196 160 196 C216 196 262 232 262 320 Z" fill="${p.primary}"/>
  ${pattern(p)}
  <path d="M58 320 C58 232 104 196 160 196 C216 196 262 232 262 320 Z" fill="url(#shade)"/>
  <!-- collar -->
  <path d="M138 198 L160 224 L182 198 L172 196 L160 208 L148 196 Z" fill="${p.secondary}"/>

  <!-- shirt number -->
  <text x="160" y="300" font-family="Arial, sans-serif" font-size="58" font-weight="800" fill="#ffffff" fill-opacity="0.92" text-anchor="middle">${p.num}</text>

  <!-- head -->
  <ellipse cx="160" cy="116" rx="52" ry="56" fill="${p.skin}"/>
  <!-- ear -->
  <circle cx="110" cy="120" r="9" fill="${p.skin}"/>
  <circle cx="210" cy="120" r="9" fill="${p.skin}"/>
  <!-- soft face shading -->
  <ellipse cx="160" cy="116" rx="52" ry="56" fill="url(#shade)" fill-opacity="0.4"/>
  <!-- hair -->
  <path d="M108 110 C108 64 150 56 160 56 C170 56 212 64 212 110 C212 92 196 80 160 80 C124 80 108 92 108 110 Z" fill="${p.hair}"/>
  <path d="M108 112 C100 96 108 70 132 62 C120 78 118 96 120 112 Z" fill="${p.hair}"/>
  <!-- eyes -->
  <circle cx="140" cy="116" r="5" fill="#15110c"/>
  <circle cx="180" cy="116" r="5" fill="#15110c"/>
  <!-- brows -->
  <rect x="131" y="103" width="18" height="4" rx="2" fill="${p.hair}"/>
  <rect x="171" y="103" width="18" height="4" rx="2" fill="${p.hair}"/>
  <!-- smile -->
  <path d="M146 140 Q160 152 174 140" stroke="#5b3a25" stroke-width="4" fill="none" stroke-linecap="round"/>

  <!-- initials chip -->
  <g>
    <rect x="120" y="232" width="80" height="26" rx="13" fill="#000000" fill-opacity="0.28"/>
    <text x="160" y="250" font-family="Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="2" fill="#ffffff" text-anchor="middle">${p.initials}</text>
  </g>
</svg>`;

for (const p of players) {
  writeFileSync(join(out, `${p.id}.svg`), svg(p));
  console.log("wrote", p.id);
}

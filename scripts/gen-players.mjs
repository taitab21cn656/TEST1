// Generates lightweight, non-copyrighted SVG placeholder portraits for each
// team's featured player. Run with: node scripts/gen-players.mjs
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = join(__dirname, "..", "public", "assets", "players");

const players = [
  { id: "france", initials: "KM", c1: "#3b82f6", c2: "#1e3a8a", num: "10" },
  { id: "argentina", initials: "LM", c1: "#38bdf8", c2: "#0ea5e9", num: "10" },
  { id: "brazil", initials: "VJ", c1: "#facc15", c2: "#16a34a", num: "7" },
  { id: "portugal", initials: "CR", c1: "#ef4444", c2: "#7f1d1d", num: "7" },
  { id: "england", initials: "JB", c1: "#cbd5e1", c2: "#2563eb", num: "10" },
  { id: "spain", initials: "LY", c1: "#ef4444", c2: "#f59e0b", num: "19" },
];

const svg = ({ initials, c1, c2, num }) => `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">
  <defs>
    <radialGradient id="bg" cx="50%" cy="35%" r="75%">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </radialGradient>
    <linearGradient id="jersey" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.25"/>
    </linearGradient>
  </defs>
  <rect width="320" height="320" fill="url(#bg)"/>
  <circle cx="160" cy="120" r="58" fill="#f4d6b8"/>
  <path d="M70 320 C70 230 110 196 160 196 C210 196 250 230 250 320 Z" fill="url(#jersey)"/>
  <path d="M70 320 C70 230 110 196 160 196 C210 196 250 230 250 320 Z" fill="${c1}" fill-opacity="0.55"/>
  <text x="160" y="290" font-family="Arial, sans-serif" font-size="64" font-weight="800" fill="#ffffff" fill-opacity="0.9" text-anchor="middle">${num}</text>
  <text x="160" y="135" font-family="Arial, sans-serif" font-size="42" font-weight="800" fill="#1f2937" text-anchor="middle">${initials}</text>
</svg>`;

for (const p of players) {
  writeFileSync(join(out, `${p.id}.svg`), svg(p));
  console.log("wrote", p.id);
}

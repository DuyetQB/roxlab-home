import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const dir = path.join(__dirname, "../public/images");
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function speakerSvg(w = 800, h = 800, variant = "front") {
  const cx = w / 2;
  const bodyW = w * 0.45;
  const bodyH = h * 0.65;
  const bodyX = cx - bodyW / 2;
  const bodyY = h * 0.15;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0A0A0A"/>
      <stop offset="100%" style="stop-color:#151515"/>
    </linearGradient>
    <linearGradient id="body" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#2a2a2a"/>
      <stop offset="50%" style="stop-color:#1a1a1a"/>
      <stop offset="100%" style="stop-color:#0f0f0f"/>
    </linearGradient>
    <linearGradient id="metal" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#c0c0c0"/>
      <stop offset="50%" style="stop-color:#888"/>
      <stop offset="100%" style="stop-color:#444"/>
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:transparent"/>
      <stop offset="50%" style="stop-color:#D4AF37"/>
      <stop offset="100%" style="stop-color:transparent"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="40%" r="50%">
      <stop offset="0%" style="stop-color:#D4AF37;stop-opacity:0.15"/>
      <stop offset="100%" style="stop-color:#D4AF37;stop-opacity:0"/>
    </radialGradient>
    <filter id="shadow">
      <feDropShadow dx="0" dy="20" stdDeviation="30" flood-color="#000" flood-opacity="0.5"/>
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <ellipse cx="${cx}" cy="${bodyY + bodyH + 20}" rx="${bodyW * 0.4}" ry="15" fill="#000" opacity="0.4"/>
  <ellipse cx="${cx}" cy="${bodyY + bodyH * 0.3}" rx="${bodyW * 0.8}" ry="${bodyH * 0.5}" fill="url(#glow)"/>
  <rect x="${bodyX}" y="${bodyY}" width="${bodyW}" height="${bodyH}" rx="40" fill="url(#body)" filter="url(#shadow)"/>
  <rect x="${bodyX}" y="${bodyY}" width="${bodyW}" height="${bodyH * 0.12}" rx="40" fill="url(#metal)"/>
  <rect x="${bodyX + 5}" y="${bodyY + bodyH * 0.11}" width="${bodyW - 10}" height="1" fill="url(#gold)" opacity="0.6"/>
  ${variant === "front" ? `<ellipse cx="${cx}" cy="${bodyY + bodyH * 0.55}" rx="${bodyW * 0.35}" ry="${bodyH * 0.25}" fill="none" stroke="#D4AF37" stroke-width="0.5" opacity="0.2"/>` : ""}
  ${variant === "side" ? `<rect x="${bodyX + bodyW * 0.7}" y="${bodyY + bodyH * 0.2}" width="3" height="${bodyH * 0.6}" rx="1" fill="#fff" opacity="0.1"/>` : ""}
  ${variant === "top" ? `<circle cx="${cx}" cy="${bodyY + bodyH * 0.5}" r="${bodyW * 0.3}" fill="none" stroke="#D4AF37" stroke-width="1" opacity="0.3"/><circle cx="${cx}" cy="${bodyY + bodyH * 0.5}" r="8" fill="#D4AF37" opacity="0.5"/>` : ""}
  <circle cx="${cx}" cy="${bodyY + bodyH * 0.92}" r="4" fill="#D4AF37" opacity="0.8"/>
  <rect x="${bodyX + bodyW * 0.15}" y="${bodyY + bodyH * 0.88}" width="${bodyW * 0.7}" height="${bodyH * 0.06}" rx="8" fill="url(#metal)"/>
</svg>`;
}

function roomSvg(w, h, room = "living") {
  const colors = {
    living: { wall: "#1a1815", accent: "#D4AF37", floor: "#0f0e0c" },
    bedroom: { wall: "#121418", accent: "#6B7280", floor: "#0a0b0e" },
    workspace: { wall: "#151515", accent: "#D4AF37", floor: "#0a0a0a" },
  };
  const c = colors[room] || colors.living;
  const cx = w / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="wall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:${c.wall}"/>
      <stop offset="100%" style="stop-color:#0A0A0A"/>
    </linearGradient>
    <radialGradient id="roomGlow" cx="60%" cy="50%" r="40%">
      <stop offset="0%" style="stop-color:${c.accent};stop-opacity:0.08"/>
      <stop offset="100%" style="stop-color:transparent"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#wall)"/>
  <rect x="0" y="${h * 0.75}" width="${w}" height="${h * 0.25}" fill="${c.floor}"/>
  <rect width="${w}" height="${h * 0.75}" fill="url(#roomGlow)"/>
  ${room === "living" ? `<rect x="${w * 0.1}" y="${h * 0.35}" width="${w * 0.5}" height="${h * 0.08}" rx="4" fill="#222" opacity="0.5"/>` : ""}
  ${room === "bedroom" ? `<rect x="${w * 0.05}" y="${h * 0.5}" width="${w * 0.6}" height="${h * 0.2}" rx="8" fill="#1e2030" opacity="0.6"/>` : ""}
  ${room === "workspace" ? `<rect x="${w * 0.15}" y="${h * 0.45}" width="${w * 0.5}" height="${h * 0.06}" rx="2" fill="#222" opacity="0.5"/><rect x="${w * 0.2}" y="${h * 0.35}" width="${w * 0.4}" height="${h * 0.12}" rx="2" fill="#1a1a1a" opacity="0.4"/>` : ""}
  <rect x="${cx - w * 0.06}" y="${h * 0.52}" width="${w * 0.12}" height="${h * 0.18}" rx="20" fill="#1a1a1a"/>
  <rect x="${cx - w * 0.055}" y="${h * 0.52}" width="${w * 0.11}" height="${h * 0.02}" rx="4" fill="#888"/>
  <circle cx="${cx}" cy="${h * 0.67}" r="3" fill="#D4AF37" opacity="0.8"/>
  <text x="${w * 0.05}" y="${h * 0.95}" fill="#F5F5F5" opacity="0.3" font-family="system-ui" font-size="14">${room.charAt(0).toUpperCase() + room.slice(1)}</text>
</svg>`;
}

function scenarioSvg(w, h, theme) {
  const themes = {
    morning: { c1: "#78350f", c2: "#451a03", label: "Morning" },
    family: { c1: "#064e3b", c2: "#022c22", label: "Family" },
    movie: { c1: "#312e81", c2: "#1e1b4b", label: "Movie Night" },
    night: { c1: "#1e293b", c2: "#0f172a", label: "Night Mode" },
  };
  const t = themes[theme];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="uc" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${t.c1}"/>
      <stop offset="100%" style="stop-color:${t.c2}"/>
    </linearGradient>
    <radialGradient id="ucGlow" cx="70%" cy="60%" r="50%">
      <stop offset="0%" style="stop-color:#D4AF37;stop-opacity:0.15"/>
      <stop offset="100%" style="stop-color:transparent"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#uc)"/>
  <rect width="${w}" height="${h}" fill="url(#ucGlow)"/>
  <rect x="${w * 0.6}" y="${h * 0.4}" width="${w * 0.15}" height="${h * 0.35}" rx="25" fill="#1a1a1a" opacity="0.8"/>
  <rect x="${w * 0.605}" y="${h * 0.4}" width="${w * 0.14}" height="${h * 0.04}" rx="8" fill="#888" opacity="0.5"/>
  <circle cx="${w * 0.675}" cy="${h * 0.7}" r="4" fill="#D4AF37" opacity="0.7"/>
  <text x="${w * 0.08}" y="${h * 0.85}" fill="#F5F5F5" font-family="Georgia,serif" font-size="32" opacity="0.9">${t.label}</text>
</svg>`;
}

function designSvg(w, h, type) {
  const base = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="dg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#151515"/>
      <stop offset="100%" style="stop-color:#0A0A0A"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#dg)"/>`;

  const overlays = {
    fabric: `<pattern id="fabric" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#1a1a1a"/><line x1="0" y1="4" x2="8" y2="4" stroke="#222" stroke-width="0.5"/><line x1="4" y1="0" x2="4" y2="8" stroke="#222" stroke-width="0.5"/></pattern><rect x="50" y="50" width="${w - 100}" height="${h - 100}" rx="20" fill="url(#fabric)"/><text x="${w / 2}" y="${h - 30}" text-anchor="middle" fill="#D4AF37" opacity="0.5" font-size="12">Premium Fabric</text>`,
    aluminum: `<rect x="100" y="80" width="${w - 200}" height="40" rx="4" fill="url(#metal)" /><rect x="80" y="140" width="${w - 160}" height="60" rx="4" fill="#333"/><line x1="120" y1="160" x2="${w - 120}" y2="160" stroke="#D4AF37" stroke-width="0.5" opacity="0.5"/><text x="${w / 2}" y="${h - 30}" text-anchor="middle" fill="#D4AF37" opacity="0.5" font-size="12">Aluminum Frame</text>`,
    minimal: `<rect x="${w * 0.3}" y="${h * 0.2}" width="${w * 0.4}" height="${h * 0.6}" rx="30" fill="#1a1a1a" stroke="#333" stroke-width="1"/><text x="${w / 2}" y="${h - 30}" text-anchor="middle" fill="#D4AF37" opacity="0.5" font-size="12">Minimalist</text>`,
    home: `<rect x="60" y="${h * 0.3}" width="${w - 120}" height="${h * 0.4}" rx="8" fill="#1a1815" opacity="0.5"/><rect x="${w * 0.42}" y="${h * 0.45}" width="${w * 0.16}" height="${h * 0.2}" rx="15" fill="#222"/><text x="${w / 2}" y="${h - 30}" text-anchor="middle" fill="#D4AF37" opacity="0.5" font-size="12">Modern Home</text>`,
    hero: `<rect x="${w * 0.25}" y="${h * 0.1}" width="${w * 0.5}" height="${h * 0.8}" rx="40" fill="#1a1a1a"/><rect x="${w * 0.25}" y="${h * 0.1}" width="${w * 0.5}" height="${h * 0.08}" rx="40" fill="#888"/><circle cx="${w * 0.5}" cy="${h * 0.85}" r="5" fill="#D4AF37"/>`,
    detail1: `<rect x="0" y="0" width="${w}" height="${h}" fill="#111"/><pattern id="fab2" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#151515"/><circle cx="3" cy="3" r="0.5" fill="#222"/></pattern><rect x="40" y="40" width="${w - 80}" height="${h - 80}" fill="url(#fab2)"/>`,
    detail2: `<rect x="0" y="0" width="${w}" height="${h}" fill="#111"/><rect x="60" y="60" width="${w - 120}" height="30" rx="2" fill="linear-gradient(#aaa,#666)"/><rect x="60" y="100" width="${w - 120}" height="2" fill="#D4AF37" opacity="0.4"/>`,
  };

  return base + (overlays[type] || "") + "</svg>";
}

const files = {
  "product-front.svg": () => speakerSvg(800, 800, "front"),
  "gallery-front.svg": () => speakerSvg(600, 800, "front"),
  "gallery-side.svg": () => speakerSvg(600, 600, "side"),
  "gallery-top.svg": () => speakerSvg(600, 600, "top"),
  "gallery-living.svg": () => roomSvg(1200, 600, "living"),
  "gallery-bedroom.svg": () => roomSvg(600, 800, "bedroom"),
  "gallery-workspace.svg": () => roomSvg(1200, 600, "workspace"),
  "usecase-morning.svg": () => scenarioSvg(800, 600, "morning"),
  "usecase-family.svg": () => scenarioSvg(800, 600, "family"),
  "usecase-movie.svg": () => scenarioSvg(800, 600, "movie"),
  "usecase-night.svg": () => scenarioSvg(800, 600, "night"),
  "design-fabric.svg": () => designSvg(400, 400, "fabric"),
  "design-aluminum.svg": () => designSvg(400, 400, "aluminum"),
  "design-minimal.svg": () => designSvg(400, 400, "minimal"),
  "design-home.svg": () => designSvg(400, 400, "home"),
  "design-hero.svg": () => designSvg(800, 1000, "hero"),
  "design-detail-1.svg": () => designSvg(1200, 750, "detail1"),
  "design-detail-2.svg": () => designSvg(1200, 750, "detail2"),
  "og-image.svg": () => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#0A0A0A"/>
    <radialGradient id="og" cx="50%" cy="50%" r="50%"><stop offset="0%" style="stop-color:#D4AF37;stop-opacity:0.1"/><stop offset="100%" style="stop-color:transparent"/></radialGradient>
    <rect width="1200" height="630" fill="url(#og)"/>
    <text x="600" y="280" text-anchor="middle" fill="#F5F5F5" font-family="Georgia,serif" font-size="72">RoxLab Home</text>
    <text x="600" y="340" text-anchor="middle" fill="#F5F5F5" opacity="0.6" font-family="system-ui" font-size="24">The Smart Speaker That Sounds as Beautiful as It Looks</text>
    <rect x="520" y="380" width="160" height="200" rx="30" fill="#1a1a1a"/><rect x="520" y="380" width="160" height="24" rx="30" fill="#888"/><circle cx="600" cy="560" r="5" fill="#D4AF37"/>
  </svg>`,
};

for (const [name, gen] of Object.entries(files)) {
  fs.writeFileSync(path.join(dir, name), gen());
  console.log("Created:", name);
}

console.log("Done!");

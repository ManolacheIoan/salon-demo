// Generează public/og-{salon,barber}.jpg (1200×630) și app/apple-icon.png. Rulare: node scripts/og.mjs
import sharp from "sharp";

const teme = {
  salon: { img: "bucle", bg: "#fbf7f3", ink: "#2b211e", acc: "#8a5543", font: "Georgia, 'Times New Roman', serif", upper: false },
  barber: { img: "barber-interior", bg: "#121212", ink: "#f2efea", acc: "#d09e6a", font: "'Helvetica Neue', Arial, sans-serif", upper: true },
};

for (const [nume, t] of Object.entries(teme)) {
  const foto = await sharp(`public/images/${t.img}-1200.webp`).resize(520, 630, { fit: "cover", position: "attention" }).toBuffer();
  const titlu = t.upper ? "STUDIO LUMEN" : "Studio Lumen";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="${t.bg}"/>
    <text x="70" y="150" font-family="Helvetica, Arial" font-size="20" letter-spacing="6" fill="${t.acc}" font-weight="700">HAIR &amp; BEAUTY · GALAȚI</text>
    <text x="66" y="275" font-family="${t.font}" font-size="${t.upper ? 96 : 104}" fill="${t.ink}" font-weight="${t.upper ? 700 : 400}">${titlu}</text>
    <text x="70" y="345" font-family="${t.font}" font-size="38" font-style="${t.upper ? "normal" : "italic"}" fill="${t.acc}">locul unde arăți cel mai bine</text>
    <line x1="70" y1="420" x2="200" y2="420" stroke="${t.acc}" stroke-width="2"/>
    <text x="70" y="540" font-family="Helvetica, Arial" font-size="20" fill="${t.ink}" opacity=".7">Site demonstrativ realizat de Manotek — firmă fictivă</text>
  </svg>`;
  await sharp(Buffer.from(svg)).composite([{ input: foto, left: 680, top: 0 }]).jpeg({ quality: 82 }).toFile(`public/og-${nume}.jpg`);
}

const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" fill="#2b211e"/><g fill="none" stroke="#e0b8a4" stroke-width="5"><circle cx="90" cy="90" r="56"/><path d="M72 62v56h36" stroke-linecap="square"/><path d="M108 63a28 28 0 0 1 13 23" stroke-linecap="round" opacity=".75"/></g></svg>`;
await sharp(Buffer.from(icon)).png().toFile("app/apple-icon.png");
console.log("ok");

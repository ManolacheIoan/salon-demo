// Generează CREDITS.md din content/images.ts. Rulare: npm run credits
import fs from "node:fs";
import { stock } from "../content/images.ts";

const rows = Object.entries(stock).map(([k, s]) => `| \`${k}\` | ${s.alt} | [${s.autor}](${s.profil}) | [Unsplash](${s.sursa}) |`);
fs.writeFileSync(
  "CREDITS.md",
  `# Credite foto

Toate fotografiile sunt de pe [Unsplash](https://unsplash.com), sub [Unsplash License](https://unsplash.com/license): uz comercial permis, fără atribuire obligatorie (o oferim oricum). Nicio fotografie nu provine de la un salon real și nicio persoană din imagini nu e prezentată ca angajat.

Fișierele optimizate sunt în \`public/images/<cheie>-{480,800,1200,1600}.webp\`.

| Cheie | Ce arată | Autor | Sursă |
|---|---|---|---|
${rows.join("\n")}

Iconițe: [Lucide](https://lucide.dev) (ISC). Fonturi: Playfair Display, Oswald, Inter (SIL Open Font License), prin \`next/font\`.
`,
);
console.log(`CREDITS.md: ${rows.length} fotografii`);

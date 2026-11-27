/**
 * TOT conținutul site-ului e aici: firmă, temă, servicii, prețuri, echipă, pachete, galerie.
 * Firma e FICTIVĂ (site demonstrativ Manotek). Ce e marcat `exemplu` se afișează cu eticheta „[exemplu]”.
 *
 * SCHIMBAREA TEMEI: modifică `tema` mai jos („salon” sau „barber”).
 * La build se poate suprascrie din linia de comandă: `THEME=barber npm run build`.
 */
import type { ImgKey } from "./images";

/* ───────────────────────── TEMĂ ───────────────────────── */

export type NumeTema = "salon" | "barber";

/** Varianta activă. */
export const tema: NumeTema = "salon";

export type Tema = {
  eticheta: string;
  /** Font pentru titluri: „playfair” (serif elegant) sau „oswald” (condensat puternic). Textul e mereu Inter. */
  fontTitluri: "playfair" | "oswald";
  /** „split” = text + imagine în arcadă; „full” = imagine pe tot ecranul, cu text peste. */
  hero: { layout: "split" | "full"; imagine: ImgKey; imagine2?: ImgKey; supratitlu: string };
  despre: ImgKey;
  /** Categoria de servicii deschisă implicit în tab-uri. */
  categorieImplicita: CategorieId;
  instagram: ImgKey[];
  culori: {
    bg: string; // fundal pagină
    surface: string; // carduri, secțiuni alternative
    surface2: string; // accente de fundal
    line: string; // linii subțiri
    ink: string; // text principal
    muted: string; // text secundar (AA pe bg și surface)
    accent: string; // auriu-rose / bronz (decorativ: linii, iconițe)
    accentInk: string; // accent folosit ca TEXT (AA pe bg)
    btn: string; // buton principal
    btnInk: string;
    deep: string; // secțiuni contrastante
    deepInk: string;
    deepMuted: string;
    deepAccent: string;
  };
};

export const teme: Record<NumeTema, Tema> = {
  salon: {
    eticheta: "Salon",
    fontTitluri: "playfair",
    hero: { layout: "split", imagine: "bucle", imagine2: "produse-flori", supratitlu: "Hair & Beauty · Galați" },
    despre: "interior-salon",
    categorieImplicita: "par",
    instagram: ["produse-flori", "french", "perie-blond", "coafat", "manichiura-nude", "pensule"],
    culori: {
      bg: "#fbf7f3",
      surface: "#f4ebe4",
      surface2: "#ead7cf",
      line: "#e2cfc5",
      ink: "#2b211e",
      muted: "#6a5650",
      accent: "#c0907a",
      accentInk: "#8a5543",
      btn: "#2b211e",
      btnInk: "#fbf7f3",
      deep: "#2b211e",
      deepInk: "#f6ede7",
      deepMuted: "#cdbab1",
      deepAccent: "#e0b8a4",
    },
  },
  barber: {
    eticheta: "Barber",
    fontTitluri: "oswald",
    hero: { layout: "full", imagine: "barber-interior", supratitlu: "Barber & Hair · Galați" },
    despre: "barber-caramida",
    categorieImplicita: "barber",
    instagram: ["fade", "scaun-barber", "barba-foarfeca", "barber-lampi", "masina-tuns", "barbierit"],
    culori: {
      bg: "#121212",
      surface: "#1b1a19",
      surface2: "#262422",
      line: "#34312d",
      ink: "#f2efea",
      muted: "#b3aca3",
      accent: "#b07c48",
      accentInk: "#d09e6a",
      btn: "#c08a55",
      btnInk: "#121212",
      deep: "#ece7df",
      deepInk: "#161514",
      deepMuted: "#57514a",
      deepAccent: "#7a4f26",
    },
  },
};

/* ───────────────────────── FIRMĂ (fictivă) ───────────────────────── */

export const firma = {
  nume: "Studio Lumen",
  numeComplet: "Studio Lumen — Hair & Beauty",
  slogan: "locul unde arăți cel mai bine",
  oras: "Galați",
  adresa: "Str. Exemplu nr. 25, Galați",
  codPostal: "800000",
  telefonAfisat: "07XX XXX XXX",
  /** Număr placeholder, doar ca linkurile să funcționeze. Se înlocuiește cu numărul real. */
  telefon: "+40700000000",
  whatsapp: "40700000000",
  email: "contact@exemplu.ro",
  instagram: { handle: "@studiolumen", url: "https://www.instagram.com/" },
  facebook: { url: "https://www.facebook.com/" },
  /** Punct generic în centrul Galațiului (nu e o adresă reală). */
  harta: { lat: 45.4353, lng: 28.008 },
  program: [
    { zile: "Luni – Vineri", ore: "09:00 – 20:00" },
    { zile: "Sâmbătă", ore: "09:00 – 20:00" },
    { zile: "Duminică", ore: "Închis" },
  ],
  /** Zilele lucrătoare (0 = duminică) și intervalul de programări, pentru formular. */
  zileLucratoare: [1, 2, 3, 4, 5, 6],
  oraStart: "09:00",
  oraSfarsit: "19:30",
  /** Endpoint Formspree. Lasă „XXXX” până ai unul real: formularul intră în mod demo. */
  formspree: "https://formspree.io/f/XXXXXXXX",
  /** Link opțional către aplicația de programări deja folosită (Booksy, Fresha). Gol = butonul nu apare. */
  aplicatieProgramari: { eticheta: "Programează-te pe Booksy", url: "https://booksy.com/" },
  recenzii: { nota: "4,9", numar: "120", url: "https://www.google.com/maps/search/salon+Gala%C8%9Bi" },
  /** URL-ul site-ului (pentru SEO); suprascris la build de SITE_URL. */
  url: "https://manolacheioan.github.io/salon-demo",
};

/* ───────────────────────── SERVICII ȘI PREȚURI ───────────────────────── */

export type CategorieId = "par" | "barber" | "unghii" | "cosmetica";

export type Serviciu = {
  nume: string;
  /** Durata în minute. */
  durata: number;
  /** Preț orientativ în lei. `deLa: true` afișează „de la”. */
  pret: number;
  deLa?: boolean;
  descriere?: string;
};

export type Categorie = { id: CategorieId; nume: string; intro: string; imagine: ImgKey; servicii: Serviciu[] };

export const categorii: Categorie[] = [
  {
    id: "par",
    nume: "Păr",
    intro: "Tunsori gândite pentru felul în care îți cade părul. Culoare care arată bine și după a treia spălare.",
    imagine: "tuns-foarfeca",
    servicii: [
      { nume: "Tuns damă", durata: 60, pret: 120, descriere: "Consultație, spălat, tuns și uscat." },
      { nume: "Tuns bărbați", durata: 40, pret: 60 },
      { nume: "Vopsit rădăcină", durata: 90, pret: 190, descriere: "Include spălat și coafat." },
      { nume: "Vopsit integral", durata: 120, pret: 260, deLa: true },
      { nume: "Balayage", durata: 210, pret: 480, deLa: true, descriere: "Lumini pictate manual, cu tonifiere." },
      { nume: "Coafat / brushing", durata: 45, pret: 80 },
      { nume: "Coafură de eveniment", durata: 75, pret: 200 },
      { nume: "Tratament de hidratare", durata: 40, pret: 120 },
      { nume: "Tratament de reconstrucție", durata: 90, pret: 340, deLa: true },
    ],
  },
  {
    id: "barber",
    nume: "Barber",
    intro: "Linii curate, fade-uri precise și barba aranjată cum trebuie. Fără grabă.",
    imagine: "barba-foarfeca",
    servicii: [
      { nume: "Tuns clasic", durata: 40, pret: 60 },
      { nume: "Skin fade", durata: 50, pret: 75 },
      { nume: "Tuns + aranjat barbă", durata: 70, pret: 110 },
      { nume: "Aranjat barbă", durata: 30, pret: 50, descriere: "Contur, uleiuri și balsam." },
      { nume: "Bărbierit clasic", durata: 40, pret: 70, descriere: "Prosop cald, brici, loțiune după ras." },
      { nume: "Tuns copii (sub 12 ani)", durata: 30, pret: 45 },
    ],
  },
  {
    id: "unghii",
    nume: "Unghii",
    intro: "Manichiură curată, forme echilibrate și culori care rezistă. Instrumente sterilizate la fiecare client.",
    imagine: "manichiura-roz",
    servicii: [
      { nume: "Manichiură clasică", durata: 45, pret: 60 },
      { nume: "Manichiură semipermanentă", durata: 75, pret: 110 },
      { nume: "Construcție gel", durata: 120, pret: 180 },
      { nume: "Întreținere gel", durata: 100, pret: 150 },
      { nume: "Pedichiură clasică", durata: 60, pret: 110 },
      { nume: "Pedichiură semipermanentă", durata: 80, pret: 150 },
    ],
  },
  {
    id: "cosmetica",
    nume: "Cosmetică",
    intro: "Sprâncene, gene și tratamente faciale care se văd fără să se vadă. Natural, dar mai bine.",
    imagine: "facial-masaj",
    servicii: [
      { nume: "Pensat sprâncene", durata: 20, pret: 35 },
      { nume: "Laminare sprâncene", durata: 50, pret: 130 },
      { nume: "Lash lift", durata: 60, pret: 150 },
      { nume: "Extensii gene 1:1", durata: 120, pret: 250 },
      { nume: "Tratament facial de curățare", durata: 75, pret: 210 },
      { nume: "Tratament facial hidratant", durata: 60, pret: 230 },
    ],
  },
];

/* ───────────────────────── ECHIPA (placeholdere) ───────────────────────── */

export type Membru = { nume: string; rol: string; specializari: string; categorii: CategorieId[] };

export const echipa: Membru[] = [
  { nume: "Andreea", rol: "Hair stylist senior", specializari: "Balayage, culoare, tunsori damă", categorii: ["par"] },
  { nume: "Mihai", rol: "Barber", specializari: "Fade, tunsori clasice, bărbierit", categorii: ["barber", "par"] },
  { nume: "Ioana", rol: "Nail artist", specializari: "Gel, semipermanentă, pedichiură", categorii: ["unghii"] },
  { nume: "Elena", rol: "Cosmetician", specializari: "Sprâncene, gene, tratamente faciale", categorii: ["cosmetica"] },
];

/* ───────────────────────── PACHETE ───────────────────────── */

export const pachete = [
  {
    nume: "Mireasă",
    pret: 750,
    deLa: true,
    nota: "Pentru ziua cea mare",
    include: ["Probă coafură cu 2 săptămâni înainte", "Coafură în ziua nunții", "Manichiură semipermanentă", "Laminare sprâncene"],
  },
  {
    nume: "Tată și fiu",
    pret: 95,
    nota: "Sâmbăta, unul după altul",
    include: ["Tuns clasic pentru tată", "Tuns copii (sub 12 ani)", "Styling cu produs inclus"],
  },
  {
    nume: "Abonament lunar barber",
    pret: 190,
    nota: "Recomandat",
    recomandat: true,
    include: ["4 tunsori pe lună", "Aranjat barbă la fiecare vizită", "Programare cu prioritate"],
  },
];

/* ───────────────────────── GALERIE ───────────────────────── */

export const galerie: { img: ImgKey; cat: CategorieId; titlu: string }[] = [
  { img: "coafat", cat: "par", titlu: "Bucle moi" },
  { img: "fade", cat: "barber", titlu: "Fade" },
  { img: "manichiura-nude", cat: "unghii", titlu: "Manichiură nude" },
  { img: "perie-blond", cat: "par", titlu: "Brushing" },
  { img: "gene", cat: "cosmetica", titlu: "Extensii gene" },
  { img: "barba-foarfeca", cat: "barber", titlu: "Aranjat barbă" },
  { img: "french", cat: "unghii", titlu: "French fin" },
  { img: "extensii", cat: "par", titlu: "Coc lejer" },
  { img: "facial-pensula", cat: "cosmetica", titlu: "Mască facială" },
  { img: "masina-tuns", cat: "barber", titlu: "Contur" },
  { img: "bucle-2", cat: "par", titlu: "Bucle lucioase" },
  { img: "manichiura-alb", cat: "unghii", titlu: "Lăptos" },
  { img: "tuns-pieptene", cat: "barber", titlu: "Tuns la foarfecă" },
  { img: "facial-tratament", cat: "cosmetica", titlu: "Curățare" },
  { img: "par-uscat", cat: "par", titlu: "Volum" },
  { img: "unghii-salon", cat: "unghii", titlu: "În lucru" },
];

/* ───────────────────────── NAVIGAȚIE ───────────────────────── */

export const nav = [
  { label: "Servicii", href: "/#servicii" },
  { label: "Prețuri", href: "/preturi/" },
  { label: "Galerie", href: "/#galerie" },
  { label: "Echipa", href: "/#echipa" },
  { label: "Oferte", href: "/#oferte" },
  { label: "Contact", href: "/#contact" },
];

export const pasiProgramare = [
  { titlu: "Alegi serviciul", text: "Din listă sau direct cu noi la telefon. Durata și prețul le vezi dinainte." },
  { titlu: "Alegi ora", text: "Ne spui ce zi și ce oră ți se potrivesc. Confirmăm în aceeași zi." },
  { titlu: "Vii și te relaxezi", text: "O cafea, o consultație scurtă, apoi te lași pe mâna noastră." },
];

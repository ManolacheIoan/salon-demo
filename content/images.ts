/**
 * Fotografii stock cu licență liberă (Unsplash License: uz comercial permis, atribuirea nu e obligatorie).
 * Fișiere: public/images/<cheie>-{480,800,1200,1600}.webp (generate cu `npm run images -- <folder>`).
 * Autori și surse: CREDITS.md (generat cu `npm run credits`).
 * Toate sunt ilustrative: nicio persoană din poze nu e prezentată ca angajat al salonului.
 */
import meta from "./image-meta.json" with { type: "json" };

export type StockImage = { alt: string; autor: string; profil: string; sursa: string };

export const stock = {
  // Păr
  "bucle": { alt: "Păr lung șaten, coafat în bucle largi cu ondulatorul", autor: "Baylee Gramling", profil: "https://unsplash.com/@bayleejadegramling", sursa: "https://unsplash.com/photos/MMz03PyCOZg" },
  "bucle-2": { alt: "Bucle lucioase pe păr șaten, văzute din spate", autor: "Baylee Gramling", profil: "https://unsplash.com/@bayleejadegramling", sursa: "https://unsplash.com/photos/a3xr2mVjT5M" },
  "par-uscat": { alt: "Coafat cu peria rotundă și uscătorul, în lumină naturală", autor: "Adam Winger", profil: "https://unsplash.com/@awcreativeut", sursa: "https://unsplash.com/photos/FkAZqQJTbXM" },
  "perie-blond": { alt: "Perie rotundă care modelează o șuviță de păr blond", autor: "Jenna Oslin", profil: "https://unsplash.com/@jennaoslin", sursa: "https://unsplash.com/photos/MmDO1-ezCE4" },
  "extensii": { alt: "Coc lejer și șuvițe fine pregătite pentru coafură", autor: "Yovanka Loria Salon", profil: "https://unsplash.com/@yovankaloriasalon", sursa: "https://unsplash.com/photos/iBw_pFVbTXw" },
  "tuns-foarfeca": { alt: "Tuns cu foarfeca pe păr lung, drept și umed", autor: "Farhad Ibrahimzade", profil: "https://unsplash.com/@ferhadd", sursa: "https://unsplash.com/photos/V2HDOQTJh3o" },
  "coafat": { alt: "Coafat cu ondulatorul pe păr cu șuvițe caramel", autor: "Giorgio Trovato", profil: "https://unsplash.com/@giorgiotrovato", sursa: "https://unsplash.com/photos/wSpkThmoZQc" },
  "spalat": { alt: "Spălat și tratament la chiuveta de salon", autor: "Lindsay Cash", profil: "https://unsplash.com/@lindsayrc81", sursa: "https://unsplash.com/photos/Md_DhaFsnCQ" },
  "interior-salon": { alt: "Interior de salon cu oglinzi rotunde, scaune negre și perete de cărămidă albă", autor: "Benyamin Bohlouli", profil: "https://unsplash.com/@benyamin_bohlouli", sursa: "https://unsplash.com/photos/LGXN4OSQSa4" },
  // Barber
  "barber-interior": { alt: "Barbershop cu scaune clasice din piele, oglinzi și lămpi suspendate pe cărămidă", autor: "Nathon Oski", profil: "https://unsplash.com/@onatecan", sursa: "https://unsplash.com/photos/EW_rqoSdDes" },
  "barber-caramida": { alt: "Scaun de frizerie vintage lângă un perete de cărămidă", autor: "František Čaník", profil: "https://unsplash.com/@snipi", sursa: "https://unsplash.com/photos/k6RsU8om2UE" },
  "scaun-barber": { alt: "Scaun de frizerie din piele neagră și crom, în lumină caldă", autor: "Joshua Lawrence", profil: "https://unsplash.com/@orangetiephotography", sursa: "https://unsplash.com/photos/dU6eE_j2My8" },
  "barber-lampi": { alt: "Rând lung de scaune de frizerie sub lămpi industriale", autor: "Jason Leung", profil: "https://unsplash.com/@ninjason", sursa: "https://unsplash.com/photos/2seUdPQNy_I" },
  "barba-foarfeca": { alt: "Aranjat barbă cu foarfeca și pieptenele", autor: "Mr Shave", profil: "https://unsplash.com/@mrshave", sursa: "https://unsplash.com/photos/4k60yfGy7fU" },
  "tuns-pieptene": { alt: "Tuns cu foarfeca peste pieptene, la frizerie", autor: "Nate Johnston", profil: "https://unsplash.com/@natejohnston", sursa: "https://unsplash.com/photos/tgPrIYnW3g4" },
  "fade": { alt: "Fade proaspăt, finisat cu mașina de tuns", autor: "Mitchell Orr", profil: "https://unsplash.com/@mitchorr", sursa: "https://unsplash.com/photos/X03HwElKqfM" },
  "masina-tuns": { alt: "Contur la ceafă cu mașina de tuns", autor: "Tá Focando", profil: "https://unsplash.com/@tafocandofotoefilme", sursa: "https://unsplash.com/photos/YDOc9F6HUFA" },
  "barbierit": { alt: "Bărbierit clasic în scaunul de frizerie, în penumbră", autor: "Allef Vinicius", profil: "https://unsplash.com/@seteph", sursa: "https://unsplash.com/photos/IvQeAVeJULw" },
  "barba-bw": { alt: "Fotografie alb-negru: barba conturată cu foarfeca", autor: "Nathon Oski", profil: "https://unsplash.com/@onatecan", sursa: "https://unsplash.com/photos/fE42nRlBcG8" },
  // Unghii
  "manichiura-nude": { alt: "Manichiură nude, unghii scurte și ovale, pe fundal pufos", autor: "Chelson Tamares", profil: "https://unsplash.com/@jd_chon", sursa: "https://unsplash.com/photos/vtQHwU4F13s" },
  "manichiura-maini": { alt: "Mâini cu manichiură naturală, rozalie", autor: "Chelson Tamares", profil: "https://unsplash.com/@jd_chon", sursa: "https://unsplash.com/photos/SyCC0GQi5S4" },
  "french": { alt: "Manichiură french fină și o floare de mușețel", autor: "Anna Meshkov", profil: "https://unsplash.com/@anna_meshkov", sursa: "https://unsplash.com/photos/3AQ_VHXfjEg" },
  "manichiura-roz": { alt: "Manichiură semipermanentă roz pal", autor: "Jodene Isakowitz", profil: "https://unsplash.com/@jojobean24", sursa: "https://unsplash.com/photos/hvqHtZqNMeI" },
  "manichiura-alb": { alt: "Mână cu manichiură lăptoasă și un inel fin", autor: "Ellie Eshaghi", profil: "https://unsplash.com/@eliiesh", sursa: "https://unsplash.com/photos/DtoWpHt2_d8" },
  "unghii-salon": { alt: "Manichiură în lucru, cu pensula fină", autor: "Giorgio Trovato", profil: "https://unsplash.com/@giorgiotrovato", sursa: "https://unsplash.com/photos/gb6gtiTZKB8" },
  // Cosmetică
  "gene": { alt: "Aplicare extensii de gene, în detaliu", autor: "Hayley Kim Studios", profil: "https://unsplash.com/@hayleykimstudios", sursa: "https://unsplash.com/photos/sRSRuxkOuzI" },
  "facial-masaj": { alt: "Masaj facial relaxant, în lumină caldă", autor: "Dominique Rivas", profil: "https://unsplash.com/@dominiquerivu", sursa: "https://unsplash.com/photos/rWwuf8yKw4Y" },
  "facial-pensula": { alt: "Mască aplicată cu pensula în timpul unui tratament facial", autor: "kimia kazemi", profil: "https://unsplash.com/@kimick", sursa: "https://unsplash.com/photos/Xxs9WvkUPLo" },
  "facial-tratament": { alt: "Tratament facial de curățare, în cabinet", autor: "karelys Ruiz", profil: "https://unsplash.com/@karelysruiz", sursa: "https://unsplash.com/photos/PqyzuzFiQfY" },
  "pensule": { alt: "Pensule de machiaj și produse în nuanțe de roz și piersică", autor: "Shamblen Studios", profil: "https://unsplash.com/@shamblenstudios", sursa: "https://unsplash.com/photos/xwM61TPMlYk" },
  // Produse
  "produse-raft": { alt: "Sticle de șampon și balsam pe un raft din lemn, lângă o plantă", autor: "Ela De Pure", profil: "https://unsplash.com/@eladepure", sursa: "https://unsplash.com/photos/QRB6tNHG36U" },
  "produse-perete": { alt: "Două flacoane cu pompă pe o poliță, în lumină de după-amiază", autor: "Ela De Pure", profil: "https://unsplash.com/@eladepure", sursa: "https://unsplash.com/photos/Wlu-dcVLuOI" },
  "produse-flori": { alt: "Produse de îngrijire a părului, cu o crenguță înflorită", autor: "Ela De Pure", profil: "https://unsplash.com/@eladepure", sursa: "https://unsplash.com/photos/DsPj9_3u8vw" },
} satisfies Record<string, StockImage>;

export type ImgKey = keyof typeof stock;

export const imageMeta = meta as Record<ImgKey, { w: number; h: number }>;

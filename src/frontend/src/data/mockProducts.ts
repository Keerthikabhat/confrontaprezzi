import type { Product } from "../types";

export const mockProducts: Product[] = [
  // ── Running Shoes ──────────────────────────────────────────────
  {
    id: "rs-001",
    name: "Asics Gel-Nimbus 26",
    category: "running-shoes",
    brand: "Asics",
    description:
      "La scarpa da corsa premium di Asics, con ammortizzazione Gel di nuova generazione per lunghe distanze su ogni superficie.",
    images: [
      "https://picsum.photos/400/400?random=11",
      "https://picsum.photos/400/400?random=12",
    ],
    price: 149,
    specs: {
      Peso: "295g",
      Drop: "10mm",
      Intersuola: "FlyteFoam Blast+",
      Tomaia: "Engineered Mesh",
      Utilizzo: "Fondo stradale",
    },
    retailers: [
      { name: "Zalando", price: 149, url: "#", inStock: true },
      { name: "Running Expert", price: 159, url: "#", inStock: true },
      { name: "Decathlon", price: 165, url: "#", inStock: false },
    ],
    rating: 4.7,
    reviewCount: 312,
    tags: ["ammortizzazione", "distanza", "comfort"],
  },
  {
    id: "rs-002",
    name: "Nike Vaporfly 3",
    category: "running-shoes",
    brand: "Nike",
    description:
      "La scarpa da competizione di Nike con piastra in fibra di carbonio per massimizzare l'efficienza della falcata.",
    images: [
      "https://picsum.photos/400/400?random=13",
      "https://picsum.photos/400/400?random=14",
    ],
    price: 239,
    specs: {
      Peso: "194g",
      Drop: "8mm",
      Intersuola: "ZoomX Foam",
      Tomaia: "Vaporweave",
      Utilizzo: "Gara, velocità",
    },
    retailers: [
      { name: "Nike.com", price: 239, url: "#", inStock: true },
      { name: "Foot Locker", price: 249, url: "#", inStock: true },
      { name: "SportScheck", price: 255, url: "#", inStock: true },
    ],
    rating: 4.9,
    reviewCount: 541,
    tags: ["carbonio", "gara", "velocità"],
  },
  {
    id: "rs-003",
    name: "Brooks Ghost 16",
    category: "running-shoes",
    brand: "Brooks",
    description:
      "Comfort versatile per chi cerca una scarpa neutra affidabile per allenamenti quotidiani e mezze distanze.",
    images: [
      "https://picsum.photos/400/400?random=15",
      "https://picsum.photos/400/400?random=16",
    ],
    price: 129,
    specs: {
      Peso: "285g",
      Drop: "12mm",
      Intersuola: "DNA Loft v3",
      Tomaia: "3D Fit Print Mesh",
      Utilizzo: "Allenamento quotidiano",
    },
    retailers: [
      { name: "Zalando", price: 129, url: "#", inStock: true },
      { name: "Running Expert", price: 134, url: "#", inStock: true },
      { name: "Amazon", price: 139, url: "#", inStock: true },
    ],
    rating: 4.6,
    reviewCount: 228,
    tags: ["neutrale", "versatile", "quotidiano"],
  },
  {
    id: "rs-004",
    name: "Hoka Clifton 9",
    category: "running-shoes",
    brand: "Hoka",
    description:
      "Massima ammortizzazione in un design leggero: la Clifton 9 è la scelta ideale per maratoneti e ultra runner.",
    images: [
      "https://picsum.photos/400/400?random=17",
      "https://picsum.photos/400/400?random=18",
    ],
    price: 139,
    specs: {
      Peso: "252g",
      Drop: "5mm",
      Intersuola: "EVA full-length",
      Tomaia: "Engineered Jacquard",
      Utilizzo: "Maratona, ultra",
    },
    retailers: [
      { name: "Hoka.com", price: 139, url: "#", inStock: true },
      { name: "Decathlon", price: 145, url: "#", inStock: true },
      { name: "Amazon", price: 149, url: "#", inStock: true },
    ],
    rating: 4.8,
    reviewCount: 397,
    tags: ["maximal", "ammortizzazione", "ultra"],
  },

  // ── Clothing ───────────────────────────────────────────────────
  {
    id: "cl-001",
    name: "Patagonia Torrentshell 3L",
    category: "clothing",
    brand: "Patagonia",
    description:
      "Giacca impermeabile da trekking con membrana H2No a 3 strati, resistente agli agenti atmosferici.",
    images: [
      "https://picsum.photos/400/400?random=21",
      "https://picsum.photos/400/400?random=22",
    ],
    price: 189,
    specs: {
      Materiale: "Nylon riciclato al 100%",
      Impermeabilità: "H2No 3-layer",
      Peso: "365g",
      Chiusura: "YKK AquaGuard",
      Certificazione: "Fair Trade",
    },
    retailers: [
      { name: "Patagonia.com", price: 189, url: "#", inStock: true },
      { name: "Zalando", price: 199, url: "#", inStock: true },
      { name: "OutdoorSports", price: 205, url: "#", inStock: false },
    ],
    rating: 4.7,
    reviewCount: 184,
    tags: ["impermeabile", "outdoor", "sostenibile"],
  },
  {
    id: "cl-002",
    name: "Arc'teryx Atom LT Hoody",
    category: "clothing",
    brand: "Arc'teryx",
    description:
      "Il gilet/felpa ibrido per eccellenza: isolamento Coreloft Compact per le giornate fresche in montagna.",
    images: [
      "https://picsum.photos/400/400?random=23",
      "https://picsum.photos/400/400?random=24",
    ],
    price: 249,
    specs: {
      Isolamento: "Coreloft Compact 60g",
      Materiale: "Tyono 20 Nylon",
      Peso: "298g",
      Capucia: "Sì",
      Utilizzo: "Alpinismo, hiking",
    },
    retailers: [
      { name: "Arc'teryx.com", price: 249, url: "#", inStock: true },
      { name: "Bever", price: 265, url: "#", inStock: true },
      { name: "Trekkinn", price: 258, url: "#", inStock: true },
    ],
    rating: 4.9,
    reviewCount: 267,
    tags: ["isolamento", "alpinismo", "premium"],
  },
  {
    id: "cl-003",
    name: "Lululemon ABC Pant",
    category: "clothing",
    brand: "Lululemon",
    description:
      "Pantaloni versatili da uomo con tessuto Warpstreme anti-piega, perfetti per ufficio e sport leggero.",
    images: [
      "https://picsum.photos/400/400?random=25",
      "https://picsum.photos/400/400?random=26",
    ],
    price: 128,
    specs: {
      Materiale: "Warpstreme",
      Vestibilità: "Slim",
      "Tasche nascoste": "4",
      Elasticità: "4-way stretch",
      Utilizzo: "Smart casual, sport",
    },
    retailers: [
      { name: "Lululemon.com", price: 128, url: "#", inStock: true },
      { name: "Zalando", price: 135, url: "#", inStock: true },
      { name: "ASOS", price: 131, url: "#", inStock: true },
    ],
    rating: 4.5,
    reviewCount: 342,
    tags: ["versatile", "smart-casual", "stretch"],
  },
  {
    id: "cl-004",
    name: "Merino Wool Base Layer Icebreaker",
    category: "clothing",
    brand: "Icebreaker",
    description:
      "Maglieria base in lana Merino neozelandese: termoregolazione naturale, anti-odore e ultra-morbida sulla pelle.",
    images: [
      "https://picsum.photos/400/400?random=27",
      "https://picsum.photos/400/400?random=28",
    ],
    price: 85,
    specs: {
      Materiale: "Merino 200g/m²",
      Origine: "Nuova Zelanda",
      "Anti-odore": "Naturale",
      "Temperatura ideale": "-5°C a +10°C",
      Certificazione: "ZQ Merino",
    },
    retailers: [
      { name: "Icebreaker.com", price: 85, url: "#", inStock: true },
      { name: "Trekkinn", price: 89, url: "#", inStock: true },
      { name: "Amazon", price: 92, url: "#", inStock: true },
    ],
    rating: 4.8,
    reviewCount: 156,
    tags: ["merino", "base-layer", "naturale"],
  },

  // ── Tech ────────────────────────────────────────────────────────
  {
    id: "tc-001",
    name: "Garmin Forerunner 965",
    category: "tech",
    brand: "Garmin",
    description:
      "Orologio GPS premium per runner e triatleti con mappa topografica a colori e analisi avanzata delle performance.",
    images: [
      "https://picsum.photos/400/400?random=31",
      "https://picsum.photos/400/400?random=32",
    ],
    price: 599,
    specs: {
      Display: 'AMOLED 1.4"',
      "Durata batteria": "31 ore GPS",
      GPS: "Multi-band GNSS",
      Impermeabilità: "5ATM",
      Connettività: "Bluetooth, ANT+",
    },
    retailers: [
      { name: "Garmin.com", price: 599, url: "#", inStock: true },
      { name: "Amazon", price: 579, url: "#", inStock: true },
      { name: "MediaWorld", price: 619, url: "#", inStock: true },
    ],
    rating: 4.8,
    reviewCount: 489,
    tags: ["GPS", "triathlon", "premium"],
  },
  {
    id: "tc-002",
    name: "Apple Watch Ultra 2",
    category: "tech",
    brand: "Apple",
    description:
      "Lo smartwatch più robusto di Apple, progettato per avventure estreme con titanio aerospaziale e GPS dual-frequency.",
    images: [
      "https://picsum.photos/400/400?random=33",
      "https://picsum.photos/400/400?random=34",
    ],
    price: 799,
    specs: {
      Cassa: "Titanio da 49mm",
      Display: "Retina always-on",
      "Durata batteria": "60 ore risparmio",
      Impermeabilità: "100m",
      Chip: "S9 SiP",
    },
    retailers: [
      { name: "Apple.com", price: 799, url: "#", inStock: true },
      { name: "Amazon", price: 769, url: "#", inStock: true },
      { name: "Unieuro", price: 819, url: "#", inStock: true },
    ],
    rating: 4.7,
    reviewCount: 724,
    tags: ["smartwatch", "apple", "outdoor"],
  },
  {
    id: "tc-003",
    name: "Polar Vantage V3",
    category: "tech",
    brand: "Polar",
    description:
      "Multisport GPS con sensore ottico HR premium, ECG integrato e mappe offline per trail running e triathlon.",
    images: [
      "https://picsum.photos/400/400?random=35",
      "https://picsum.photos/400/400?random=36",
    ],
    price: 499,
    specs: {
      Display: 'AMOLED 1.39"',
      "Durata batteria": "140 ore risparmio",
      ECG: "Sì",
      GPS: "Dual-frequency",
      Peso: "51g",
    },
    retailers: [
      { name: "Polar.com", price: 499, url: "#", inStock: true },
      { name: "SportScheck", price: 519, url: "#", inStock: false },
      { name: "Amazon", price: 489, url: "#", inStock: true },
    ],
    rating: 4.6,
    reviewCount: 213,
    tags: ["GPS", "ECG", "multisport"],
  },
  {
    id: "tc-004",
    name: "Jabra Elite 8 Active",
    category: "tech",
    brand: "Jabra",
    description:
      "Auricolari wireless sportivi con cancellazione attiva del rumore e impermeabilità IP68 per ogni allenamento.",
    images: [
      "https://picsum.photos/400/400?random=37",
      "https://picsum.photos/400/400?random=38",
    ],
    price: 179,
    specs: {
      "Durata batteria": "8h (38h case)",
      Resistenza: "IP68",
      ANC: "MultiSensor Voice",
      Connettività: "Bluetooth 5.3",
      Driver: "6mm",
    },
    retailers: [
      { name: "Jabra.com", price: 179, url: "#", inStock: true },
      { name: "Amazon", price: 169, url: "#", inStock: true },
      { name: "MediaWorld", price: 189, url: "#", inStock: true },
    ],
    rating: 4.5,
    reviewCount: 318,
    tags: ["wireless", "sport", "ANC"],
  },
];

export const getProductById = (id: string) =>
  mockProducts.find((p) => p.id === id);

export const getProductsByCategory = (category: string) =>
  mockProducts.filter((p) => p.category === category);

export const searchProducts = (query: string) => {
  const q = query.toLowerCase();
  return mockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)),
  );
};

export const categories = [
  {
    slug: "running-shoes" as const,
    label: "Scarpe da Corsa",
    description: "Le migliori scarpe tecniche da running",
    image: "https://picsum.photos/600/400?random=51",
  },
  {
    slug: "clothing" as const,
    label: "Abbigliamento",
    description: "Abbigliamento tecnico e outdoor",
    image: "https://picsum.photos/600/400?random=52",
  },
  {
    slug: "tech" as const,
    label: "Tecnologia",
    description: "GPS, smartwatch e accessori hi-tech",
    image: "https://picsum.photos/600/400?random=53",
  },
];

export type Artwork = {
  id: number;
  title: string;
  artist: string;
  price: number;
  category: string;
  size: string;
  gradient: string;
  sold?: boolean;
};

export const artworks: Artwork[] = [
  {
    id: 1,
    title: "Crimson Tide",
    artist: "Elena Vasquez",
    price: 1200,
    category: "Abstract",
    size: "90 × 120 cm",
    gradient:
      "linear-gradient(135deg, #3d0014 0%, #8b1a2c 20%, #c0392b 45%, #e74c3c 60%, #f39c12 80%, #f1c40f 100%)",
  },
  {
    id: 2,
    title: "Ocean Depth",
    artist: "Marcus Webb",
    price: 2800,
    category: "Abstract",
    size: "60 × 80 cm",
    gradient:
      "linear-gradient(200deg, #0a1628 0%, #0d3349 25%, #1f618d 50%, #2980b9 70%, #7fb3d3 85%, #d6eaf8 100%)",
  },
  {
    id: 3,
    title: "Violet Dreams",
    artist: "Sophia Laine",
    price: 1800,
    category: "Abstract",
    size: "80 × 100 cm",
    gradient:
      "linear-gradient(45deg, #0a0520 0%, #2d1b69 25%, #5e2d96 50%, #9b59b6 70%, #d2b4de 92%, #f5eef8 100%)",
  },
  {
    id: 4,
    title: "Autumn Blaze",
    artist: "James Okafor",
    price: 3200,
    category: "Mixed Media",
    size: "100 × 130 cm",
    gradient:
      "linear-gradient(150deg, #1a0a00 0%, #5d2205 20%, #b85c00 45%, #d4841a 65%, #e8b44a 80%, #f9e4b7 100%)",
  },
  {
    id: 5,
    title: "Midnight Garden",
    artist: "Aria Chen",
    price: 950,
    category: "Landscape",
    size: "70 × 90 cm",
    gradient:
      "linear-gradient(170deg, #050f1c 0%, #0a2518 30%, #1a4a1a 55%, #2e7d32 70%, #66bb6a 88%, #a5d6a7 100%)",
  },
  {
    id: 6,
    title: "Tropical Storm",
    artist: "Elena Vasquez",
    price: 2100,
    category: "Abstract",
    size: "80 × 80 cm",
    gradient:
      "linear-gradient(120deg, #0a1628 0%, #0d4d4d 25%, #1abc9c 50%, #48c9b0 72%, #a9cce3 88%, #e8f8f5 100%)",
  },
  {
    id: 7,
    title: "Rose Window",
    artist: "Marcus Webb",
    price: 4500,
    category: "Portrait",
    size: "60 × 90 cm",
    gradient:
      "linear-gradient(180deg, #3d0010 0%, #8b0a30 22%, #c0392b 45%, #e74c7a 65%, #f1948a 82%, #fce4ec 100%)",
    sold: true,
  },
  {
    id: 8,
    title: "Ember",
    artist: "Sophia Laine",
    price: 1600,
    category: "Abstract",
    size: "90 × 90 cm",
    gradient:
      "linear-gradient(135deg, #0f0505 0%, #3d0f00 20%, #8b4513 42%, #cc5500 62%, #e8741a 78%, #f4c100 95%)",
  },
  {
    id: 9,
    title: "Storm at Sea",
    artist: "James Okafor",
    price: 2600,
    category: "Landscape",
    size: "120 × 80 cm",
    gradient:
      "linear-gradient(100deg, #0a0e1a 0%, #1a2a4a 30%, #2c3e50 55%, #4a6274 70%, #7f8c8d 86%, #bdc3c7 100%)",
  },
  {
    id: 10,
    title: "Marigold",
    artist: "Aria Chen",
    price: 1400,
    category: "Abstract",
    size: "60 × 60 cm",
    gradient:
      "linear-gradient(135deg, #1a0a00 0%, #7d3c04 20%, #d4981a 45%, #f39c12 65%, #f9ca24 82%, #fff3aa 100%)",
  },
  {
    id: 11,
    title: "Indigo Haze",
    artist: "Elena Vasquez",
    price: 3800,
    category: "Abstract",
    size: "100 × 120 cm",
    gradient:
      "linear-gradient(225deg, #020514 0%, #0a0a4a 25%, #1a237e 50%, #3949ab 70%, #7986cb 86%, #c5cae9 100%)",
  },
  {
    id: 12,
    title: "Sahara Dusk",
    artist: "Marcus Webb",
    price: 2200,
    category: "Landscape",
    size: "80 × 60 cm",
    gradient:
      "linear-gradient(160deg, #1a0f00 0%, #5c3317 25%, #c19a6b 50%, #e8c99a 72%, #f5deb3 86%, #fdf6e3 100%)",
  },
];

export const categories = [
  "All",
  "Abstract",
  "Portrait",
  "Landscape",
  "Mixed Media",
] as const;

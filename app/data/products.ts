// app/data/products.ts

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  image: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    image: "/products/wave-runner.jpg",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    image: "/products/pulse-buds.jpg",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "orbit-watch",
    name: "Orbit Watch",
    tagline: "A smartwatch that tracks every run and every night.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#ff8a6c",
    image: "/products/orbit-watch.jpg",
    description:
      "A slim fitness watch with GPS, heart-rate tracking, and a five-day battery.",
    specs: ["Built-in GPS", "Heart-rate sensor", "5-day battery", "5ATM water resistant"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy trail sneakers for rough ground.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#4ecb8d",
    image: "/products/trail-blazer.jpg",
    description:
      "A rugged trail shoe with deep lugs, a rock plate, and a water-resistant upper.",
    specs: ["Deep-lug outsole", "Rock plate", "Water-resistant upper", "340g per shoe"],
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    tagline: "Pocket-sized speaker with room-filling sound.",
    price: 69,
    category: "Audio",
    emoji: "🔊",
    accent: "#ffcc4d",
    image: "/products/echo-speaker.jpg",
    description:
      "A portable Bluetooth speaker with 360-degree sound and a 12-hour battery.",
    specs: ["360-degree sound", "12h battery", "IPX7 waterproof", "USB-C charging"],
  },
  {
    id: "spark-charger",
    name: "Spark Charger",
    tagline: "Fast charging in a pocket-sized brick.",
    price: 39,
    category: "Gadgets",
    emoji: "🔌",
    accent: "#ff6cb4",
    image: "/products/spark-charger.jpg",
    description:
      "A compact 65W GaN charger that powers a laptop, phone, and earbuds at once.",
    specs: ["65W output", "2 USB-C + 1 USB-A", "GaN technology", "Foldable plug"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
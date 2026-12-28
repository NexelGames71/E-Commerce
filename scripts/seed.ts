import { createProduct } from "@/lib/data";

const SEED_PRODUCTS = [
  {
    name: "Wireless Headphones",
    description: "Noise-cancelling over-ear headphones with 30-hour battery life.",
    price: 12999,
    image: "🎧",
    stock: 24,
  },
  {
    name: "Smart Watch",
    description: "Fitness tracker with heart rate monitoring and GPS.",
    price: 19999,
    image: "⌚",
    stock: 18,
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable waterproof speaker with rich bass and 12-hour playtime.",
    price: 5999,
    image: "🔊",
    stock: 32,
  },
  {
    name: "Mechanical Keyboard",
    description: "Tactile mechanical keyboard with RGB backlighting.",
    price: 8999,
    image: "⌨️",
    stock: 15,
  },
  {
    name: "Webcam",
    description: "1080p HD webcam with built-in microphone and privacy shutter.",
    price: 7499,
    image: "📷",
    stock: 20,
  },
  {
    name: "Laptop Stand",
    description: "Ergonomic aluminum laptop stand for better posture.",
    price: 3499,
    image: "💻",
    stock: 40,
  },
  {
    name: "Phone Case",
    description: "Slim protective case with precise cutouts and wireless charging support.",
    price: 2499,
    image: "📱",
    stock: 50,
  },
  {
    name: "USB-C Hub",
    description: "7-in-1 USB-C hub with HDMI, SD card, and USB 3.0 ports.",
    price: 4499,
    image: "🔌",
    stock: 28,
  },
];

async function main() {
  for (const product of SEED_PRODUCTS) {
    await createProduct(product);
    console.log(`Seeded: ${product.name}`);
  }
  console.log(`Done. Seeded ${SEED_PRODUCTS.length} products.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

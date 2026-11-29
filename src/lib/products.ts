import headphones from "@/assets/products/headphones.jpg";
import earbuds from "@/assets/products/earbuds.jpg";
import speaker from "@/assets/products/speaker.jpg";
import mug from "@/assets/products/mug.jpg";
import lamp from "@/assets/products/lamp.jpg";
import throwBlanket from "@/assets/products/throw.jpg";
import hoodie from "@/assets/products/hoodie.jpg";
import tee from "@/assets/products/tee.jpg";
import sneakers from "@/assets/products/sneakers.jpg";
import watch from "@/assets/products/watch.jpg";
import backpack from "@/assets/products/backpack.jpg";
import sunglasses from "@/assets/products/sunglasses.jpg";

export const CATEGORIES = ["Audio", "Home", "Apparel", "Accessories"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Product = {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
};

export const PRODUCTS: Product[] = [
  { id: "studio-headphones", name: "Studio Wireless Headphones", price: 189, category: "Audio", image: headphones, description: "Over-ear headphones with active noise cancelling, plush memory-foam cushions and 35 hours of battery life. Folds flat for travel." },
  { id: "pocket-earbuds", name: "Pocket Earbuds", price: 129, category: "Audio", image: earbuds, description: "True wireless earbuds with a compact charging case, clear calls and a secure, all-day fit." },
  { id: "trail-speaker", name: "Trail Bluetooth Speaker", price: 79, category: "Audio", image: speaker, description: "A splash-proof fabric speaker with rich sound, a carry loop and 12 hours of play time." },
  { id: "speckled-mug", name: "Speckled Ceramic Mug", price: 24, category: "Home", image: mug, description: "Hand-thrown stoneware mug in a speckled cream glaze. Holds 350 ml and is dishwasher safe." },
  { id: "brass-lamp", name: "Brass Table Lamp", price: 145, category: "Home", image: lamp, description: "Brushed brass base with a natural linen shade that casts a soft, warm glow." },
  { id: "knit-throw", name: "Chunky Knit Throw", price: 98, category: "Home", image: throwBlanket, description: "A heavy, hand-knit wool-blend throw in oatmeal. Generously sized for the sofa or bed." },
  { id: "everyday-hoodie", name: "Everyday Hoodie", price: 68, category: "Apparel", image: hoodie, description: "Heavyweight brushed cotton hoodie with a relaxed fit and a double-lined hood." },
  { id: "organic-tee", name: "Organic Cotton Tee", price: 32, category: "Apparel", image: tee, description: "A crisp crew-neck tee made from soft, breathable organic cotton." },
  { id: "court-sneakers", name: "Court Leather Sneakers", price: 120, category: "Apparel", image: sneakers, description: "Minimal low-top sneakers in full-grain leather with a cushioned, durable sole." },
  { id: "classic-watch", name: "Classic Leather Watch", price: 210, category: "Accessories", image: watch, description: "A clean 38 mm dial on a tan leather strap, with a stainless steel case and sapphire glass." },
  { id: "leather-backpack", name: "Leather Rucksack", price: 175, category: "Accessories", image: backpack, description: "Vegetable-tanned leather rucksack with brass buckles and a padded laptop sleeve." },
  { id: "tortoise-sunglasses", name: "Tortoise Sunglasses", price: 85, category: "Accessories", image: sunglasses, description: "Acetate frames in classic tortoiseshell with polarised green lenses." },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function filterProducts(list: Product[], q: string, category: string): Product[] {
  const term = q.trim().toLowerCase();
  return list.filter(
    (p) =>
      (!category || p.category === category) &&
      (!term || p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)),
  );
}

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

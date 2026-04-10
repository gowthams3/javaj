import maxvoltCan from "@/assets/maxvolt-can.png";
import maxvoltZero from "@/assets/maxvolt-zero.png";
import toopulpBottle from "@/assets/stupal-bottle.png";
import toopulpMango from "@/assets/stupal-mango.png";
import jsBottle from "@/assets/jc-bottle.png";
import jsSparkling from "@/assets/jc-sparkling.png";

export type Brand = "maxvolt" | "toopulp" | "js";

export interface Product {
  id: string;
  name: string;
  brand: Brand;
  flavor: string;
  description: string;
  image: string;
}

export const products: Product[] = [
  {
    id: "mv-1",
    name: "Maxvolt Original",
    brand: "maxvolt",
    flavor: "Classic Energy",
    description: "Unleash raw energy with our signature electrifying formula. Bold taste, maximum power.",
    image: maxvoltCan,
  },
  {
    id: "mv-2",
    name: "Maxvolt Zero",
    brand: "maxvolt",
    flavor: "Sugar-Free Energy",
    description: "All the voltage, zero sugar. Clean energy for unstoppable performance.",
    image: maxvoltZero,
  },
  {
    id: "mv-3",
    name: "Maxvolt Tropical",
    brand: "maxvolt",
    flavor: "Tropical Surge",
    description: "A tropical explosion of energy. Exotic fruits meet high-octane power.",
    image: maxvoltCan,
  },
  {
    id: "tp-1",
    name: "Too Pulp Mixed Fruit",
    brand: "toopulp",
    flavor: "Mixed Fruit Blend",
    description: "A vibrant medley of real fruits blended to perfection. Pure refreshment in every sip.",
    image: toopulpBottle,
  },
  {
    id: "tp-2",
    name: "Too Pulp Mango",
    brand: "toopulp",
    flavor: "Mango Paradise",
    description: "Sun-ripened mangoes captured in a bottle. Rich, tropical, irresistible.",
    image: toopulpMango,
  },
  {
    id: "tp-3",
    name: "Too Pulp Citrus",
    brand: "toopulp",
    flavor: "Citrus Burst",
    description: "Zesty citrus flavors that awaken your senses. Fresh and invigorating.",
    image: toopulpBottle,
  },
  {
    id: "js-1",
    name: "JS Pure",
    brand: "js",
    flavor: "Natural Spring Water",
    description: "Crystal-clear purity from pristine springs. Hydration at its finest.",
    image: jsBottle,
  },
  {
    id: "js-2",
    name: "JS Sparkling",
    brand: "js",
    flavor: "Sparkling Water",
    description: "Effervescent freshness with delicate bubbles. Elevate your hydration.",
    image: jsSparkling,
  },
  {
    id: "js-3",
    name: "JS Mineral",
    brand: "js",
    flavor: "Mineral Rich",
    description: "Enriched with essential minerals for optimal wellness. Nature's gift, bottled.",
    image: jsBottle,
  },
];

export const brandInfo = {
  maxvolt: {
    name: "Maxvolt",
    tagline: "Feel the Real Spark",
    description: "Maxvolt is the ultimate energy drink for those who refuse to slow down. With a powerful blend of natural caffeine, B-vitamins, and electrolytes, every can delivers explosive energy and razor-sharp focus.",
    colorClass: "maxvolt" as const,
  },
  toopulp: {
    name: "Too Pulp",
    tagline: "Taste the Freshness",
    description: "toopulp brings you the purest fruit flavors from around the world. Made with real fruit juice and no artificial preservatives, every bottle is a burst of natural goodness.",
    colorClass: "toopulp" as const,
  },
  js: {
    name: "JS",
    tagline: "Pure Hydration",
    description: "JS water is sourced from pristine natural springs and purified to the highest standards. Clean, crisp, and refreshing — the way water should be.",
    colorClass: "js" as const,
  },
};

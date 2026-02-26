export type Product = {
  slug: string;
  name: string;
  description: string;
  priceMYR: number;
  priceSGD: number;
  image: string;
};

export const products: Product[] = [
  {
    slug: "marine-collagen",
    name: "Marine Collagen+",
    description: "Pure hydrolysed marine collagen peptides for skin elasticity and hydration.",
    priceMYR: 198,
    priceSGD: 59,
    image: "/images/RITAVA_Ad_1.png"
  },
  {
    slug: "pomegranate-collagen",
    name: "Pomegranate Glow",
    description: "Antioxidant-rich pomegranate extract blended with premium collagen.",
    priceMYR: 208,
    priceSGD: 62,
    image: "/images/RITAVA_Ad_2.png"
  },
  {
    slug: "collagen-coffee",
    name: "Ritual Coffee",
    description: "Your daily caffeine boost infused with skin-loving collagen.",
    priceMYR: 188,
    priceSGD: 56,
    image: "/images/RITAVA_Ad_3.png"
  },
  {
    slug: "probiotics",
    name: "Daily Balance",
    description: "Essential probiotics to support gut health and inner clarity.",
    priceMYR: 178,
    priceSGD: 53,
    image: "/images/RITAVA_Ad_4.png"
  },
  {
    slug: "superfood-powder",
    name: "Superfood Greens",
    description: "A nutrient-dense blend of greens for energy and vitality.",
    priceMYR: 218,
    priceSGD: 65,
    image: "/images/RITAVA_Ad_5.png"
  },
  {
    slug: "tea-set",
    name: "Morning & Night Tea",
    description: "Awaken with Morning Tea and restore with Evening Tea.",
    priceMYR: 168,
    priceSGD: 49,
    image: "/images/RITAVA_Ad_6.png"
  }
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

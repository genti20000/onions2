export type Colour = "White" | "Black";
export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL";
export type PurchaseType = "single" | "core-two-pack";

export type Product = {
  id: string;
  slug: string;
  name: string;
  blank: string;
  price: number;
  fit: string;
  gsm: string;
  weight: string;
  feel: string;
  bestFor: string;
  structure: string;
  recommended: boolean;
  badge?: string;
  description: string;
  colours: Colour[];
  sizes: Size[];
  images: { src: string; alt: string }[];
};

const colours: Colour[] = ["White", "Black"];
const sizes: Size[] = ["XS", "S", "M", "L", "XL", "XXL"];
const sizesWithoutXs: Size[] = ["S", "M", "L", "XL", "XXL"];

export const products: Product[] = [
  {
    id: "creator-entry",
    slug: "entry-tee",
    name: "Entry Tee",
    blank: "Bella + Canvas 3001",
    price: 3900,
    fit: "Soft refined fit",
    gsm: "142 GSM",
    weight: "Lightweight",
    feel: "Soft combed cotton",
    bestFor: "Daily rotation",
    structure: "Clean and easy",
    recommended: false,
    description:
      "A clean everyday essential with a soft cotton hand feel and an easy refined silhouette. Light in weight, restrained in detail.",
    colours,
    sizes,
    images: [
      { src: "/images/hero-white-tee.jpg", alt: "Entry Tee in white in a softly lit studio" },
      { src: "/images/tees-detail.jpg", alt: "White and black cotton tee collar detail" },
      { src: "/images/fit-black-tee.jpg", alt: "Entry Tee shown in black" },
    ],
  },
  {
    id: "freestyler-core",
    slug: "core-tee",
    name: "Core Tee",
    blank: "Econscious EC1000",
    price: 4500,
    fit: "Organic refined fit",
    gsm: "186 GSM",
    weight: "Midweight",
    feel: "Organic cotton, balanced drape",
    bestFor: "Signature uniform",
    structure: "Balanced structure",
    recommended: true,
    badge: "Recommended",
    description:
      "A refined organic cotton T-shirt designed with proportion and restraint in mind. No visible logo. Just fabric, silhouette, and fit.",
    colours,
    sizes: sizesWithoutXs,
    images: [
      { src: "/images/hero-white-tee.jpg", alt: "Core Tee in white, worn in an editorial studio setting" },
      { src: "/images/tees-detail.jpg", alt: "Core Tee heavyweight cotton and collar construction" },
      { src: "/images/fit-black-tee.jpg", alt: "Core Tee structured silhouette in black" },
    ],
  },
  {
    id: "sparker-premium",
    slug: "premium-tee",
    name: "Premium Tee",
    blank: "Gildan 5000 Heavy Cotton",
    price: 5500,
    fit: "Classic heavyweight fit",
    gsm: "180 GSM",
    weight: "Heavyweight",
    feel: "Substantial cotton",
    bestFor: "Heavier everyday wear",
    structure: "Most substantial",
    recommended: false,
    description:
      "Our heavier tee. A substantial cotton silhouette for those who prefer more weight while keeping the same quiet design language.",
    colours,
    sizes: sizesWithoutXs,
    images: [
      { src: "/images/fit-black-tee.jpg", alt: "Premium Tee heavy silhouette in black" },
      { src: "/images/tees-detail.jpg", alt: "Premium Tee cotton and collar detail" },
      { src: "/images/hero-white-tee.jpg", alt: "Premium Tee in white" },
    ],
  },
];

export const featuredProduct = products.find((product) => product.recommended)!;
export const collectionProducts = [featuredProduct, ...products.filter((product) => !product.recommended)];
export const freeShippingThreshold = 9000;
export const coreBundlePrice = 8000;

export const productFeatures = [
  "Structured fit",
  "Premium cotton",
  "Balanced weight",
  "Hidden internal branding",
  "Thick neckline",
  "Made to last",
  "Refined silhouette",
  "No visible logos",
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getPurchaseUnitPrice(product: Product, purchaseType: PurchaseType) {
  return purchaseType === "core-two-pack" && product.id === featuredProduct.id
    ? coreBundlePrice
    : product.price;
}

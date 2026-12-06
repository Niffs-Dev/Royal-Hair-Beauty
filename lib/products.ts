export type ProductCategoryId =
  | "hairCareAccessories"
  | "hairAccessories"
  | "hairStylingTools"
  | "naturalHairProducts";

export type ProductCategory = {
  id: ProductCategoryId;
  // Used for the #anchor on the products page
  slug: string;
  name: string;
  description: string;
  comingSoon?: boolean;
};

export type Product = {
  id: string;
  name: string;
  category: ProductCategoryId;
  image: string;
  alt: string;
  // Price in naira. Leave out until it's confirmed; the page shows "Price coming soon".
  price?: number;
  // Link to the product's page on the online shop (aurjaai.shop) once it's live.
  shopUrl?: string;
};

export const productCategories: ProductCategory[] = [
  {
    id: "hairCareAccessories",
    slug: "hair-care-accessories",
    name: "Hair Care Accessories",
    description: "Essentials to support healthy hair care.",
  },
  {
    id: "hairAccessories",
    slug: "hair-accessories",
    name: "Hair Accessories",
    description: "Beautiful accessories for your hair.",
  },
  {
    id: "hairStylingTools",
    slug: "hair-styling-tools",
    name: "Hair Styling Tools",
    description: "Tools for effortless hair styling.",
  },
  {
    id: "naturalHairProducts",
    slug: "natural-hair-products",
    name: "Natural Hair Products",
    description: "Nourishing products for natural hair.",
    comingSoon: true,
  },
];

// Order within each category is also the order of the homepage carousels.
export const products: Product[] = [
  // Hair Care Accessories
  {
    id: "purple-hair-tools-set",
    name: "Purple Hair Tools Set",
    category: "hairCareAccessories",
    image: "/images/hair_tools_set.jpeg",
    alt: "Purple hair tools set with brushes, combs, clips and spray bottle",
  },
  {
    id: "hair-combs-set",
    name: "Hair Combs Set",
    category: "hairCareAccessories",
    image: "/images/hair_comb_set_new.jpeg",
    alt: "Set of ten black combs including tail, pick, wide-tooth and fine-tooth combs",
  },
  {
    id: "lilac-hair-tool-kit",
    name: "Lilac Hair Tool Kit",
    category: "hairCareAccessories",
    image: "/images/hair_tool_kit_purple.jpeg",
    alt: "Lilac hair tool kit with spray bottle, detangling brush and scalp massager",
  },
  {
    id: "hair-kits-set-clip-scrunchie",
    name: "Hair Kits Set with Clip & Scrunchie",
    category: "hairCareAccessories",
    image: "/images/hair_kits_set_new.jpeg",
    alt: "Black hair kit with brush, four combs, spray and applicator bottles, flower claw clip and satin scrunchie",
  },
  {
    id: "hair-kits-set",
    name: "Hair Kits Set",
    category: "hairCareAccessories",
    image: "/images/hair_kits_set_second_new.jpeg",
    alt: "Black hair kit with detangling brush, four combs, spray bottle and applicator bottle",
  },
  {
    id: "black-hair-tool-kit",
    name: "Black Hair Tool Kit",
    category: "hairCareAccessories",
    image: "/images/hair_tool_kit_black.jpeg",
    alt: "Black hair tool kit with spray bottle, brush, combs and scalp massager",
  },
  {
    id: "plastic-spray-bottle",
    name: "Plastic Spray Bottle",
    category: "hairCareAccessories",
    image: "/images/spray_bottles.jpeg",
    alt: "Three clear plastic spray bottles with black trigger nozzles",
  },

  // Hair Accessories
  {
    id: "satin-heart-hair-bows",
    name: "Satin Heart Hair Bows",
    category: "hairAccessories",
    image: "/images/hair_bows.jpeg",
    alt: "Satin hair bows with heart pattern",
  },
  {
    id: "jewelled-head-ties",
    name: "Jewelled Head Ties",
    category: "hairAccessories",
    image: "/images/head_ties.jpeg",
    alt: "Jewelled and pearl head tie bands",
  },
  {
    id: "mini-hair-clips",
    name: "Mini Hair Clips",
    category: "hairAccessories",
    image: "/images/hair_clips.jpeg",
    alt: "Assorted tiny hair clips",
  },
  {
    id: "hair-accessories-set",
    name: "Hair Accessories Set",
    category: "hairAccessories",
    image: "/images/hair_accessories_set.jpeg",
    alt: "Hair accessories set with hair ties, claw clips and knotted headbands",
  },
  {
    id: "ribbed-elastic-headbands",
    name: "Ribbed Elastic Headbands",
    category: "hairAccessories",
    image: "/images/head_bands.jpeg",
    alt: "Ribbed elastic head bands in assorted colours",
  },
  {
    id: "textured-hair-bows",
    name: "Textured Hair Bows",
    category: "hairAccessories",
    image: "/images/bows.jpeg",
    alt: "Textured hair bows in assorted colours",
  },
  {
    id: "beaded-head-ties",
    name: "Beaded Head Ties",
    category: "hairAccessories",
    image: "/images/head_ties_beaded.jpeg",
    alt: "Beaded sparkle head ties",
  },
  {
    id: "flower-claw-clips",
    name: "Flower Claw Clips",
    category: "hairAccessories",
    image: "/images/star_hairclips.jpeg",
    alt: "Flower-shaped claw hair clips",
  },
  {
    id: "hair-pins",
    name: "Hair Pins",
    category: "hairAccessories",
    image: "/images/hair_pins.jpeg",
    alt: "Black and gold hair pins set with jewelled, floral and heart designs",
  },

  // Hair Styling Tools
  {
    id: "cushion-and-mirror-brush",
    name: "Cushion Brush & Mirror Brush",
    category: "hairStylingTools",
    image: "/images/hair_brush.jpeg",
    alt: "Cushioned hair brush and mirror brush",
  },
  {
    id: "gold-brush-and-comb-set",
    name: "Gold Brush & Comb Gift Set",
    category: "hairStylingTools",
    image: "/images/tools_set.jpeg",
    alt: "Gold hair brush and comb gift set",
  },
];

export function getProductsByCategory(category: ProductCategoryId): Product[] {
  return products.filter((product) => product.category === category);
}

const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export function formatPrice(price: number): string {
  return nairaFormatter.format(price);
}

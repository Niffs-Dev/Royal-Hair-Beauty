export type ProductCategoryId =
  | "hairCareAccessories"
  | "hairAccessories"
  | "hairStylingTools"
  | "naturalHairProducts";

export type Product = {
  id: string;
  // Matches the product's title on the online store
  name: string;
  category: ProductCategoryId;
  image: string;
  alt: string;
  // More photos of the same product (e.g. other colours), shown after the main one.
  moreImages?: { image: string; alt: string }[];
};

// The homepage carousels show the products that are on the online store.
// Each kind of bonnet is in a different carousel, so no carousel shows them all.
// Prices, stock and descriptions live on the store only.
// Order within each category is also the order of the homepage carousels.
export const products: Product[] = [
  // Hair Care Accessories
  {
    id: "hair-combs-set",
    name: "Hair Combs Set (10 Pieces)",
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
    id: "royal-customised-bonnet",
    name: "Royal Customised Bonnet",
    category: "hairCareAccessories",
    image: "/images/reversible_hair_bonnet.jpeg",
    alt: "Black satin hair bonnet with ruffled edge, shown on two mannequins",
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
    name: "Satin Heart Hair Bow",
    category: "hairAccessories",
    image: "/images/hair_bows.jpeg",
    alt: "Satin hair bows with heart pattern",
  },
  {
    id: "jewelled-head-ties",
    name: "Jewelled Head Ties (Set of 4)",
    category: "hairAccessories",
    image: "/images/head_ties.jpeg",
    alt: "Jewelled and pearl head tie bands",
  },
  {
    id: "hair-clips-set-of-5",
    name: "Hair Clips (Set of 5)",
    category: "hairAccessories",
    image: "/images/hair_clips.jpeg",
    alt: "Assorted decorative hair clips",
  },
  {
    id: "ruffled-reversible-bonnet",
    name: "Ruffled Reversible Bonnet",
    category: "hairAccessories",
    image: "/images/reversible_hair_bonnet_brown.jpeg",
    alt: "Brown reversible satin hair bonnet with cream-trimmed ruffle, shown on two mannequins",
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
    name: "Elastic Head Band (Plain)",
    category: "hairAccessories",
    image: "/images/head_bands.jpeg",
    alt: "Ribbed elastic head bands in assorted colours",
    moreImages: [
      {
        image: "/images/head_bands_light.jpeg",
        alt: "Light elastic head bands in black, brown and beige",
      },
      {
        image: "/images/head_bands_customised.jpeg",
        alt: "Customised head bands printed I am Beautiful, I am Bold, I am Special and I am Secured",
      },
    ],
  },
  {
    id: "textured-hair-bows",
    name: "Organza Hair Bow",
    category: "hairAccessories",
    image: "/images/bows.jpeg",
    alt: "Textured hair bows in assorted colours",
  },
  {
    id: "stoned-head-tie",
    name: "Stoned Head Tie",
    category: "hairAccessories",
    image: "/images/head_ties_beaded.jpeg",
    alt: "Head ties covered in sparkling stones",
  },
  {
    id: "flower-claw-clips",
    name: "Flower Claw Clips (Set of 2)",
    category: "hairAccessories",
    image: "/images/star_hairclips.jpeg",
    alt: "Flower-shaped claw hair clips",
  },
  {
    id: "roses-hair-scrunchies",
    name: "Roses Hair Scrunchies (Set of 3)",
    category: "hairAccessories",
    image: "/images/roses_hair_scrunchies.jpeg",
    alt: "Satin scrunchies with rosebud ties in purple, peach, black, cream, brown and lilac",
    moreImages: [
      {
        image: "/images/roses_hair_scrunchies_2.jpeg",
        alt: "Row of satin rose scrunchies in black, purple, lilac, pink, brown and blush",
      },
    ],
  },
  {
    id: "satin-pearl-hair-bows",
    name: "Satin Pearl Hair Bows (Set of 2)",
    category: "hairAccessories",
    image: "/images/hair_bows_new.jpeg",
    alt: "Black and brown satin hair bows with pearl-studded tails",
  },
  {
    id: "medium-satin-scrunchies",
    name: "Medium Satin Scrunchies",
    category: "hairAccessories",
    image: "/images/satin_hair_scrunchies.jpeg",
    alt: "Satin scrunchies in cream, brown, purple, peach, lilac and black",
    moreImages: [
      {
        image: "/images/satin_hair_scrunchies_brown.jpeg",
        alt: "Two brown satin scrunchies",
      },
    ],
  },
  {
    id: "hair-clips-set-of-8",
    name: "Hair Clips (Set of 8)",
    category: "hairAccessories",
    image: "/images/hair_pins.jpeg",
    alt: "Black and gold hair clips with jewelled, floral and heart designs",
  },

  // Hair Styling Tools
  {
    id: "cushion-and-mirror-brush",
    name: "Fancy Hair Brush",
    category: "hairStylingTools",
    image: "/images/hair_brush.jpeg",
    alt: "Cushioned hair brush and mirror brush",
  },
  {
    id: "gold-brush-and-comb-set",
    name: "Gold Brush & Comb (Set of 5)",
    category: "hairStylingTools",
    image: "/images/tools_set.jpeg",
    alt: "Gold hair brush and comb gift set",
  },
  {
    id: "reversible-hair-bonnet",
    name: "Reversible Hair Bonnet",
    category: "hairStylingTools",
    image: "/images/reversible_hair_bonnets_purple.jpeg",
    alt: "Purple reversible satin hair bonnet, shown on two mannequins",
    moreImages: [
      {
        image: "/images/reversible_hair_bonnets_with_model.jpeg",
        alt: "Smiling woman wearing a purple reversible satin hair bonnet",
      },
    ],
  },
];

export function getProductsByCategory(category: ProductCategoryId): Product[] {
  return products.filter((product) => product.category === category);
}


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
  // More photos of the same product (e.g. other colours), shown after the main one.
  moreImages?: { image: string; alt: string }[];
  // Price in naira. Leave out until it's confirmed; the page shows "Price coming soon".
  price?: number;
  // The product's page on the online store (royalhairbeauty.aurjaai.shop/p/<product id>).
  shopUrl?: string;
};

const STORE_URL = "https://royalhairbeauty.aurjaai.shop/p/";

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
    name: "Hair Combs Set (10 Pieces)",
    category: "hairCareAccessories",
    image: "/images/hair_comb_set_new.jpeg",
    alt: "Set of ten black combs including tail, pick, wide-tooth and fine-tooth combs",
    shopUrl: `${STORE_URL}cmxmd79ed000108l8sjrhd91f`,
  },
  {
    id: "lilac-hair-tool-kit",
    name: "Lilac Hair Tool Kit",
    category: "hairCareAccessories",
    image: "/images/hair_tool_kit_purple.jpeg",
    alt: "Lilac hair tool kit with spray bottle, detangling brush and scalp massager",
    shopUrl: `${STORE_URL}cmxmd7cbz000308l8xphq24q9`,
  },
  {
    id: "hair-kits-set-clip-scrunchie",
    name: "Hair Kits Set with Clip & Scrunchie",
    category: "hairCareAccessories",
    image: "/images/hair_kits_set_new.jpeg",
    alt: "Black hair kit with brush, four combs, spray and applicator bottles, flower claw clip and satin scrunchie",
    shopUrl: `${STORE_URL}cmxmd7eo4000508l8pzehgdqx`,
  },
  {
    id: "hair-kits-set",
    name: "Hair Kits Set",
    category: "hairCareAccessories",
    image: "/images/hair_kits_set_second_new.jpeg",
    alt: "Black hair kit with detangling brush, four combs, spray bottle and applicator bottle",
    shopUrl: `${STORE_URL}cmxmd7h3j000708l8eg7bk8za`,
  },
  {
    id: "reversible-hair-bonnet",
    name: "Reversible Hair Bonnet",
    category: "hairCareAccessories",
    image: "/images/reversible_hair_bonnet.jpeg",
    alt: "Black reversible satin hair bonnet with ruffled edge, shown on two mannequins",
    shopUrl: `${STORE_URL}cmxmdzk5f000008jsy9eqjdfg`,
    moreImages: [
      {
        image: "/images/reversible_hair_bonnet_brown.jpeg",
        alt: "Brown reversible satin hair bonnet with cream-trimmed ruffle, shown on two mannequins",
      },
      {
        image: "/images/reversible_hair_bonnets_purple.jpeg",
        alt: "Purple reversible satin hair bonnet, shown on two mannequins",
      },
      {
        image: "/images/reversible_hair_bonnets_with_model.jpeg",
        alt: "Smiling woman wearing a purple reversible satin hair bonnet",
      },
    ],
  },
  {
    id: "black-hair-tool-kit",
    name: "Black Hair Tool Kit",
    category: "hairCareAccessories",
    image: "/images/hair_tool_kit_black.jpeg",
    alt: "Black hair tool kit with spray bottle, brush, combs and scalp massager",
    shopUrl: `${STORE_URL}cmxmd7jet000908l8x95au00o`,
  },
  {
    id: "plastic-spray-bottle",
    name: "Plastic Spray Bottle",
    category: "hairCareAccessories",
    image: "/images/spray_bottles.jpeg",
    alt: "Three clear plastic spray bottles with black trigger nozzles",
    shopUrl: `${STORE_URL}cmxmd7lwb000b08l8vhjtvn2i`,
  },

  // Hair Accessories
  {
    id: "satin-heart-hair-bows",
    name: "Satin Heart Hair Bow",
    category: "hairAccessories",
    image: "/images/hair_bows.jpeg",
    alt: "Satin hair bows with heart pattern",
    shopUrl: `${STORE_URL}cmxmd7oa8000e08l8vhb7rnlc`,
  },
  {
    id: "jewelled-head-ties",
    name: "Jewelled Head Ties (Set of 4)",
    category: "hairAccessories",
    image: "/images/head_ties.jpeg",
    alt: "Jewelled and pearl head tie bands",
    shopUrl: `${STORE_URL}cmxmd7qiu000g08l88ofy89ut`,
  },
  {
    id: "mini-hair-clips",
    name: "Tiny Hair Clips",
    category: "hairAccessories",
    image: "/images/hair_clips.jpeg",
    alt: "Assorted tiny hair clips",
    shopUrl: `${STORE_URL}cmxmd7szi000i08l88nf68j5y`,
  },
  {
    id: "hair-accessories-set",
    name: "Hair Accessories Set",
    category: "hairAccessories",
    image: "/images/hair_accessories_set.jpeg",
    alt: "Hair accessories set with hair ties, claw clips and knotted headbands",
    shopUrl: `${STORE_URL}cmxmd7xxp000m08l8vjq4jh6u`,
  },
  {
    id: "ribbed-elastic-headbands",
    name: "Elastic Head Band",
    category: "hairAccessories",
    image: "/images/head_bands.jpeg",
    alt: "Ribbed elastic head bands in assorted colours",
    shopUrl: `${STORE_URL}cmxmd81hx000o08l8w02r0bfr`,
  },
  {
    id: "textured-hair-bows",
    name: "Organza Hair Bow",
    category: "hairAccessories",
    image: "/images/bows.jpeg",
    alt: "Textured hair bows in assorted colours",
    shopUrl: `${STORE_URL}cmxmd84cw000u08l8is0uxt59`,
  },
  {
    id: "beaded-head-ties",
    name: "Beaded Head Tie",
    category: "hairAccessories",
    image: "/images/head_ties_beaded.jpeg",
    alt: "Beaded sparkle head ties",
    shopUrl: `${STORE_URL}cmxmd86s4000w08l8mrfcllhr`,
  },
  {
    id: "flower-claw-clips",
    name: "Flower Claw Clips (Set of 2)",
    category: "hairAccessories",
    image: "/images/star_hairclips.jpeg",
    alt: "Flower-shaped claw hair clips",
    shopUrl: `${STORE_URL}cmxmd8bk4001008l87gaypq3d`,
  },
  {
    id: "roses-hair-scrunchies",
    name: "Roses Hair Scrunchies (Set of 3)",
    category: "hairAccessories",
    image: "/images/roses_hair_scrunchies.jpeg",
    alt: "Satin scrunchies with rosebud ties in purple, peach, black, cream, brown and lilac",
    shopUrl: `${STORE_URL}cmxmdzmtj000208js276wnjsm`,
    moreImages: [
      {
        image: "/images/roses_hair_scrunchies_2.jpeg",
        alt: "Row of satin rose scrunchies in black, purple, lilac, pink, brown and blush",
      },
    ],
  },
  {
    id: "hair-adornment-set",
    name: "Hair Adornment Set",
    category: "hairAccessories",
    image: "/images/black_hair_adornment_set.jpeg",
    alt: "Black satin hair adornment set with scrunchies, pearl-trimmed bows and a rose hair tie",
    moreImages: [
      {
        image: "/images/orange_hair_adornment.jpeg",
        alt: "Orange satin hair adornment set with scrunchies, pearl-trimmed bows and a rose hair tie",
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
    id: "hair-pins",
    name: "Hair Pins (Set of 5)",
    category: "hairAccessories",
    image: "/images/hair_pins.jpeg",
    alt: "Black and gold hair pins set with jewelled, floral and heart designs",
    shopUrl: `${STORE_URL}cmxmd8dx1001208l86twmcsk8`,
  },

  // Hair Styling Tools
  {
    id: "cushion-and-mirror-brush",
    name: "Fancy Hair Brush",
    category: "hairStylingTools",
    image: "/images/hair_brush.jpeg",
    alt: "Cushioned hair brush and mirror brush",
    shopUrl: `${STORE_URL}cmxmd8gc3001508l8bphz6xgr`,
  },
  {
    id: "gold-brush-and-comb-set",
    name: "Gold Brush & Comb Set",
    category: "hairStylingTools",
    image: "/images/tools_set.jpeg",
    alt: "Gold hair brush and comb gift set",
    shopUrl: `${STORE_URL}cmxmd8ixt001708l8vbz5omq1`,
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

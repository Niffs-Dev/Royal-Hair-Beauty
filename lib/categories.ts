export type CategoryImage = {
  src: string;
  alt: string;
};

export const categoryImages: Record<
  | "hairCareAccessories"
  | "hairAccessories"
  | "hairStylingTools"
  | "naturalHairProducts",
  CategoryImage[]
> = {
  hairCareAccessories: [
    { src: "/images/hair_tools_set.jpeg", alt: "Purple hair tools set with brushes, combs, clips and spray bottle" },
    { src: "/images/comb_set.jpeg", alt: "Black comb set with wide-tooth, hook and parting combs" },
    { src: "/images/hair_tool_kit_purple.jpeg", alt: "Lilac hair tool kit with spray bottle, detangling brush and scalp massager" },
    { src: "/images/hair_tools_set_black.jpeg", alt: "Black hair tools set with combs, spray bottle, applicator bottle and scrunchie" },
    { src: "/images/hair_tool_kit_black.jpeg", alt: "Black hair tool kit with spray bottle, brush, combs and scalp massager" },
    { src: "/images/spray_bottles.jpeg", alt: "Three clear plastic spray bottles with black trigger nozzles" },
  ],
  hairAccessories: [
    { src: "/images/hair_bows.jpeg", alt: "Satin hair bows with heart pattern" },
    { src: "/images/head_ties.jpeg", alt: "Jewelled and pearl head tie bands" },
    { src: "/images/hair_clips.jpeg", alt: "Assorted tiny hair clips" },
    { src: "/images/hair_accessories_set.jpeg", alt: "Hair accessories set with hair ties, claw clips and knotted headbands" },
    { src: "/images/head_bands.jpeg", alt: "Ribbed elastic head bands in assorted colours" },
    { src: "/images/bows.jpeg", alt: "Textured hair bows in assorted colours" },
    { src: "/images/head_ties_beaded.jpeg", alt: "Beaded sparkle head ties" },
    { src: "/images/star_hairclips.jpeg", alt: "Flower-shaped claw hair clips" },
    { src: "/images/hair_pins.jpeg", alt: "Black and gold hair pins set with jewelled, floral and heart designs" },
  ],
  hairStylingTools: [
    { src: "/images/hair_brush.jpeg", alt: "Cushioned hair brush and mirror brush" },
    { src: "/images/tools_set.jpeg", alt: "Gold hair brush and comb gift set" },
  ],
  // Placeholder until natural hair product photos are ready
  naturalHairProducts: [
    { src: "/images/main.jpeg", alt: "Natural hair styled in a sculpted updo" },
  ],
};

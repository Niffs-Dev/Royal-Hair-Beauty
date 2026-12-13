import { getProductsByCategory, type ProductCategoryId } from "@/lib/products";

export type CategoryImage = {
  src: string;
  alt: string;
};

// Homepage carousel photos come from the product list in lib/products.ts.
function imagesFor(category: ProductCategoryId): CategoryImage[] {
  return getProductsByCategory(category).flatMap((product) =>
    [product, ...(product.moreImages ?? [])].map(({ image, alt }) => ({ src: image, alt }))
  );
}

export const categoryImages: Record<ProductCategoryId, CategoryImage[]> = {
  hairCareAccessories: imagesFor("hairCareAccessories"),
  hairAccessories: imagesFor("hairAccessories"),
  hairStylingTools: imagesFor("hairStylingTools"),
  // Placeholder until natural hair product photos are ready
  naturalHairProducts: [
    { src: "/images/main.jpeg", alt: "Natural hair styled in a sculpted updo" },
  ],
};

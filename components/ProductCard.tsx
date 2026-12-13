import Image from "next/image";
import CategoryCarousel from "@/components/CategoryCarousel";
import { formatPrice, type Product } from "@/lib/products";
import { promo } from "@/lib/promo";

export default function ProductCard({ product }: { product: Product }) {
  const enquiryUrl = `${promo.whatsappUrl}?text=${encodeURIComponent(
    `Hi Royal Hair Beauty, I'm interested in the ${product.name}.`
  )}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-brand-gold bg-white">
      {product.moreImages?.length ? (
        <CategoryCarousel
          images={[product, ...product.moreImages].map(({ image, alt }) => ({ src: image, alt }))}
        />
      ) : (
        <div className="relative aspect-square bg-brand-ivory">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-semibold text-brand-purple">{product.name}</h3>
        <p
          className={
            product.price === undefined
              ? "text-sm italic text-gray-500"
              : "font-display text-lg font-bold text-brand-purple"
          }
        >
          {product.price === undefined ? "Price coming soon" : formatPrice(product.price)}
        </p>

        <a
          href={product.shopUrl ?? enquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-block rounded-md border border-brand-purple px-4 py-2 text-center text-sm font-semibold text-brand-purple transition hover:bg-brand-purple hover:text-brand-ivory"
        >
          {product.shopUrl ? "View in shop" : "Enquire on WhatsApp"}
        </a>
      </div>
    </article>
  );
}

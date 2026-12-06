import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Countdown from "@/components/Countdown";
import ProductCard from "@/components/ProductCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getProductsByCategory, productCategories } from "@/lib/products";
import { promo } from "@/lib/promo";

export const metadata: Metadata = {
  title: "Our Products | Royal Hair Beauty",
  description:
    "Browse Royal Hair Beauty's hair-care accessories, hair accessories and styling tools.",
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />

      {/* INTRO */}
      <section className="bg-brand-purple px-6 py-16 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
          Explore Our Collection
        </p>
        <h1 className="mb-5 font-display text-4xl font-bold text-brand-ivory md:text-5xl">
          Our Products
        </h1>
        <p className="mx-auto max-w-xl leading-7 text-brand-ivory/90">
          Online ordering is coming soon. In the meantime, tap any product to
          ask us about it on WhatsApp.
        </p>
        {promo.enabled && (
          <div className="mt-8">
            <Countdown />
          </div>
        )}
      </section>

      {/* CATEGORY LINKS */}
      <nav
        aria-label="Product categories"
        className="flex flex-wrap justify-center gap-3 border-b-2 border-brand-gold bg-brand-ivory px-6 py-6"
      >
        {productCategories.map((category) => (
          <a
            key={category.id}
            href={`#${category.slug}`}
            className="rounded-full border border-brand-purple px-4 py-2 text-sm font-medium text-brand-purple transition hover:bg-brand-purple hover:text-brand-ivory"
          >
            {category.name}
          </a>
        ))}
      </nav>

      {/* PRODUCTS BY CATEGORY */}
      <div className="bg-brand-ivory px-6 py-12 md:px-16">
        <div className="mx-auto max-w-7xl space-y-16">
          {productCategories.map((category) => {
            const items = getProductsByCategory(category.id);

            return (
              <section
                key={category.id}
                id={category.slug}
                aria-labelledby={`${category.slug}-title`}
                className="scroll-mt-6"
              >
                <div className="mb-6">
                  <h2
                    id={`${category.slug}-title`}
                    className="text-2xl font-bold text-brand-purple md:text-3xl"
                  >
                    {category.name}
                  </h2>
                  <p className="mt-1 text-gray-600">{category.description}</p>
                </div>

                {items.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
                    {items.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-brand-gold bg-white px-6 py-12 text-center">
                    <Image
                      src="/images/logo-mark.png"
                      alt=""
                      width={56}
                      height={56}
                      className="opacity-70"
                    />
                    <p className="font-display text-lg italic text-brand-purple">
                      {category.comingSoon ? "Coming soon" : "Photos coming soon"}
                    </p>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>

      {/* WAITLIST PROMPT */}
      {promo.enabled && (
        <section className="border-t-2 border-brand-gold bg-brand-ivory px-6 py-16 text-center">
          <h2 className="mb-4 text-2xl font-bold text-brand-purple md:text-3xl">
            Be the first to know about new arrivals
          </h2>
          <Link
            href="/#waitlist"
            className="inline-block rounded-md bg-brand-purple px-8 py-4 font-semibold text-brand-ivory transition hover:opacity-90"
          >
            Join the Waitlist
          </Link>
        </section>
      )}

      <SiteFooter />
    </main>
  );
}

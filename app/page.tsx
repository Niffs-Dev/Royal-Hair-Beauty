import Image from "next/image";
import CategoryCarousel from "@/components/CategoryCarousel";
import Countdown from "@/components/Countdown";
import PromoModal from "@/components/PromoModal";
import SocialLinks from "@/components/SocialLinks";
import { categoryImages } from "@/lib/categories";

export default function Home() {
  return (
    <main className="min-h-screen">
      <PromoModal />

      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 shadow-sm md:px-12">
        <div className="flex items-center gap-2">
          <Image
            src="/images/logo-mark.png"
            alt="Royal Hair Beauty logo"
            width={36}
            height={36}
          />
          <p className="font-display text-xl font-semibold text-brand-purple">
            Royal Hair Beauty
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-sm font-medium text-brand-purple">
          <a href="#home" className="transition hover:text-brand-purple/60">Home</a>
          <a href="#promotions" className="transition hover:text-brand-purple/60">Shop</a>
          <a href="#about" className="transition hover:text-brand-purple/60">About Us</a>
        </nav>
      </header>


      {/* HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-[550px] items-center justify-center overflow-hidden"
      >
        <Image
          src="/images/homepage.jpeg"
          alt="Woman with healthy natural hair"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-2xl px-6 text-center text-brand-ivory">
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-brand-gold md:text-xs">
            Welcome to Royal Hair Beauty
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold text-brand-gold md:text-7xl">
            Healthy hair<br />
            for a regal you
          </h1>
          <p className="mt-4 text-sm text-brand-ivory/90 md:text-base">
            Discover quality hair-care essentials and accessories designed to keep
            your hair healthy, beautiful and well cared for.
          </p>
          <a
            href="#promotions"
            className="mt-6 inline-block rounded-md bg-brand-gold px-8 py-4 font-semibold text-brand-purple transition hover:opacity-90"
          >
            Shop Now
          </a>
        </div>
      </section>


      {/* PROMOTIONAL SECTION */}
      <section
        id="promotions"
        className="bg-brand-purple px-6 py-20 text-center"
      >
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
          Something Special Is Coming
        </p>

        <h2 className="mb-5 text-3xl font-bold text-brand-ivory md:text-5xl">
          Exclusive Royal Hair Beauty Offers
        </h2>

        <p className="mx-auto mb-8 max-w-xl leading-7 text-brand-ivory">
          Get ready for exciting offers that will be of great benefit to your hair.
        </p>

        <div className="mb-8">
          <Countdown />
        </div>

        <a
          href="#waitlist"
          className="inline-block rounded-md bg-brand-gold px-8 py-4 font-semibold text-brand-purple hover:opacity-90"
        >
          Explore Offers
        </a>
      </section>


      {/* ABOUT SECTION */}
      <section
        id="about"
        className="bg-brand-ivory border-t border-brand-purple px-6 pt-16 md:px-16"
      >
        <div className="mx-auto max-w-5xl">

          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-brand-purple/70">
              Get to Know Us
            </p>

            <h2 className="text-3xl font-bold text-brand-purple md:text-5xl">
              About Royal Hair Beauty
            </h2>
          </div>

          <div className="mx-auto max-w-3xl space-y-5 text-center text-base leading-7 text-gray-700 md:text-lg md:leading-8">
            <p className="font-display text-xl italic text-brand-purple md:text-2xl">
              What you sow with intentional care, you reap in regal beauty!
            </p>
            <p>
              You know every seed has the potential to become a beautiful tree, but its beauty is only realised when it is properly nurtured. Without the right nourishment, even the greatest potential may struggle to flourish.
              At Royal Hair Beauty, we see hair the same way.
            </p>
            <p>
              Beyond its appearance, hair is an expression of identity, confidence, and security. This inspires our commitment to creating quality hair-care products, accessories, and extensions that promote healthy hair, celebrate beauty, and make proper hair care accessible.
            </p>
            <p>
              Beyond products, we are passionate about empowering people through useful information and training while embracing innovation, sustainability, and responsibility. Ultimately, our purpose is to nurture more than hair; it is to build confidence, celebrate uniqueness in individuality, and make a positive difference in our community.
            </p>
            <p>
              Healthy hair care for a regal you is very much possible with Royal Hair Beauty.
            </p>
          </div>

          <div className="mt-12 mb-12 text-center">
            <a
              href="#promotions"
              className="inline-block rounded-md bg-brand-purple px-8 py-4 font-semibold text-brand-ivory transition hover:opacity-90"
            >
              Explore Our Collection
            </a>
          </div>

        </div>
      </section>


    {/*CATEGORIES SECTION */}
<section
  id="categories"
  className="bg-brand-ivory border-t-2 border-brand-purple px-6 py-20 md:px-16"
>
  <div className="mx-auto max-w-7xl">
    <div className="mb-10 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-purple">
        Explore Our Collections
      </p>

      <h2 className="text-3xl font-bold text-brand-purple md:text-4xl">
        Find What Your Hair Needs
      </h2>
    </div>

<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

  {/* Category 1 */}
  <div className="overflow-hidden rounded-xl border border-brand-gold">
    <CategoryCarousel images={categoryImages.hairCareAccessories} />
    <div className="p-5">
      <h3 className="text-lg font-bold text-brand-purple">
        Hair Care Accessories
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        Essentials to support healthy hair care.
      </p>
    </div>
  </div>

  {/* Category 2 */}
  <div className="overflow-hidden rounded-xl border border-brand-gold">
    <CategoryCarousel images={categoryImages.hairAccessories} startDelay={2000} />
    <div className="p-5">
      <h3 className="text-lg font-bold text-brand-purple">
        Hair Accessories
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        Beautiful accessories for your hair.
      </p>
    </div>
  </div>

  {/* Category 3 */}
  <div className="overflow-hidden rounded-xl border border-brand-gold">
    <CategoryCarousel images={categoryImages.hairStylingTools} startDelay={1000} />
    <div className="p-5">
      <h3 className="text-lg font-bold text-brand-purple">
        Hair Styling Tools
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        Tools for effortless hair styling.
      </p>
    </div>
  </div>

  {/* Category 4 */}
  <div className="overflow-hidden rounded-xl border border-brand-gold">
    <CategoryCarousel images={categoryImages.naturalHairProducts} />
    <div className="p-5">
      <h3 className="text-lg font-bold text-brand-purple">
        Natural Hair Products
      </h3>
      <span className="mt-3 inline-block text-xs font-semibold uppercase tracking-wider text-brand-purple">
        Coming soon
      </span>
    </div>
  </div>

</div>

    <div className="mt-12 text-center">
  <a
    href="#promotions"
    className="inline-block rounded-md border border-brand-gold bg-brand-purple px-10 py-4 font-semibold text-brand-gold transition hover:bg-brand-gold hover:text-brand-purple"
  >
    Explore Now
  </a>
</div>
  </div>
</section>


      {/* WAITLIST SECTION */}
      <section id="waitlist"
      className="bg-brand-ivory border-t-2 border-brand-gold px-6 py-20 text-center md:px-16">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-brand-purple/70">
          Stay Connected
        </p>

        <h2 className="mb-5 text-3xl font-bold text-brand-purple md:text-5xl">
          Join the Royal Hair Beauty Family
        </h2>

        <p className="mx-auto mb-8 max-w-xl leading-7 text-gray-600">
          Be the first to know about new arrivals, exclusive
          offers and everything happening at Royal Hair Beauty.
        </p>

        <form className="mx-auto flex max-w-xl flex-col items-center gap-4">
          <input
            type="email"
            placeholder="Enter your email address"
            required
            className="min-w-0 flex-1 rounded-md border border-brand-purple/30 bg-white px-5 py-4 text-gray-800 outline-none focus:ring-2 focus:ring-brand-purple/40"
          />

          <button
            type="submit"
            className="w-full sm:w-auto rounded-md bg-brand-purple px-8 py-4 font-semibold text-brand-ivory transition hover:bg-brand-gold hover:text-brand-purple">
            Join Waitlist
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-500">
          Your Hair journey deserves something special.
        </p>
      </section>


      {/* FOOTER */}
      <footer className="bg-brand-purple px-6 py-14 text-brand-ivory md:px-12">

        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">

          <div>
            <h2 className="mb-4 text-2xl font-bold text-brand-gold">
              Royal Hair Beauty
            </h2>

            <p className="max-w-sm text-sm leading-7 text-brand-ivory/80">
              Discover beauty essentials designed to make
              your hair care journey special.
            </p>

            <div className="mt-6">
              <SocialLinks />
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-brand-gold">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-brand-ivory/80">
              <li><a href="#home">Home</a></li>
              <li><a href="#waitlist">Shop</a></li>
              <li><a href="#about">About Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-brand-gold">
              Customer Care
            </h3>

            <ul className="space-y-3 text-sm text-brand-ivory/80">
            <li>
  <a
    href="https://wa.me/2349030535439"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-brand-gold transition"
  >
    Contact Us
  </a>
</li>
              <li>Delivery Information</li>
              <li>Terms and Conditions</li>
            </ul>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-6xl border-t border-brand-ivory/20 pt-6 text-center">
          <p className="text-sm text-brand-ivory/70">
            © 2026 Royal Hair Beauty. All rights reserved.
          </p>
        </div>

      </footer>

    </main>
  );
}

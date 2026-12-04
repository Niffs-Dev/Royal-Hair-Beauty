import Image from "next/image";
import CategoryCarousel from "@/components/CategoryCarousel";
import Countdown from "@/components/Countdown";
import PromoModal from "@/components/PromoModal";
import { categoryImages } from "@/lib/categories";

export default function Home() {
  return (
    <main className="min-h-screen">
      <PromoModal />

      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 shadow-sm md:px-12">
        <h1 className="text-2xl font-bold text-brand-purple">
          Royal Hair Beauty
        </h1>

        <nav className="flex flex-wrap items-center gap-6 text-sm font-medium text-brand-purple">
          <a href="#home" className="transition hover:text-brand-purple/60">Home</a>
          <a href="#promotions" className="transition hover:text-brand-purple/60">Shop</a>
          <a href="#about" className="transition hover:text-brand-purple/60">About Us</a>
        </nav>
      </header>


      {/* HERO SECTION */}
      <section
        id="home"
        className="grid items-center gap-12 bg-brand-ivory px-6 py-10 md:py-14 md:grid-cols-2 md:px-16"
      >
        <div>
          <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-brand-purple">
            WELCOME TO ROYAL HAIR BEAUTY
          </p>

          <h2 className="mb-6 text-4xl font-bold leading-tight text-brand-purple md:text-6xl">
           Healthy hair<br></br>
           for a regal you.
          </h2>

          <p className="mb-8 max-w-lg font-semibold leading-8 text-brand-purple md:text-xl">
          Discover quality hair-care essentials and accessories designed to keep your hair healthy,
          beautiful and well cared for.
          </p>

          <a
            href="#promotions"
            className="inline-block rounded-md bg-brand-purple px-8 py-4 font-semibold text-brand-ivory transition hover:opacity-90"
          >
            Shop Now
          </a>
        </div>

        <div className="relative h-[400px] w-full max-w-md mx-auto md:h-[450px]">
  <Image
    src="/images/main.jpeg"
    alt="Royal Hair Beauty promotional flyer"
    fill
    sizes="(min-width: 768px) 28rem, 100vw"
    className="object-contain
    brightness-90"
    priority
  />
</div>
      </section>
    {/*CATEGORIES SECTION */}
<section
  id="categories"
  className="bg-brand-ivory border-t-2 border-brand-gold px-6 py-20 md:px-16"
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
    <CategoryCarousel images={categoryImages.hairStylingProducts} />
    <div className="p-5">
      <h3 className="text-lg font-bold text-brand-purple">
        Hair Styling Products
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        Products for effortless hair styling.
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


      {/* WAITLIST SECTION */}
      <section id="waitlist"
      className="bg-brand-ivory px-6 py-20 text-center">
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

          <div className="mb-12 text-center">
            <h3 className="mb-4 text-2xl font-semibold text-brand-purple">
              Our Story
            </h3>

            <p className="mx-auto max-w-3xl text-base md:text-lg lg:text-xl leading-7 md:leading-8 text-gray-700">
              At Royal Hair Beauty, we bring beauty and hair care together through quality products and professional hairstyling services. From caring for your hair to creating beautiful styles, we make every experience feel special and regal.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">

            <div className="rounded-2xl border border-brand-gold bg-white/80 p-8">
              <h3 className="mb-4 text-2xl font-semibold text-brand-purple">
                Our Vision
              </h3>

              <p className="leading-8 text-gray-700">
                To provide hair care products that positively impact human health, elevate consumers&apos; looks, influence the identity of users, and advance sustainability in the community.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-gold bg-white/80 p-8">
              <h3 className="mb-4 text-2xl font-semibold text-brand-purple">
                Our Mission
              </h3>

              <p className="leading-8 text-gray-700">
                 To foster healthiness and innovation through the production of haircare products and accessories , provisions of useful information, providing training and fostering accessibility and royalty in operation.
              </p>
            </div>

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

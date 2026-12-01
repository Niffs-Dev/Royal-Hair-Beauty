import Image from "next/image";
export default function Home() {
  return (
    <main className="min-h-screen">

      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 shadow-sm md:px-12">
        <h1 className="text-2xl font-bold text-[#542477]">
          Royal Hair Beauty
        </h1>

        <nav className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#542477]">
          <a href="#home" className="hover:text-[#D6B45D]">Home</a>
          <a href="/shop" className="hover:text-[#D6B45D]">Shop</a>
          <a href="#about" className="hover:text-[#D6B45D]">About Us</a>
        </nav>

        <a href="/cart" className="font-semibold text-[#542477]">
          Cart
        </a>
      </header>


      {/* HERO SECTION */}
      <section
        id="home"
        className="grid items-center gap-12 bg-gradient-to-br from-white via-[#B995DC] to-[#542477] px-6 py-20 md:grid-cols-2 md:px-16"
      >
        <div>
          <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-[#542477]">
            Welcome to Royal Hair Beauty
          </p>

          <h2 className="mb-6 text-4xl font-bold leading-tight text-[#542477] md:text-6xl">
           Royal Hair<br></br>
          Beauty
          </h2>

          <p className="mb-8 max-w-lg font-semibold leading-8 text-[#542477] md:text-xl">
          Healthy hair care for a regal you.
          </p>

          <a
            href="/shop"
            className="inline-block rounded-md bg-[#D6B45D] px-8 py-4 font-semibold text-[#542477] hover:opacity-90"
          >
            Shop Now
          </a>
        </div>

        <div className="relative h-[500px] w-full md:scale-110">
  <Image
    src="/images/promo image.jpeg"
    alt="Royal Beauty promotional flyer"
    fill
    className="object-contain"
    priority
  />
</div>
      </section>


      {/* PROMOTIONAL SECTION */}
      <section
        id="promotions"
        className="bg-gradient-to-r from-[#542477] via-[#8051A8] to-[#B995DC] px-6 py-20 text-center"
      >
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#D6B45D]">
          Something Special Is Coming
        </p>

        <h2 className="mb-5 text-3xl font-bold text-white md:text-5xl">
          Exclusive Royal Hair Beauty Offers
        </h2>

        <p className="mx-auto mb-8 max-w-xl leading-7 text-white/90">
          Get ready for exciting offers that will be of great benefit to your hair.
        </p>

        <div className="mb-8 flex flex-wrap justify-center gap-4">
          {["Days", "Hours", "Minutes", "Seconds"].map((unit) => (
            <div
              key={unit}
              className="min-w-[85px] rounded-lg bg-white px-5 py-4 text-[#542477] shadow-md"
            >
              <p className="text-2xl font-bold">00</p>
              <p className="text-xs">{unit}</p>
            </div>
          ))}
        </div>

        <a
          href="/shop"
          className="inline-block rounded-md bg-[#D6B45D] px-8 py-4 font-semibold text-[#542477] hover:opacity-90"
        >
          Explore Offers
        </a>
      </section>


      {/* WAITLIST SECTION */}
      <section className="bg-white px-6 py-20 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#D6B45D]">
          Stay Connected
        </p>

        <h2 className="mb-5 text-3xl font-bold text-[#542477] md:text-5xl">
          Join the Royal Hair Beauty Family
        </h2>

        <p className="mx-auto mb-8 max-w-xl leading-7 text-gray-600">
          Be the first to know about new arrivals, exclusive
          offers and everything happening at Royal Hair Beauty.
        </p>

        <form className="mx-auto flex max-w-xl flex-col gap-4 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email address"
            required
            className="min-w-0 flex-1 rounded-md border border-[#B995DC] px-5 py-4 text-gray-800 outline-none focus:ring-2 focus:ring-[#B995DC]"
          />

          <button
            type="submit"
            className="rounded-md bg-[#D6B45D] px-8 py-4 font-semibold text-[#542477] hover:opacity-90"
          >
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
        className="bg-gradient-to-br from-white via-[#F5EFFA] to-[#E8D9F2] px-6 py-20"
      >
        <div className="mx-auto max-w-5xl">

          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#D6B45D]">
              Get to Know Us
            </p>

            <h2 className="text-3xl font-bold text-[#542477] md:text-5xl">
              About Royal Hair Beauty
            </h2>
          </div>

          <div className="mb-12 text-center">
            <h3 className="mb-4 text-2xl font-semibold text-[#542477]">
              Our Story
            </h3>

            <p className="mx-auto max-w-3xl leading-8 text-gray-700">
              At Royal Beauty, we bring beauty and hair care together through quality products and professional hairstyling services. From caring for your hair to creating beautiful styles, we make every experience feel special and regal.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">

            <div className="rounded-2xl border border-[#B995DC] bg-white/80 p-8">
              <h3 className="mb-4 text-2xl font-semibold text-[#542477]">
                Our Vision
              </h3>

              <p className="leading-8 text-gray-700">
                To provide hair care products that positively impact human health, elevate consumers' looks, influence the identity of users, and advance sustainability in the community.
              </p>
            </div>

            <div className="rounded-2xl border border-[#B995DC] bg-white/80 p-8">
              <h3 className="mb-4 text-2xl font-semibold text-[#542477]">
                Our Mission
              </h3>

              <p className="leading-8 text-gray-700">
                 To foster healthiness and innovation through the production of haircare products and accessories , provisions of useful information, providing training and fostering accessibility and royalty in operation
              </p>
            </div>

          </div>

          <div className="mt-12 text-center">
            <a
              href="/shop"
              className="inline-block rounded-md bg-[#D6B45D] px-8 py-4 font-semibold text-[#542477] hover:opacity-90"
            >
              Explore Our Collection
            </a>
          </div>

        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-[#542477] px-6 py-14 text-white md:px-12">

        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">

          <div>
            <h2 className="mb-4 text-2xl font-bold text-[#D6B45D]">
              Royal Beauty
            </h2>

            <p className="max-w-sm text-sm leading-7 text-white/80">
              Discover beauty essentials designed to make
              your hair care journey special.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-[#D6B45D]">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-white/80">
              <li><a href="#home">Home</a></li>
              <li><a href="/shop">Shop</a></li>
              <li><a href="#about">About Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-[#D6B45D]">
              Customer Care
            </h3>

            <ul className="space-y-3 text-sm text-white/80">
              <li>Contact Us</li>
              <li>Delivery Information</li>
              <li>Privacy Policy</li>
              <li>Terms and Conditions</li>
            </ul>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-6xl border-t border-white/20 pt-6 text-center">
          <p className="text-sm text-white/70">
            © 2026 Royal Beauty. All rights reserved.
          </p>
        </div>

      </footer>

    </main>
  );
}

"use client"
import Image from "next/image";
import { useEffect,useState } from "react";
export default function Home() {

  const [timeLeft, setTimeLeft] = useState({
    Days: 0,
    Hours: 0,
    Minutes: 0,
    Seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2026-12-07T00:00:00+01:00").getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const difference = Math.max(0, targetDate - now);

      setTimeLeft({
        Days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        Hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        Minutes: Math.floor((difference / (1000 * 60)) % 60),
        Seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen">
      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 shadow-sm md:px-12">
  <div className="flex items-center gap-2">
  <Image
    src="/images/logo.jpeg"
    alt="Royal Hair Beauty logo"
    width={25}
    height={30}
    className="object-contain"
  />
  <h1
    className="text-xl font-semibold text-[#16072E]"
    style={{ fontFamily: "var(--font-playfair), serif" }}
  >
    Royal Hair Beauty
  </h1>
</div>

        <nav className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#16072E]">
          <a href="#home" className="hover:text-[#D8B76A]">Home</a>
          <a href="#waitlist" className="hover:text-[#D8B76A]">Shop</a>
          <a href="#about" className="hover:text-[#D8B76A]">About Us</a>
        </nav>
      </header>


      {/* HERO SECTION */}
      <section
        id="home"
        className="grid items-center gap 12 bg-[#F7F2E8] to-[#16072E] px-6 py-10 md:py-14 md:grid-cols-2 md:px-16"
      >
        <div>
          <p className="mb-4 text-[13px] font-bold uppercase tracking-[0.2em] text-[#16072E]">
            WELCOME TO ROYAL HAIR BEAUTY
          </p>

          <h2 style={{fontFamily:"var(--font-playfair),serif"}}
           className="mb-6 text-4xl font-bold leading-tight text-[#16072E] md:text-6xl">
           Healthy hair<br></br>
           for a regal you.
          </h2>

          <p className="mb-8 max-w-lg font-semibold leading-8 text-[#16072E] md:text-xl">
          Discover quality hair-care essentials and accessories designed to keep your hair healthy,
          beautiful and well cared for.
          </p>

          <a
            href="#waitlist"
            className="hidden md:inline-block rounded-md bg-[#D8B76A] px-8 py-4 font-semibold text-[#16072E] hover:opacity-90"
          >
            Shop Now
          </a>
        </div>

        <div className="relative h-[400px] w-full max-w-md mx-auto md:h-[450px]">
  <Image
    src="/images/main.jpeg"
    alt="Royal Hair Beauty promotional flyer"
    fill
    className="object-contain
    brightness-90"
    priority
  />
</div>
<div className="text-center md:hidden">
  <a
    href="#waitlist"
    className="inline-block rounded-md bg-[#D8B76A] px-8 py-4 font-semibold text-[#16072E]"
  >
    Shop Now
  </a>
</div>
      </section>
       {/* PROMOTIONAL SECTION */}
      <section
        id="promotions"
        className="bg-[#16072E] px-6 py-20 text-center"
      >
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#D8B76A]">
          Something Special Is Coming
        </p>

        <h2 className="mb-5 text-3xl font-bold text-[#F7F2E8] md:text-5xl">
          Exclusive Royal Hair Beauty Offers
        </h2>

        <p className="mx-auto mb-8 max-w-xl leading-7 text-[#F7F2E8]">
          Get ready for exciting offers that will be of great benefit to your hair.
        </p>

        <div className="mb-8 flex flex-wrap justify-center gap-4">
          {["Days", "Hours", "Minutes", "Seconds"].map((unit) => (
            <div
              key={unit}
              className="min-w-[85px] rounded-lg bg-white px-5 py-4 text-[#16072E] shadow-md"
            >
              <p className="text-2xl font-bold">
  {timeLeft[unit as keyof typeof timeLeft].toString().padStart(2, "0")}
</p>
              <p className="text-xs">{unit}</p>
            </div>
          ))}
        </div>

        <a
          href="/shop"
          className="inline-block rounded-md bg-[#D8B76A] px-8 py-4 font-semibold text-[#16072E] hover:opacity-90"
        >
          Explore Offers
        </a>
      </section>

       {/* ABOUT SECTION */}
      <section
        id="about"
        className="bg-[#F7F2E8] border-t border-[#16072E] pt-16"
      >
        <div className="mx-auto max-w-5xl">

          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#D8B76A]">
              Get to Know Us
            </p>

            <h2 className="text-3xl font-bold text-[#16072E] md:text-5xl">
              About Royal Hair Beauty
            </h2>
          </div>

          <div className="mb-12 text-center">
            <h3 className="mb-4 text-2xl font-semibold text-[#16072E]">
            
            </h3>

            <p
  style={{ fontFamily: "var(--font-lato), sans-serif" }}
  className="mx-auto max-w-3xl md:text-sm:text-base  md:leading-8">

What you sow with intentional care, you reap in regal beauty!<br></br>
You know every seed has the potential to become a beautiful tree, but its beauty is only realised when it is properly nurtured. Without the right nourishment, even the greatest potential may struggle to flourish.
At Royal Hair Beauty, we see hair the same way. <br></br>
Beyond its appearance, hair is an expression of identity, confidence, and security. This inspires our commitment to creating quality hair-care products, accessories, and extentions that promote healthy hair, celebrate beauty, and make proper hair care accessible. <br></br>
Beyond products, we are passionate about empowering people through useful information and training while embracing innovation, sustainability, and responsibility. Ultimately, our purpose is to nurture more than hair; it is to build confidence, celebrate uniqueness in individuality, and make a positive difference in our community.<br></br>
Healthy hair care for a regal you is very much possible with Royal Hair Beauty.
            </p>
          </div>

          

          <div className="mt-12 mb-12 text-center">
            <a
              href="/shop"
              className="inline-block rounded-md bg-[#D8B76A] px-8 py-4 font-semibold text-[#16072E] hover:opacity-90"
            >
              Explore Our Collection
            </a>
          </div>

        </div>
      </section>

    {/*CATEGORIES SECTION */}
<section
  id="categories"
  className="bg-[#F7F2E8] border-t-2 border-[#16072E] px-6 py-20 md:px-16"
>
  <div className="mx-auto max-w-7xl">
    <div className="mb-5 text-center">
      <p className="mb-7 text-sm font-semibold uppercase tracking-[0.18em] text-[#16072E]">
        Explore Our Collections
      </p>

      <h2 className="-translate-y-4 text-3xl font-bold text-[#16072E] md:text-4xl">
        Find What Your Hair Needs
      </h2>

<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

  {/* Category 1 */}
  <div className="overflow-hidden rounded-xl border border-[#D8B76A]/40">
    <div className="h-64 bg-[#E9E0D2] flex items-center justify-center">
      <span className="text-[#16072E]">Image coming soon</span>
    </div>
    <div className="p-5">
      <h3 className="text-lg font-bold text-[#16072E]">
        Hair Care Accessories
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        Essentials to support healthy hair care.
      </p>
    </div>
  </div>

  {/* Category 2 */}
  <div className="overflow-hidden rounded-xl border border-[#D8B76A]/40">
    <div className="h-64 bg-[#E9E0D2] flex items-center justify-center">
      <span className="text-[#16072E]">Image coming soon</span>
    </div>
    <div className="p-5">
      <h3 className="text-lg font-bold text-[#16072E]">
        Hair Accessories
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        Beautiful accessories for your hair.
      </p>
    </div>
  </div>

  {/* Category 3 */}
  <div className="overflow-hidden rounded-xl border border-[#D8B76A]/40">
    <div className="h-64 bg-[#E9E0D2] flex items-center justify-center">
      <span className="text-[#16072E]">Image coming soon</span>
    </div>
    <div className="p-5">
      <h3 className="text-lg font-bold text-[#16072E]">
        Hair Styling Products
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        Products for effortless hair styling.
      </p>
    </div>
  </div>

  {/* Category 4 */}
  <div className="overflow-hidden rounded-xl border border-[#D8B76A]/40">
    <div className="h-64 bg-[#E9E0D2] flex items-center justify-center">
      <span className="text-[#16072E]">Image coming soon</span>
    </div>
    <div className="p-5">
      <h3 className="text-lg font-bold text-[#16072E]">
        Natural Hair Products
      </h3>
      <span className="mt-3 inline-block text-xs font-semibold uppercase tracking-wider text-[#16072E]">
        Coming soon
      </span>
    </div>
  </div>

</div>

    </div>
    <div className="mt-12 text-center">
  <a
    href="#waitlist"
    className="inline-block rounded-md border border-[#D8B76A] bg-[#16072E] px-10 py-4 font-semibold text-[#D8B76A]  hover:text-[#D8B76A]"
  >
    Explore Now
  </a>
</div>
  </div>
</section>
 {/* WAITLIST SECTION */}
      <section id="waitlist"
      className="bg-[#F7F2E8] border-t-2 border-[#D8B76A] px-6 py-20 md:px-16
      px-6 py-20 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#D8B76A]">
          Stay Connected
        </p>

        <h2 className="mb-5 text-3xl font-bold text-[#16072E] md:text-5xl">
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
            className="min-w-0 flex-1 rounded-md border border-[#D8B76A] px-5 py-4 text-gray-800 outline-none focus:ring-2 focus:ring-[#D8B76A]"
          />

          <button
            type="submit"
            className="w-full sm:w-auto rounded-md bg-[#16072E] px-8 py-4 font-semibold text-[#F7F2E8] transition hover:bg-[#D8B76A] hover:text-[#16072E]">
            Join Waitlist
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-500">
          Your Hair journey deserves something special.
        </p>
      </section>
    {/* FOOTER */}
      <footer className="bg-[#16072E] px-6 py-14 text-white md:px-12">

        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">

          <div>
            <h2 className="mb-4 text-2xl font-bold text-[#D8B76A]">
              Royal Hair Beauty
            </h2>

            <p className="max-w-sm text-sm leading-7 text-white/80">
              Discover beauty essentials designed to make
              your hair care journey special.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-[#D8B76A]">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-white/80">
              <li><a href="#home">Home</a></li>
              <li><a href="#waitlist">Shop</a></li>
              <li><a href="#about">About Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-[#D8B76A]">
              Customer Care
            </h3>

            <ul className="space-y-3 text-sm text-white/80">
            <li>
  <a
    href="https://wa.me/2349030635439"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-[#D8B76A] transition"
  >
    Contact Us
  </a>
</li>
              <li>Delivery Information</li>
              <li>Terms and Conditions</li>
            </ul>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-6xl border-t border-white/20 pt-6 text-center">
          <p className="text-sm text-white/70">
            © 2026 Royal Hair Beauty. All rights reserved.
          </p>
        </div>

      </footer>

    </main>
  );
}

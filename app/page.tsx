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
    width={30}
    height={30}
    className="object-contain"
  />
  <h1
    className="text-xl font-semibold text-[#4b006e]"
    style={{ fontFamily: "var(--font-playfair), serif" }}
  >
    Royal Hair Beauty
  </h1>
</div>

        <nav className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#4b006e]">
          <a href="#home" className="hover:text-[#D8B76A]">Home</a>
          <a href="#waitlist" className="hover:text-[#D8B76A]">Shop</a>
          <a href="#about" className="hover:text-[#D8B76A]">About Us</a>
        </nav>
      </header>


      {/* HERO SECTION */}
      <section className="relative flex min-h-[550px] items-center justify-center overflow-hidden">
  <Image
    src="/images/homepage.jpeg"
    alt="Royal Hair Beauty"
    fill
    priority
    className="object-cover object-top"
  />
  <div className="absolute inset-0 bg-black/60" />

  <div className="relative z-10 max-w-2xl px-6 text-center text-white ">
    <p className= "text-[10px] tracking-[0.15em] text-white md:text-xs[#D8B76A]">
  WELCOME TO ROYAL HAIR BEAUTY
</p>
    <h1 className=" font-[family-name:var(--font-playfair)] text-5xl font-bold text[#D8B76A] md:text-7xl">
      Healthy hair<br></br> 
      for a regal you
    </h1>
    <p className="mt-4 font-[family-name:var(--font-lato)] text-sm text-[#4b006e]md:text-base">
      Discover quality hair-care essentials and accessories designed to keep
      your hair healthy, beautiful and well cared for.
    </p>
    <a
      href="#shop"
      className="mt-6 inline-block rounded-md bg-[#D8B76A] px-8 py-4 font-semibold text-[#16072E]"
    >
      Shop Now
    </a>
  </div>
</section> 

       {/* PROMOTIONAL SECTION */}
      <section
        id="promotions"
        className="bg-[#4b006e] px-6 py-20 text-center"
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
              className="min-w-[85px] rounded-lg bg-white px-5 py-4 text-[#4boo6e] shadow-md"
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
          className="inline-block rounded-md bg-[#D8B76A] px-8 py-4 font-semibold text-[#4b006e] hover:opacity-90"
        >
          Explore Offers
        </a>
      </section>

       {/* ABOUT SECTION */}
      <section
        id="about"
        className="bg-[#F7F2E8] border-t border-[#4b006e] pt-16"
      >
        <div className="mx-auto max-w-5xl">

          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#D8B76A]">
              Get to Know Us
            </p>

            <h2 className="text-3xl font-bold text-[#4b006e] md:text-5xl">
              About Royal Hair Beauty
            </h2>
          </div>

          <div className="mb-12 text-center">
            <h3 className="mb-4 text-2xl font-semibold text-[#4b006e]">
            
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
              className="inline-block rounded-md bg-[#D8B76A] px-8 py-4 font-semibold text-[#4b006e] hover:opacity-90"
            >
              Explore Our Collection
            </a>
          </div>

        </div>
      </section>

    {/*CATEGORIES SECTION */}
<section
  id="categories"
  className="bg-[#F7F2E8] border-t-2 border-[#4b006e] px-6 py-20 md:px-16"
>
  <div className="mx-auto max-w-7xl">
    <div className="mb-5 text-center">
      <p className="mb-7 text-sm font-semibold uppercase tracking-[0.18em] text-[#4b006e]">
        Explore Our Collections
      </p>

      <h2 className="-translate-y-4 text-3xl font-bold text-[#4b006e] md:text-4xl">
        Find What Your Hair Needs
      </h2>

<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

  {/* Category 1 */}
  <div className="overflow-hidden rounded-xl border border-[#D8B76A]/40">
     <div className="relative h-64 bg-[#E9E0D2]">
  <Image
    src="/images/Hair care accessories.jpeg"
    alt="Hair care accessories"
    fill
    className="object-cover"
  />
</div>
    <div className="p-5">
      <h3 className="text-lg font-bold text-[#4b006e]">
        Hair Care Accessories
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        Essentials to support healthy hair care.
      </p>
    </div>
  </div>

  {/* Category 2 */}
  <div className="overflow-hidden rounded-xl border border-[#D8B76A]/40">
    <div className="relative h-64 bg-[#E9E0D2]">
      <Image
    src="/images/hair accessories.jpeg"
    alt="Hair Accessories"
    fill
    className="object-cover"
  /> 
    </div>
    <div className="p-5">
      <h3 className="text-lg font-bold text-[#4b006e]">
        Hair Accessories
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        Beautiful accessories for your hair.
      </p>
    </div>
  </div>

  {/* Category 3 */}
  <div className="overflow-hidden rounded-xl border border-[#D8B76A]/40">
     <div className="relative h-64 bg-[#E9E0D2]">
      <Image
    src="/images/hair tools.jpeg"
    alt="Hair Styling Tools"
    fill
    className="object-cover"
  /> 
    </div>
    <div className="p-5">
      <h3 className="text-lg font-bold text-[#4b006e]">
        Hair Styling Tools
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        Products for effortless hair styling.
      </p>
    </div>
  </div>

  {/* Category 4 */}
  <div className="overflow-hidden rounded-xl border border-[#D8B76A]/40">
      <div className="relative h-64 bg-[#E9E0D2]">
      <Image
    src="/images/hair accessories.jpeg"
    alt="Hair Accessories"
    fill
    className="object-cover"
  /> 
    </div>
    <div className="p-5">
      <h3 className="text-lg font-bold text-[#4b006e]">
        Natural Hair Products
      </h3>
      <span className="mt-3 inline-block text-xs font-semibold uppercase tracking-wider text-[#4b006e]">
        Coming soon
      </span>
    </div>
  </div>

</div>

    </div>
    <div className="mt-12 text-center">
  <a
    href="#waitlist"
    className="inline-block rounded-md border border-[#D8B76A] bg-[#4b006e] px-10 py-4 font-semibold text-[#D8B76A]  hover:text-[#D8B76A]"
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

        <h2 className="mb-5 text-3xl font-bold text-[#4b006e] md:text-5xl">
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
            className="w-full sm:w-auto rounded-md bg-[#4b006e] px-8 py-4 font-semibold text-[#F7F2E8] transition hover:bg-[#D8B76A] hover:text-[#4b006e]">
            Join Waitlist
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-500">
          Your Hair journey deserves something special.
        </p>
      </section>
    {/* FOOTER */}
      <footer className="bg-[#4b006e] px-6 py-14 text-white md:px-12">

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

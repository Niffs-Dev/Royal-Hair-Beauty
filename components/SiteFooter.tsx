import Link from "next/link";
import { STORE_URL } from "@/lib/store";
import SocialLinks from "@/components/SocialLinks";

export default function SiteFooter() {
  return (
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
            <li><Link href="/#home">Home</Link></li>
            <li><Link href={STORE_URL}>Shop</Link></li>
            <li><Link href="/#about">About Us</Link></li>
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
  );
}

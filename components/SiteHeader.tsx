import Image from "next/image";
import Link from "next/link";
import { STORE_URL } from "@/lib/store";

export default function SiteHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 shadow-sm md:px-12">
      <Link href="/" className="flex items-center gap-2">
        <Image
          src="/images/logo-mark.png"
          alt="Royal Hair Beauty logo"
          width={36}
          height={36}
        />
        <p className="font-display text-xl font-semibold text-brand-purple">
          Royal Hair Beauty
        </p>
      </Link>

      <nav className="flex flex-wrap items-center gap-6 text-sm font-medium text-brand-purple">
        <Link href="/#home" className="transition hover:text-brand-purple/60">Home</Link>
        <Link href={STORE_URL} className="transition hover:text-brand-purple/60">Shop</Link>
        <Link href="/#about" className="transition hover:text-brand-purple/60">About Us</Link>
      </nav>
    </header>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, type MouseEvent } from "react";
import Countdown from "@/components/Countdown";
import { getPromoPhase, promo } from "@/lib/promo";

const SEEN_KEY = "rhb-promo-modal-seen";
const OPEN_DELAY_MS = 1000;

export default function PromoModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (getPromoPhase(Date.now()) === "ended") return;

    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      // Storage can be unavailable (e.g. strict privacy modes); show the modal anyway.
    }

    const timer = setTimeout(() => {
      dialogRef.current?.showModal();
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
    }, OPEN_DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  const close = () => dialogRef.current?.close();

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close();
  };

  const handleJoinWaitlist = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    close();

    // Wait a frame so the page scroll lock is released first; otherwise the
    // overflow change cancels the smooth scroll.
    requestAnimationFrame(() => {
      const section = document.getElementById("waitlist");
      section?.scrollIntoView({ behavior: "smooth" });
      section
        ?.querySelector<HTMLInputElement>('input[type="email"]')
        ?.focus({ preventScroll: true });
    });
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="promo-modal-title"
      onClick={handleBackdropClick}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(64rem,calc(100vw-2rem),calc((100dvh-2rem)*1.6))] overflow-hidden rounded-2xl border border-brand-gold bg-brand-purple p-0 shadow-2xl backdrop:bg-brand-purple/60 backdrop:backdrop-blur-sm"
    >
      <div className="relative grid max-h-[calc(100dvh-2rem)] overflow-y-auto md:grid-cols-2 md:overflow-hidden">
        <button
          type="button"
          onClick={close}
          aria-label="Close promo"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-brand-ivory/90 text-xl leading-none text-brand-purple shadow transition hover:bg-brand-gold"
        >
          &times;
        </button>

        <div className="relative aspect-[4/5] max-h-[45dvh] w-full bg-brand-ivory md:max-h-none">
          <Image
            src={promo.flyer}
            alt={`Royal Hair Beauty ${promo.title} flyer`}
            fill
            sizes="(min-width: 768px) 32rem, 100vw"
            loading="eager"
            className="object-contain"
          />
        </div>

        <div className="flex flex-col justify-center-safe gap-4 p-6 text-brand-ivory md:h-0 md:min-h-full md:overflow-y-auto md:p-7">
          <div className="flex items-center gap-3 pr-10">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-ivory p-1">
              <Image
                src="/images/logo-mark.png"
                alt=""
                width={40}
                height={40}
              />
            </span>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold">
              Royal Hair Beauty
            </p>
          </div>

          <div>
            <h2
              id="promo-modal-title"
              className="font-display text-3xl font-bold leading-tight lg:text-4xl"
            >
              {promo.title}
            </h2>
            <p className="mt-1 text-brand-ivory/80">{promo.dateRange}</p>
          </div>

          <Countdown compact />

          <div>
            <p>
              <span className="font-bold text-brand-gold">
                {promo.discount} off
              </span>{" "}
              any product in our first launch categories:
            </p>
            <ul className="mt-2 space-y-1 text-sm text-brand-ivory/90">
              {promo.categories.map((category) => (
                <li key={category} className="flex gap-2">
                  <span className="text-brand-gold">&#10022;</span>
                  {category}
                </li>
              ))}
            </ul>
          </div>

          <p className="rounded-lg border border-brand-gold/50 px-4 py-3 text-sm text-brand-ivory/90">
            <span className="font-semibold text-brand-gold">Free delivery </span>
            {promo.freeDeliveryCondition}
          </p>

          <div>
            <a
              href="#waitlist"
              onClick={handleJoinWaitlist}
              className="inline-block w-full rounded-md bg-brand-gold px-8 py-3.5 text-center font-semibold text-brand-purple transition hover:opacity-90"
            >
              Join the Waitlist
            </a>
            <p className="mt-2 text-center text-xs text-brand-ivory/70">
              Be the first to know when the promo goes live. Orders &amp;
              enquiries on WhatsApp:{" "}
              <a
                href={promo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-gold underline-offset-2 hover:underline"
              >
                {promo.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}

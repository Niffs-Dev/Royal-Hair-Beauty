"use client";

import Image from "next/image";
import { useEffect, useRef, type MouseEvent } from "react";

type ThankYouDialogProps = {
  alreadySubscribed?: boolean;
};

// Opens as soon as it mounts, i.e. right after a successful signup.
export default function ThankYouDialog({
  alreadySubscribed = false,
}: ThankYouDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="thank-you-title"
      aria-describedby="thank-you-message"
      onClick={handleBackdropClick}
      className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-2xl border border-brand-gold bg-brand-ivory p-0 text-center shadow-2xl backdrop:bg-brand-purple/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col items-center gap-4 px-6 py-8 sm:px-10">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white p-2 shadow-sm">
          <Image src="/images/logo-mark.png" alt="" width={48} height={48} />
        </span>

        <h2
          id="thank-you-title"
          className="font-display text-2xl font-bold text-brand-purple sm:text-3xl"
        >
          Thank you for your interest!
        </h2>

        <p id="thank-you-message" className="leading-7 text-gray-700">
          {alreadySubscribed
            ? "You're already on our waitlist, so you will be the first to know when our promo sales begin!"
            : "You will be the first to know when our promo sales begin!"}
        </p>

        <button
          type="button"
          onClick={close}
          autoFocus
          className="mt-2 rounded-md bg-brand-purple px-8 py-3 font-semibold text-brand-ivory transition hover:opacity-90"
        >
          Continue browsing
        </button>
      </div>
    </dialog>
  );
}

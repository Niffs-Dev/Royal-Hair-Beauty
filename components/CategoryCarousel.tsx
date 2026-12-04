"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { CategoryImage } from "@/lib/categories";

type CategoryCarouselProps = {
  images: CategoryImage[];
  interval?: number;
  startDelay?: number;
};

export default function CategoryCarousel({
  images,
  interval = 4000,
  startDelay = 0,
}: CategoryCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (images.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    const delay = setTimeout(() => {
      timer = setInterval(
        () => setActive((current) => (current + 1) % images.length),
        interval
      );
    }, startDelay);

    return () => {
      clearTimeout(delay);
      clearInterval(timer);
    };
  }, [images.length, interval, startDelay, paused]);

  if (images.length === 0) {
    return (
      <div className="flex aspect-square flex-col items-center justify-center gap-3 bg-brand-gold/30">
        <Image
          src="/images/logo-mark.png"
          alt=""
          width={64}
          height={64}
          className="opacity-70"
        />
        <span className="font-display text-lg italic text-brand-purple">
          Photos coming soon
        </span>
      </div>
    );
  }

  return (
    <div
      className="relative aspect-square overflow-hidden bg-brand-ivory"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((image, index) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          aria-hidden={index !== active}
          className={`object-cover transition-[opacity,transform] duration-1000 ease-in-out motion-reduce:transition-none ${
            index === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
          }`}
        />
      ))}

      {images.length > 1 && (
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/70 px-2 py-1.5 backdrop-blur-sm">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show image ${index + 1} of ${images.length}`}
              aria-current={index === active}
              className={`h-1.5 rounded-full transition-all ${
                index === active
                  ? "w-4 bg-brand-purple"
                  : "w-1.5 bg-brand-purple/30 hover:bg-brand-purple/60"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { getPromoPhase, promo } from "@/lib/promo";

const units = ["Days", "Hours", "Minutes", "Seconds"] as const;

function subscribe(onTick: () => void) {
  const timer = setInterval(onTick, 1000);
  return () => clearInterval(timer);
}

// Whole seconds keep the snapshot stable between renders within the same tick.
const getNow = () => Math.floor(Date.now() / 1000) * 1000;
const getServerNow = () => null;

function useNow() {
  return useSyncExternalStore(subscribe, getNow, getServerNow);
}

function getTimeLeft(target: number, now: number) {
  const difference = Math.max(0, target - now);

  return {
    Days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    Hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    Minutes: Math.floor((difference / (1000 * 60)) % 60),
    Seconds: Math.floor((difference / 1000) % 60),
  };
}

type CountdownProps = {
  compact?: boolean;
};

export default function Countdown({ compact = false }: CountdownProps) {
  const now = useNow();
  const phase = now === null ? null : getPromoPhase(now);

  if (phase === "ended") {
    return (
      <p className="font-semibold text-brand-gold">
        Our December promo has ended. Stay tuned for the next one!
      </p>
    );
  }

  const target = new Date(
    phase === "live" ? promo.endsAt : promo.startsAt
  ).getTime();
  const timeLeft = now === null ? null : getTimeLeft(target, now);

  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
        {phase === "live" ? "Promo ends in" : "Promo starts in"}
      </p>

      <div
        className={
          compact
            ? "grid max-w-sm grid-cols-4 gap-2"
            : "flex flex-wrap justify-center gap-4"
        }
      >
        {units.map((unit) => (
          <div
            key={unit}
            className={`rounded-lg bg-brand-ivory text-center text-brand-purple shadow-md ${
              compact ? "px-1 py-2" : "min-w-[85px] px-5 py-4"
            }`}
          >
            <p
              className={`font-display font-bold lining-nums tabular-nums ${
                compact ? "text-xl" : "text-2xl"
              }`}
            >
              {timeLeft === null
                ? "--"
                : timeLeft[unit].toString().padStart(2, "0")}
            </p>
            <p className="text-xs">{unit}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

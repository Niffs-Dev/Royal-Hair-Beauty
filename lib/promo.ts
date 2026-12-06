export const promo = {
  // On hold: set to true to show the promo modal, countdowns and waitlist again.
  enabled: false,
  title: "December Promo Sales",
  startsAt: "2026-12-14T00:00:00+01:00",
  endsAt: "2027-01-02T23:59:59+01:00",
  dateRange: "14th December – 2nd January",
  discount: "10%",
  categories: [
    "Hair care accessories",
    "Hair accessories",
    "Hair kinky extensions and ponytail",
  ],
  freeDeliveryCondition: "on orders of ₦50,000 and above within Lagos.",
  phone: "09030535439",
  whatsappUrl: "https://wa.me/2349030535439",
  flyer: "/images/promo_flyer.jpeg",
};

export type PromoPhase = "upcoming" | "live" | "ended";

export function getPromoPhase(now: number): PromoPhase {
  if (now < new Date(promo.startsAt).getTime()) return "upcoming";
  if (now < new Date(promo.endsAt).getTime()) return "live";
  return "ended";
}

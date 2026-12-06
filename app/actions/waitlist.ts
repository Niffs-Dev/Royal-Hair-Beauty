"use server";

export type WaitlistSource = "waitlist-section" | "promo-modal";

export type WaitlistState = {
  status: "idle" | "success" | "error";
  message: string;
  // Echoed back on errors so the form can keep what the visitor typed.
  email?: string;
  phone?: string;
  alreadySubscribed?: boolean;
};

// Must start with a letter or digit so a sheet can never read it as a formula.
const EMAIL_PATTERN =
  /^[a-z0-9][a-z0-9._%+-]*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/;

// Returns the number in international format (e.g. +2349030535439), or null if
// it isn't a plausible phone number. Local Nigerian numbers (0803…) get +234.
function normalizePhone(raw: string): string | null {
  const compact = raw.replace(/[\s().-]/g, "");
  if (/^0\d{10}$/.test(compact)) return `+234${compact.slice(1)}`;
  if (/^234\d{10}$/.test(compact)) return `+${compact}`;
  if (/^00\d{7,15}$/.test(compact)) return `+${compact.slice(2)}`;
  if (/^\+\d{7,15}$/.test(compact)) return compact;
  return null;
}

const GENERIC_ERROR =
  "Sorry, we couldn't add you to the waitlist right now. Please try again shortly.";

export async function joinWaitlist(
  _previousState: WaitlistState,
  formData: FormData
): Promise<WaitlistState> {
  // Honeypot: real visitors never see or fill this field.
  if (formData.get("company")) {
    return { status: "success", message: "You're on the list!" };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const rawPhone = String(formData.get("phone") ?? "").trim().slice(0, 30);
  const source: WaitlistSource =
    formData.get("source") === "promo-modal" ? "promo-modal" : "waitlist-section";

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { status: "error", message: "Please enter a valid email address.", email, phone: rawPhone };
  }

  const phone = normalizePhone(rawPhone);
  if (!phone) {
    return {
      status: "error",
      message: "Please enter a valid WhatsApp number, e.g. 0801 234 5678 or +44 7700 900123.",
      email,
      phone: rawPhone,
    };
  }

  // TEMPORARY: hardcoded fallbacks so testing isn't blocked until the env vars
  // are set in Vercel. This repo is public, so once they are set, remove these
  // fallbacks and rotate WAITLIST_SECRET in the Apps Script project.
  const url =
    process.env.WAITLIST_SHEET_URL ||
    "https://script.google.com/macros/s/AKfycbxsx7n-x_03R8TBFWFKUovwaxIy95L6AiGXKw_JKMeDe7Vaz27B4-kAUYyfeU5ZByd6Hg/exec";
  const secret =
    process.env.WAITLIST_SHEET_SECRET ||
    "eb41dc155145f4e3698ad5cb81f617d922709eb62dc5f5cacb2c1254d4f9f592";

  if (!url || !secret) {
    console.error("Waitlist is not configured: set WAITLIST_SHEET_URL and WAITLIST_SHEET_SECRET.");
    return { status: "error", message: GENERIC_ERROR, email, phone: rawPhone };
  }

  try {
    // Apps Script can't read request headers, so the secret travels in the body.
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, email, phone, source }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    const data: { result?: string; error?: string } = await response.json();

    if (data.result === "added") {
      return { status: "success", message: "You're on the list! We'll be in touch soon." };
    }
    if (data.result === "duplicate") {
      return {
        status: "success",
        message: "You're already on the list. We'll be in touch soon.",
        alreadySubscribed: true,
      };
    }

    console.error("Waitlist sheet rejected the signup:", data.error ?? data);
    return { status: "error", message: GENERIC_ERROR, email, phone: rawPhone };
  } catch (error) {
    console.error("Waitlist request failed:", error);
    return { status: "error", message: GENERIC_ERROR, email, phone: rawPhone };
  }
}

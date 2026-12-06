"use server";

export type WaitlistSource = "waitlist-section" | "promo-modal";

export type WaitlistState = {
  status: "idle" | "success" | "error";
  message: string;
  // Echoed back on errors so the form can keep what the visitor typed.
  email?: string;
  alreadySubscribed?: boolean;
};

// Must start with a letter or digit so a sheet can never read it as a formula.
const EMAIL_PATTERN =
  /^[a-z0-9][a-z0-9._%+-]*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/;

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
  const source: WaitlistSource =
    formData.get("source") === "promo-modal" ? "promo-modal" : "waitlist-section";

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { status: "error", message: "Please enter a valid email address.", email };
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
    return { status: "error", message: GENERIC_ERROR, email };
  }

  try {
    // Apps Script can't read request headers, so the secret travels in the body.
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, email, source }),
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
    return { status: "error", message: GENERIC_ERROR, email };
  } catch (error) {
    console.error("Waitlist request failed:", error);
    return { status: "error", message: GENERIC_ERROR, email };
  }
}

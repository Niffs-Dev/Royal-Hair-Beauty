"use client";

import { useActionState } from "react";
import ThankYouDialog from "@/components/ThankYouDialog";
import {
  joinWaitlist,
  type WaitlistSource,
  type WaitlistState,
} from "@/app/actions/waitlist";

const initialState: WaitlistState = { status: "idle", message: "" };

type WaitlistFormProps = {
  source: WaitlistSource;
  variant?: "light" | "dark";
};

export default function WaitlistForm({
  source,
  variant = "light",
}: WaitlistFormProps) {
  const [state, formAction, pending] = useActionState(joinWaitlist, initialState);
  const dark = variant === "dark";

  if (state.status === "success") {
    return (
      <>
        <ThankYouDialog alreadySubscribed={state.alreadySubscribed} />
        <p
          role="status"
          className={`mx-auto max-w-xl rounded-md border px-5 py-4 font-semibold ${
            dark
              ? "border-brand-gold/50 text-brand-gold"
              : "border-brand-purple/20 bg-white text-brand-purple"
          }`}
        >
          {state.message}
        </p>
      </>
    );
  }

  return (
    <form action={formAction} className="mx-auto w-full max-w-xl">
      <input type="hidden" name="source" value={source} />

      {/* Honeypot for bots: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div
        className={`flex flex-col gap-3 ${
          dark ? "sm:flex-row" : "items-center gap-4"
        }`}
      >
        <label htmlFor={`waitlist-email-${source}`} className="sr-only">
          Email address
        </label>
        <input
          id={`waitlist-email-${source}`}
          type="email"
          name="email"
          defaultValue={state.email}
          placeholder="Enter your email address"
          required
          autoComplete="email"
          className={`w-full min-w-0 flex-1 rounded-md border px-5 text-gray-800 outline-none ${
            dark
              ? "border-brand-gold/50 bg-brand-ivory py-3.5 focus:ring-2 focus:ring-brand-gold"
              : "border-brand-purple/30 bg-white py-4 focus:ring-2 focus:ring-brand-purple/40"
          }`}
        />

        <button
          type="submit"
          disabled={pending}
          className={`rounded-md px-8 font-semibold transition disabled:cursor-wait disabled:opacity-70 ${
            dark
              ? "bg-brand-gold py-3.5 text-brand-purple hover:opacity-90"
              : "w-full bg-brand-purple py-4 text-brand-ivory hover:bg-brand-gold hover:text-brand-purple sm:w-auto"
          }`}
        >
          {pending ? "Joining…" : "Join Waitlist"}
        </button>
      </div>

      {state.status === "error" && (
        <p
          role="alert"
          className={`mt-3 text-sm ${dark ? "text-brand-gold" : "text-red-700"}`}
        >
          {state.message}
        </p>
      )}

      <p className={`mt-3 text-xs ${dark ? "text-brand-ivory/60" : "text-gray-500"}`}>
        We&apos;ll only use your email for Royal Hair Beauty updates and offers.
      </p>
    </form>
  );
}

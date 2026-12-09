"use client";

import { useState } from "react";

/** Newsletter sign-up. Front-end only: connect to the email service when it is chosen. */
export function SignupForm() {
  const [msg, setMsg] = useState("");
  return (
    <>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const input = e.currentTarget.elements.namedItem("email") as HTMLInputElement;
          setMsg(input.checkValidity() ? "Thank you — you’re on the list." : "Please enter a valid email address.");
        }}
        className="flex flex-col gap-2 sm:flex-row"
      >
        <label htmlFor="footer-email" className="sr-only">
          Email address
        </label>
        <input
          id="footer-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          className="h-[52px] min-w-0 flex-auto rounded-full border-[1.5px] border-charcoal bg-white px-5 text-base placeholder:text-[#8f8686]"
        />
        <button
          type="submit"
          className="h-[52px] rounded-full bg-charcoal px-[30px] text-[15px] font-semibold uppercase tracking-[.06em] text-cream transition hover:bg-black"
        >
          Submit
        </button>
      </form>
      <p role="status" className="mt-2.5 min-h-[1em] text-sm">
        {msg}
      </p>
    </>
  );
}

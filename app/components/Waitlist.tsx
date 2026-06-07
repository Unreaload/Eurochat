"use client";

import { useState } from "react";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section id="waitlist" className="py-24 px-6">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
          Ready to take back{" "}
          <span className="gradient-text">your privacy?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ink-muted leading-relaxed">
          Join the waitlist and be among the first to try EuroChat. We&apos;ll
          notify you when we launch — no spam, obviously.
        </p>

        {submitted ? (
          <div className="mt-10 rounded-2xl border border-green-200 bg-green-50 p-8">
            <div className="mb-3 text-3xl">&#10003;</div>
            <p className="text-lg font-semibold text-green-800">
              You&apos;re on the list!
            </p>
            <p className="mt-2 text-sm text-green-600">
              We&apos;ll reach out when EuroChat is ready. Thanks for believing
              in privacy.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 rounded-full border border-border bg-white px-5 py-3.5 text-sm outline-none transition-all focus:border-brand-300 focus:ring-2 focus:ring-brand-500/20"
            />
            <button
              type="submit"
              className="gradient-bg rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Join Waitlist
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

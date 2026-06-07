const plans = [
  {
    name: "Personal",
    price: "You decide",
    priceNote: "from €0.10 / month",
    description:
      "First month free. After that, you choose what to pay — starting from €0.10 to cover costs.",
    features: [
      "E2E encrypted messaging",
      "1:1 & group chats",
      "Join communities",
      "Chronological feed",
      "Basic storage",
    ],
    cta: "Join Waitlist",
    featured: true,
    badge: "Pay what you want",
  },
  {
    name: "Community",
    price: "€15",
    priceNote: "/ month per org",
    description: "For clubs, NPOs, and organizations that need the full toolkit.",
    features: [
      "Everything in Personal",
      "Full member management",
      "Roles & permissions",
      "Event calendar & ticketing",
      "Payment collection (dues, donations)",
      "Analytics & transparency reports",
    ],
    cta: "Join Waitlist",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 bg-surface-alt">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-500 mb-3">
            Pricing
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Fair pricing.{" "}
            <span className="gradient-text">You set the price.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-muted leading-relaxed">
            Your first month is free. After that, pay what you think is fair
            &mdash; starting from &euro;0.10 to cover infrastructure costs.
            If you&apos;re not paying, you&apos;re the product. We&apos;d
            rather you pay a little and keep your data.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 transition-all ${
                plan.featured
                  ? "gradient-border bg-white shadow-xl shadow-brand-500/10"
                  : "border border-border bg-white"
              }`}
            >
              {plan.badge && (
                <span className="mb-4 inline-block rounded-full gradient-bg px-3 py-1 text-xs font-semibold text-white">
                  {plan.badge}
                </span>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <div className="mt-4">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className="ml-2 text-ink-muted text-sm">
                  {plan.priceNote}
                </span>
              </div>
              <p className="mt-2 text-sm text-ink-muted">{plan.description}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#waitlist"
                className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition-all ${
                  plan.featured
                    ? "gradient-bg text-white hover:opacity-90"
                    : "border border-border text-ink hover:border-ink-faint"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const levels = [
  {
    level: "0",
    name: "Anonymous",
    requirement: "Email or phone number",
    features: "1:1 messaging, join groups",
    visibility: "Pseudonym only",
    color: "bg-neutral-100 text-neutral-600 border-neutral-200",
    iconBg: "bg-neutral-100",
  },
  {
    level: "1",
    name: "Verified",
    requirement: "Bank IBAN or eID",
    features: "Public posts, receive payments",
    visibility: "Checkmark, name optional",
    color: "bg-brand-50 text-brand-600 border-brand-200",
    iconBg: "bg-brand-50",
  },
  {
    level: "2",
    name: "Full",
    requirement: "Real name, public (opt-in)",
    features: "Create communities, moderate, org accounts",
    visibility: "Real name visible",
    color: "bg-accent-50 text-accent-600 border-accent-200",
    iconBg: "bg-accent-50",
  },
];

export default function TrustSystem() {
  return (
    <section
      id="trust"
      className="py-24 px-6 bg-ink text-white"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-3">
            Trust & Verification
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Accountability without
            <br />
            <span className="gradient-text">sacrificing privacy.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400 leading-relaxed">
            We verify who you are — but only show what you choose. This stops
            trolls without endangering vulnerable groups. Your identity, your
            choice.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {levels.map((l) => (
            <div
              key={l.level}
              className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 transition-all hover:border-neutral-700"
            >
              <div className="mb-6 flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${l.color}`}
                >
                  {l.level}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{l.name}</h3>
                </div>
              </div>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-neutral-500 mb-1">Requirement</p>
                  <p className="text-neutral-300">{l.requirement}</p>
                </div>
                <div>
                  <p className="text-neutral-500 mb-1">Unlocks</p>
                  <p className="text-neutral-300">{l.features}</p>
                </div>
                <div>
                  <p className="text-neutral-500 mb-1">Visibility</p>
                  <p className="text-neutral-300">{l.visibility}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 text-center">
          <p className="text-neutral-300 leading-relaxed max-w-3xl mx-auto">
            <span className="font-semibold text-white">The key principle:</span>{" "}
            The platform knows who you are — other users only see what you
            choose to share. Internal verification solves the trolling problem
            without forcing anyone to expose their identity.
          </p>
        </div>
      </div>
    </section>
  );
}

const useCases = [
  {
    emoji: "&#9917;",
    title: "Sports Clubs",
    description:
      "Manage members, collect dues, coordinate training schedules, and communicate — all without WhatsApp groups and spreadsheets.",
  },
  {
    emoji: "&#127793;",
    title: "Volunteer Orgs",
    description:
      "Organize campaigns, manage volunteers, accept donations, and keep everyone aligned with polls and event planning.",
  },
  {
    emoji: "&#128220;",
    title: "NPOs & Initiatives",
    description:
      "Run your organization transparently. Publish updates, handle memberships, process contributions, and stay GDPR-compliant.",
  },
];

export default function Communities() {
  return (
    <section id="communities" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-500 mb-3">
            Built for Communities
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Replace five tools with{" "}
            <span className="gradient-text">one.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-muted leading-relaxed">
            Your club already uses WhatsApp for chat, email for announcements,
            a spreadsheet for members, and a bank transfer for dues. EuroChat
            brings it all together.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {useCases.map((u) => (
            <div
              key={u.title}
              className="gradient-border rounded-2xl bg-white p-8"
            >
              <div
                className="mb-4 text-4xl"
                dangerouslySetInnerHTML={{ __html: u.emoji }}
              />
              <h3 className="mb-2 text-lg font-bold">{u.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                {u.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl gradient-bg-subtle border border-border p-10 md:p-16">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            {[
              { value: "50", label: "Organizations onboarded", suffix: "+" },
              { value: "10k", label: "Target early adopters", suffix: "" },
              { value: "0", label: "Ads shown. Ever.", suffix: "" },
              { value: "100%", label: "EU-hosted infrastructure", suffix: "" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-extrabold gradient-text">
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-sm text-ink-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

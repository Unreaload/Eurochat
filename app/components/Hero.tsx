export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24 pb-16">
      <div className="absolute inset-0 gradient-bg-subtle" />
      <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-accent-500/10 blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-sm font-medium text-ink-muted">
          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          Coming soon — Built in the EU
        </div>

        <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl">
          You are{" "}
          <span className="gradient-text">not the product.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-muted leading-relaxed sm:text-xl">
          End-to-end encrypted messaging, community tools, and integrated
          payments — without selling your data. One platform for your club,
          your NPO, your people.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#waitlist"
            className="gradient-bg rounded-full px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:opacity-90 hover:shadow-xl hover:shadow-brand-500/30"
          >
            Join the Waitlist
          </a>
          <a
            href="#features"
            className="group flex items-center gap-2 rounded-full border border-border bg-white px-8 py-3.5 text-base font-semibold text-ink transition-all hover:border-ink-faint"
          >
            See Features
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>

        <div className="mt-16 flex items-center justify-center gap-8 text-sm text-ink-faint">
          <div className="flex items-center gap-2">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            E2E Encrypted
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
            </svg>
            EU Hosted
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            GDPR Compliant
          </div>
        </div>
      </div>
    </section>
  );
}

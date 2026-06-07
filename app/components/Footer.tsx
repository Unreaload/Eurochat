export default function Footer() {
  return (
    <footer className="border-t border-border bg-white py-12 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-2">
            <div className="gradient-bg h-7 w-7 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">E</span>
            </div>
            <span className="text-lg font-bold tracking-tight">
              Euro<span className="gradient-text">Chat</span>
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-ink-muted">
            <a href="#features" className="hover:text-ink transition-colors">
              Features
            </a>
            <a href="#trust" className="hover:text-ink transition-colors">
              Trust
            </a>
            <a href="#pricing" className="hover:text-ink transition-colors">
              Pricing
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 border-t border-border pt-8 md:flex-row md:justify-between">
          <p className="text-xs text-ink-faint">
            &copy; {new Date().getFullYear()} EuroChat. Built in the EU.
          </p>
          <div className="flex items-center gap-4 text-xs text-ink-faint">
            <span>Privacy-first by design</span>
            <span>&middot;</span>
            <span>No tracking on this site either</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

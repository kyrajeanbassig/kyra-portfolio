export default function Footer({ onNavigate }) {
  const goHome = () => {
    if (onNavigate) onNavigate("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="px-6 py-8 border-t border-[var(--color-surface-deep)]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={goHome}
          className="font-display font-bold text-lg hover:scale-105 transition-transform"
        >
          <span className="gradient-text">Kyra</span>
          <span className="text-[var(--color-ink)]">.dev</span>
        </button>
        <p className="text-xs text-[var(--color-muted)] font-mono">
          © 2026 Kyra Jean Bassig · Built with React & Tailwind
        </p>
        <div className="flex items-center gap-1 text-xs text-[var(--color-muted)] font-mono">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Open to work
        </div>
      </div>
    </footer>
  );
}

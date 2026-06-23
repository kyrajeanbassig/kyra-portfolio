import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";

const links = [
  { label: "Home", key: "home" },
  { label: "About", key: "about" },
  { label: "Skills", key: "skills" },
  { label: "Experience", key: "experience" },
  { label: "Projects", key: "projects" },
  { label: "Contact", key: "contact" },
];

export default function Navbar({ activeTab, onNavigate }) {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  const handleNavigate = (key) => {
    onNavigate(key);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-[#0f0a1e]/90 backdrop-blur-xl shadow-md shadow-violet/10 border-b border-[#e4d6ff] dark:border-white/5"
          : "bg-white/75 dark:bg-[#0f0a1e]/75 backdrop-blur-md border-b border-[#e4d6ff] dark:border-white/5"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavigate("home")}
          className="font-display text-xl font-bold transition-transform hover:scale-105"
        >
          <span className="gradient-text">Kyra</span>
          <span className="text-[var(--color-ink)]">.dev</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 text-sm bg-[var(--color-surface)] border border-[var(--color-surface-deep)] rounded-full p-1.5">
          {links.map((link) => {
            const isActive = activeTab === link.key;
            return (
              <li key={link.key}>
                <button
                  onClick={() => handleNavigate(link.key)}
                  className={`relative px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                    isActive
                      ? "text-white shadow-md shadow-violet/30"
                      : "text-[#4a3f6b] dark:text-[var(--color-muted)] hover:text-[var(--color-violet)] hover:bg-violet/10"
                  }`}
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(135deg, #7c3aed 0%, #f43f8e 100%)",
                        }
                      : undefined
                  }
                >
                  {link.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark(!dark)}
            className="w-9 h-9 rounded-full bg-[var(--color-surface)] border border-[var(--color-surface-deep)] flex items-center justify-center text-[#4a3f6b] dark:text-[var(--color-muted)] hover:text-[var(--color-violet)] hover:scale-110 hover:rotate-12 transition-all"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            onClick={() => handleNavigate("contact")}
            className="hidden md:inline-flex btn-shimmer text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-violet/20"
          >
            Let's talk
          </button>

          <button
            className="md:hidden w-9 h-9 rounded-full bg-[var(--color-surface)] border border-[var(--color-surface-deep)] flex items-center justify-center text-[#4a3f6b] hover:scale-110 transition-transform"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-[#0f0a1e] border-t border-[#e4d6ff] dark:border-white/5 px-6 py-4 space-y-2 pop-in">
          {links.map((link) => {
            const isActive = activeTab === link.key;
            return (
              <button
                key={link.key}
                onClick={() => handleNavigate(link.key)}
                className={`block w-full text-left text-sm font-medium rounded-xl px-4 py-3 transition-all ${
                  isActive
                    ? "text-white shadow-md"
                    : "text-[#4a3f6b] dark:text-[var(--color-muted)] hover:bg-violet/10 hover:text-[var(--color-violet)]"
                }`}
                style={
                  isActive
                    ? {
                        background:
                          "linear-gradient(135deg, #7c3aed 0%, #f43f8e 100%)",
                      }
                    : undefined
                }
              >
                {link.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}

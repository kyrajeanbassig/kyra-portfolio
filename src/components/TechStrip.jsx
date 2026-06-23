import {
  Code2,
  Layers,
  Database,
  Palette,
  GitBranch,
  Terminal,
} from "lucide-react";

const tools = [
  { icon: Code2, label: "React" },
  { icon: Layers, label: "Laravel" },
  { icon: Database, label: "MySQL" },
  { icon: Palette, label: "Tailwind" },
  { icon: Terminal, label: "Postman" },
  { icon: GitBranch, label: "Git" },
];

export default function TechStrip() {
  return (
    <section className="relative py-8 overflow-hidden">
      {/* Gradient border top/bottom */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-rose/30 to-transparent" />

      <div className="max-w-5xl mx-auto px-6">
        <p className="text-center text-xs font-mono uppercase tracking-[0.2em] text-[var(--color-muted)] mb-6 pop-in">
           Tools in my everyday stack 
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {tools.map(({ icon: Icon, label }, i) => (
            <div
              key={label}
              className={`pop-in pop-in-${Math.min(i + 1, 5)} flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-surface-deep)] hover:border-violet/40 hover:bg-violet/5 hover:-translate-y-1 transition-all group`}
            >
              <Icon
                size={14}
                className="text-[var(--color-muted)] group-hover:text-[var(--color-violet)] transition-colors"
              />
              <span className="font-display font-semibold text-sm text-[var(--color-ink)]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

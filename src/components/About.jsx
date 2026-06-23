import { GraduationCap, Briefcase, Award } from "lucide-react";

const stats = [
  {
    icon: GraduationCap,
    label: "Cum Laude",
    sub: "BS Information Technology · LCUP 2026",
    color: "violet",
  },
  {
    icon: Briefcase,
    label: "4 months",
    sub: "Full-stack intern · ViewQwest Philippines",
    color: "rose",
  },
  {
    icon: Award,
    label: "2 Certs",
    sub: "Microsoft Excel · Cisco Cybersecurity",
    color: "gold",
  },
];

export default function About() {
  return (
    <section id="about" className="px-6 py-28 max-w-4xl mx-auto">
      {/* Section label */}
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--color-rose)] mb-4 pop-in">
         About me
      </p>

      <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--color-ink)] mb-10 leading-tight pop-in pop-in-1">
        Developer by degree,{" "}
        <span className="gradient-text">builder by choice.</span>
      </h2>

      <div className="space-y-6 text-[var(--color-muted)] text-xl leading-relaxed pop-in pop-in-2">
        <p>
          I'm an IT graduate from La Consolacion University Philippines,
          graduating{" "}
          <strong className="text-[var(--color-ink)] font-semibold">
            Cum Laude
          </strong>
          . I love building things for the web — from clean, responsive
          frontends to the backend logic that makes them actually work.
        </p>
        <p>
          During my internship at{" "}
          <strong className="text-[var(--color-ink)] font-semibold">
            ViewQwest Philippines
          </strong>
          , I got hands-on with React.js, Laravel, MySQL, and REST APIs — UI
          development, CRUD operations, CSV data tools, and API testing in
          Postman.
        </p>
        <p>
          My backend roots are in Laravel, but my JavaScript foundation is
          strong and I pick up new stacks quickly — Node.js included. I also
          have experience with{" "}
          <strong className="text-[var(--color-ink)] font-semibold">
            Zuora
          </strong>{" "}
          and Figma from my internship work. I show up, get things done, and
          genuinely enjoy the work.
        </p>
      </div>

      {/* Stat cards */}
      <div className="mt-14 grid sm:grid-cols-3 gap-6">
        {stats.map(({ icon: Icon, label, sub, color }, i) => (
          <div
            key={label}
            className={`pop-in pop-in-${i + 3} relative overflow-hidden rounded-2xl p-7 bg-[var(--color-surface)] border border-[var(--color-surface-deep)] shadow-sm hover:shadow-xl hover:shadow-violet/10 hover:-translate-y-2 transition-all duration-300 group`}
          >
            <div
              className={`absolute -top-5 -right-5 w-20 h-20 rounded-full blur-2xl opacity-25 group-hover:opacity-50 group-hover:scale-125 transition-all duration-500 ${
                color === "violet"
                  ? "bg-violet"
                  : color === "rose"
                    ? "bg-rose"
                    : "bg-gold"
              }`}
            />
            <span
              className={`inline-grid place-items-center w-12 h-12 rounded-xl mb-5 group-hover:scale-110 transition-transform ${
                color === "violet"
                  ? "bg-violet/10 text-violet"
                  : color === "rose"
                    ? "bg-rose/10 text-rose"
                    : "bg-gold/10 text-gold"
              }`}
            >
              <Icon size={22} />
            </span>
            <p className="font-display font-bold text-[var(--color-ink)] text-xl">
              {label}
            </p>
            <p className="text-sm text-[var(--color-muted)] mt-1.5 leading-snug">
              {sub}
            </p>
          </div>
        ))}
      </div>

      {/* Certifications strip */}
      <div className="mt-10 rounded-2xl p-6 bg-gradient-to-r from-violet/5 to-rose/5 border border-[var(--color-surface-deep)] flex flex-wrap gap-4 items-center">
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)]">
          Certifications
        </span>
        {[
          "Microsoft Office Specialist: Excel Associate",
          "Cisco Intro to Cybersecurity",
        ].map((cert) => (
          <span
            key={cert}
            className="tag-violet font-mono text-xs px-3 py-1.5 rounded-full"
          >
            ✓ {cert}
          </span>
        ))}
      </div>
    </section>
  );
}

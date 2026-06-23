import { Code2, Layers, Database, Wrench, Workflow } from "lucide-react";

const skillGroups = [
  {
    label: "Frontend",
    icon: Code2,
    color: "violet",
    skills: [
      "React",
      "JavaScript",
      "JSX",
      "HTML",
      "CSS",
      "Bootstrap",
      "Tailwind CSS",
      "Node.js",
    ],
  },
  {
    label: "Backend",
    icon: Layers,
    color: "rose",
    skills: ["Laravel", "PHP", "REST API Integration"],
  },
  {
    label: "Database",
    icon: Database,
    color: "violet",
    skills: ["MySQL", "Database Design", "Database Handling"],
  },
  {
    label: "Tools & Testing",
    icon: Wrench,
    color: "rose",
    skills: ["Postman", "Git", "GitHub", "Figma", "Zuora"],
  },
  {
    label: "Practices",
    icon: Workflow,
    color: "gold",
    skills: [
      "CRUD Operations",
      "Dashboard Development",
      "CSV Import/Export",
      "Debugging",
      "Agile/Scrum",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-skills relative px-6 py-28">
      <div className="absolute top-10 right-0 w-80 h-80 bg-rose/8 rounded-full blur-[80px] -z-10" />
      <div className="absolute bottom-10 left-0 w-64 h-64 bg-violet/8 rounded-full blur-[80px] -z-10" />

      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--color-violet)] mb-4 pop-in">
           Skills & stack
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--color-ink)] mb-4 leading-tight pop-in pop-in-1">
          What I reach for{" "}
          <span className="gradient-text">when I'm building.</span>
        </h2>
        <p className="text-[var(--color-muted)] mb-14 text-xl pop-in pop-in-2">
          Internship-tested. Production-ready.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map(({ label, icon: Icon, color, skills }, i) => (
            <div
              key={label}
              className={`pop-in pop-in-${Math.min(i + 1, 5)} group relative overflow-hidden rounded-2xl p-7 bg-[var(--color-surface)] border border-[var(--color-surface-deep)] shadow-sm hover:shadow-xl hover:shadow-violet/10 hover:-translate-y-2 transition-all duration-300`}
            >
              <div
                className={`absolute -bottom-6 -right-6 w-28 h-28 rounded-full blur-2xl opacity-20 group-hover:opacity-45 group-hover:scale-125 transition-all duration-500 ${
                  color === "violet"
                    ? "bg-violet"
                    : color === "rose"
                      ? "bg-rose"
                      : "bg-gold"
                }`}
              />
              <span
                className={`inline-grid place-items-center w-12 h-12 rounded-xl mb-5 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 ${
                  color === "violet"
                    ? "bg-gradient-to-br from-violet to-violet-deep text-white"
                    : color === "rose"
                      ? "bg-gradient-to-br from-rose to-pink-600 text-white"
                      : "bg-gradient-to-br from-gold to-orange-500 text-white"
                }`}
              >
                <Icon size={20} />
              </span>
              <p className="font-display font-bold text-[var(--color-ink)] text-xl mb-4">
                {label}
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs rounded-lg px-3 py-1.5 bg-[var(--color-bg)] text-[var(--color-ink)] border border-[var(--color-surface-deep)] hover:-translate-y-0.5 hover:border-violet/40 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Always learning card */}
          <div className="pop-in pop-in-5 relative overflow-hidden rounded-2xl p-7 bg-gradient-to-br from-violet to-rose hover:-translate-y-2 hover:shadow-xl hover:shadow-rose/20 transition-all duration-300">
            <p className="font-display font-bold text-white text-xl mb-3">
              Always learning
            </p>
            <p className="text-white/75 text-sm leading-relaxed">
              Currently exploring Next.js, TypeScript, and cloud deployment with
              Vercel & Railway.
            </p>
            <span className="absolute bottom-5 right-5 text-4xl opacity-25 group-hover:opacity-40">
              ⚡
            </span>
          </div>
        </div>

        {/* Core competencies */}
        <div className="mt-10 rounded-2xl p-6 bg-[var(--color-surface)] border border-[var(--color-surface-deep)] shadow-sm">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)] mb-4">
            Core Competencies
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              "Problem-Solving & Critical Thinking",
              "Team Collaboration",
              "Time Management",
              "Attention to Detail",
            ].map((c) => (
              <span
                key={c}
                className="tag-rose font-mono text-xs px-3 py-1.5 rounded-full"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

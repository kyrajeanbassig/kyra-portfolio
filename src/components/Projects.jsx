import {
  LayoutDashboard,
  FileSpreadsheet,
  Bug,
  ArrowUpRight,
} from "lucide-react";

const projects = [
  {
    title: "Internal Dashboard System",
    description:
      "Dashboard built with React + Tailwind, pulling live data from Laravel APIs backed by MySQL — built during my internship at ViewQwest Philippines.",
    tags: ["React", "Laravel", "MySQL", "Tailwind"],
    icon: LayoutDashboard,
    gradient: "from-violet to-violet-deep",
    accent: "violet",
  },
  {
    title: "CSV Bulk Data Tool",
    description:
      "A CSV import/export feature for handling bulk data updates inside the dashboard, cutting down manual data entry for the team.",
    tags: ["Laravel", "PHP", "CRUD"],
    icon: FileSpreadsheet,
    gradient: "from-rose to-pink-700",
    accent: "rose",
  },
  {
    title: "API QA & Testing",
    description:
      "Tested REST API endpoints in Postman across the application, catching 10+ issues before they reached production.",
    tags: ["Postman", "REST API", "QA"],
    icon: Bug,
    gradient: "from-gold to-orange-500",
    accent: "gold",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-violet/8 rounded-full blur-[120px] -z-10" />

      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--color-violet)] mb-4 pop-in">
           Featured work
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--color-ink)] mb-4 leading-tight pop-in pop-in-1">
          Real features I{" "}
          <span className="gradient-text">built and shipped.</span>
        </h2>
        <p className="text-[var(--color-muted)] mb-14 text-xl pop-in pop-in-2">
          Every project below came from my internship — not tutorials.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map(
            ({ title, description, tags, icon: Icon, gradient }, i) => (
              <div
                key={title}
                className={`pop-in pop-in-${Math.min(i + 3, 5)} group relative overflow-hidden rounded-2xl bg-[var(--color-surface)] border border-[var(--color-surface-deep)] shadow-sm hover:-translate-y-3 transition-all duration-300 hover:border-violet/30 hover:shadow-2xl hover:shadow-violet/15`}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${gradient}`} />
                <div className="p-7">
                  <span
                    className={`inline-grid place-items-center rounded-xl mb-5 bg-gradient-to-br ${gradient} text-white shadow-lg group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300`}
                    style={{ width: "52px", height: "52px" }}
                  >
                    <Icon size={24} />
                  </span>
                  <h3 className="font-display font-bold text-[var(--color-ink)] text-xl mb-3 leading-tight">
                    {title}
                  </h3>
                  <p className="text-[var(--color-muted)] text-base leading-relaxed mb-5">
                    {description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs bg-[var(--color-bg)] text-[var(--color-ink)] rounded-lg px-3 py-1.5 border border-[var(--color-surface-deep)] hover:-translate-y-0.5 transition-transform"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-1 transition-all duration-300">
                  <ArrowUpRight
                    size={18}
                    className="text-[var(--color-violet)]"
                  />
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  Database,
  Wrench,
  Workflow,
  Sparkles,
  Lightbulb,
  Users,
  Clock,
  Target,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { fadeUp, fadeUpSmall, staggerContainer, viewportOnce } from "../motion";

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
    color: "gold",
    skills: ["MySQL", "Database Design", "Database Handling"],
  },
  {
    label: "Tools & Testing",
    icon: Wrench,
    color: "violet",
    skills: ["Postman", "Git", "GitHub", "Figma", "Zuora"],
  },
  {
    label: "Practices",
    icon: Workflow,
    color: "rose",
    skills: [
      "CRUD Operations",
      "Dashboard Development",
      "CSV Import/Export",
      "Debugging",
      "Agile/Scrum",
    ],
  },
];

const colorStyles = {
  violet: {
    icon: "bg-gradient-to-br from-violet to-violet-deep text-white shadow-lg shadow-violet/30",
    blob: "bg-violet",
    tag: "bg-violet/10 text-violet border-violet/20 hover:bg-violet/20 hover:border-violet/40",
    ring: "hover:shadow-violet/15 hover:border-violet/30",
    count: "bg-violet/10 text-violet",
  },
  rose: {
    icon: "bg-gradient-to-br from-rose to-pink-600 text-white shadow-lg shadow-rose/30",
    blob: "bg-rose",
    tag: "bg-rose/10 text-rose border-rose/20 hover:bg-rose/20 hover:border-rose/40",
    ring: "hover:shadow-rose/15 hover:border-rose/30",
    count: "bg-rose/10 text-rose",
  },
  gold: {
    icon: "bg-gradient-to-br from-gold to-orange-500 text-white shadow-lg shadow-gold/30",
    blob: "bg-gold",
    tag: "bg-gold/10 text-gold border-gold/20 hover:bg-gold/20 hover:border-gold/40",
    ring: "hover:shadow-gold/15 hover:border-gold/30",
    count: "bg-gold/10 text-gold",
  },
};

const competencies = [
  { label: "Problem-Solving & Critical Thinking", icon: Lightbulb },
  { label: "Team Collaboration", icon: Users },
  { label: "Time Management", icon: Clock },
  { label: "Attention to Detail", icon: Target },
];

export default function Skills() {
  const railRef = useRef(null);
  const [constraint, setConstraint] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const measure = () => {
    const el = railRef.current;
    if (!el) return;
    setConstraint(Math.max(0, el.scrollWidth - el.clientWidth));
  };

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const updateScrollState = (x) => {
    const el = railRef.current;
    if (!el) return;
    const pos = -x;
    setCanScrollLeft(pos > 8);
    setCanScrollRight(pos < el.scrollWidth - el.clientWidth - 8);
  };

  const scrollByCard = (dir) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector(".snap-item");
    const amount = card ? card.offsetWidth + 20 : 320;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section
      id="skills"
      className="section-skills relative px-6 py-28 overflow-hidden"
    >
      <div className="absolute top-10 right-0 w-96 h-96 bg-rose/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-violet/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-14"
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate="show"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-sm font-mono font-medium tag-violet"
          >
            <Sparkles size={14} />
            What I bring
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl font-bold text-[var(--color-ink)] mb-4 leading-tight"
          >
            Skills that{" "}
            <span className="gradient-text">ship real products.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-[var(--color-muted)] text-xl max-w-2xl mx-auto"
          >
            From frontend polish to backend logic — tested in a real internship,
            not just tutorials.
          </motion.p>
        </motion.div>

        {/* Draggable spring rail — real physics instead of plain CSS scroll-snap */}
        <div className="rail-wrap">
          <div ref={railRef} className="snap-rail">
            <motion.div
              className="flex gap-5"
              drag="x"
              dragConstraints={{ left: -constraint, right: 0 }}
              dragElastic={0.08}
              onDrag={(_, info) => updateScrollState(info.offset.x)}
              whileTap={{ cursor: "grabbing" }}
              style={{ cursor: "grab" }}
            >
              {skillGroups.map(({ label, icon: Icon, color, skills }) => {
                const s = colorStyles[color];
                return (
                  <div
                    key={label}
                    className={`snap-item skill-card group relative overflow-hidden rounded-[28px] p-7 w-72 bg-[var(--color-surface)] border border-[var(--color-surface-deep)] transition-all duration-500 hover:-translate-y-1.5 ${s.ring}`}
                  >
                    <div
                      className={`absolute -top-8 -right-8 w-32 h-32 rounded-full blur-3xl opacity-15 group-hover:opacity-30 transition-all duration-500 ${s.blob}`}
                    />
                    <div className="relative flex items-center justify-between mb-5">
                      <span
                        className={`inline-grid place-items-center w-12 h-12 rounded-xl group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300 ${s.icon}`}
                      >
                        <Icon size={22} />
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold rounded-full px-2.5 py-1 ${s.count}`}
                      >
                        {skills.length}
                      </span>
                    </div>
                    <p className="relative font-display font-bold text-[var(--color-ink)] text-xl mb-4">
                      {label}
                    </p>
                    <div className="relative flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className={`font-mono text-xs rounded-lg px-3 py-1.5 border transition-all hover:-translate-y-0.5 ${s.tag}`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-16 -mt-2">
          <p className="font-mono text-xs text-[var(--color-muted)] uppercase tracking-widest">
            Drag to explore
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll skills left"
              className="w-9 h-9 rounded-full bg-[var(--color-surface)] border border-[var(--color-surface-deep)] flex items-center justify-center text-[var(--color-violet)] disabled:opacity-30 hover:bg-violet/10 transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scrollByCard(1)}
              disabled={!canScrollRight}
              aria-label="Scroll skills right"
              className="w-9 h-9 rounded-full bg-[var(--color-surface)] border border-[var(--color-surface-deep)] flex items-center justify-center text-[var(--color-violet)] disabled:opacity-30 hover:bg-violet/10 transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <motion.div
          variants={fadeUpSmall}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="rounded-2xl p-7 bg-[var(--color-surface)] border border-[var(--color-surface-deep)] shadow-sm"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)] mb-5">
            Core Competencies
          </p>
          <div className="flex flex-wrap gap-3">
            {competencies.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 font-mono text-sm rounded-full px-4 py-2 bg-[var(--color-bg)] text-[var(--color-ink)] border border-[var(--color-surface-deep)] hover:-translate-y-0.5 hover:border-violet/40 hover:shadow-sm transition-all"
              >
                <Icon size={14} className="text-violet" />
                {label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

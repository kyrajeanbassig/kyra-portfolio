import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  Database,
  Zap,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { fadeUp, fadeUpSmall, staggerContainer, viewportOnce } from "../motion";

const highlights = [
  {
    icon: Code2,
    title: "React & Tailwind",
    desc: "Clean, responsive UIs with smooth interactions and pixel-perfect layouts.",
    color: "violet",
  },
  {
    icon: Layers,
    title: "Laravel & PHP",
    desc: "Solid REST APIs, CRUD systems, and backend logic that scales.",
    color: "rose",
  },
  {
    icon: Database,
    title: "MySQL & Data",
    desc: "Database design, queries, CSV tools, and dashboard data pipelines.",
    color: "gold",
  },
  {
    icon: Zap,
    title: "Fast Learner",
    desc: "Picked up Zuora, Postman, Node.js, and Figma during my 4-month internship.",
    color: "violet",
  },
];

const colorMap = {
  violet: {
    icon: "bg-violet/10 text-violet",
    glow: "bg-violet",
    border: "hover:border-violet/30",
    shadow: "hover:shadow-violet/10",
  },
  rose: {
    icon: "bg-rose/10 text-rose",
    glow: "bg-rose",
    border: "hover:border-rose/30",
    shadow: "hover:shadow-rose/10",
  },
  gold: {
    icon: "bg-gold/10 text-gold",
    glow: "bg-gold",
    border: "hover:border-gold/30",
    shadow: "hover:shadow-gold/10",
  },
};

export default function TechStrip({ onNavigate }) {
  return (
    <section className="relative px-6 py-20 overflow-hidden">
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-violet/8 rounded-full blur-[80px] -z-10" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-14"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5 text-sm font-mono font-medium tag-violet">
            <Sparkles size={13} />
            What I work with
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--color-ink)] leading-tight">
            A developer who{" "}
            <span className="gradient-text">shows up and ships.</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 gap-5 mb-14"
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {highlights.map(({ icon: Icon, title, desc, color }) => {
            const c = colorMap[color];
            return (
              <motion.div
                key={title}
                variants={fadeUpSmall}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden rounded-2xl p-6 bg-[var(--color-surface)] border border-[var(--color-surface-deep)] hover:shadow-xl transition-shadow duration-300 ${c.border} ${c.shadow}`}
              >
                <div
                  className={`absolute -bottom-6 -right-6 w-32 h-32 rounded-full blur-3xl opacity-10 group-hover:opacity-25 transition-opacity duration-500 ${c.glow}`}
                />
                <div className="flex items-start gap-4">
                  <span
                    className={`inline-grid place-items-center w-11 h-11 rounded-xl shrink-0 group-hover:scale-110 group-hover:-rotate-6 transition-transform ${c.icon}`}
                  >
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="font-display font-bold text-[var(--color-ink)] text-base mb-1">
                      {title}
                    </p>
                    <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-violet via-violet-deep to-rose text-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.8,
            }}
            className="absolute -bottom-12 -left-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"
          />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-widest text-white/60 mb-3">
              Looking for a junior dev?
            </p>
            <h3 className="font-display font-bold text-white text-2xl md:text-3xl mb-6">
              Let's build something great together.
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => onNavigate?.("contact")}
                className="inline-flex items-center gap-2 bg-white text-violet font-semibold px-7 py-3.5 rounded-full hover:-translate-y-1 hover:shadow-2xl transition-all text-sm"
              >
                Get in touch <ArrowRight size={15} />
              </button>
              <button
                onClick={() => onNavigate?.("projects")}
                className="inline-flex items-center gap-2 bg-white/15 text-white border border-white/20 font-semibold px-7 py-3.5 rounded-full hover:-translate-y-1 hover:bg-white/25 transition-all text-sm"
              >
                View my work
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

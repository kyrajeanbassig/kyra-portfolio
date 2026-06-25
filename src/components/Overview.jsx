import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  GitCommitHorizontal,
} from "lucide-react";
import { fadeUp, fadeUpSmall, staggerContainer, viewportOnce } from "../motion";

const commits = [
  { hash: "a3f9c2e", message: "Built React.js + Tailwind CSS frontend pages" },
  { hash: "d71b8aa", message: "Integrated Laravel APIs with MySQL" },
  { hash: "f02e4c1", message: "Tested APIs via Postman" },
  {
    hash: "9c4a7de",
    message: "Developed dashboard features & CRUD operations",
  },
];

const facts = [
  "Graduated Cum Laude from LCUP, 2026",
  "Started coding seriously during the pandemic",
  "Prefers Laravel for backend, React for everything else",
  "Currently learning Next.js and TypeScript",
];

const skillClusters = [
  "React",
  "Laravel",
  "MySQL",
  "Tailwind",
  "Postman",
  "Git",
];

const featuredProject = {
  title: "Internal Dashboard System",
  blurb:
    "React + Tailwind, live Laravel/MySQL data — my biggest internship build.",
};

export default function Overview({ onNavigate }) {
  const go = (key) => {
    onNavigate?.(key);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="relative px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--color-rose)] mb-3">
            At a glance
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--color-ink)] leading-tight">
            A few quick signals —{" "}
            <span className="gradient-text">
              tap a card for the full story.
            </span>
          </h2>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 gap-5 mb-14"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <AboutGlance onClick={() => go("about")} />
          <ExperienceGlance onClick={() => go("experience")} />
          <SkillsGlance onClick={() => go("skills")} />
          <ProjectsGlance onClick={() => go("projects")} />
        </motion.div>

        <motion.div
          className="text-center"
          variants={fadeUpSmall}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <button
            onClick={() => go("contact")}
            className="inline-flex items-center gap-2 btn-shimmer text-white font-semibold px-7 py-3.5 rounded-full text-sm shadow-lg shadow-violet/25"
          >
            Get in touch <ArrowRight size={15} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function GlanceCard({ onClick, color, children }) {
  const c = {
    violet: "hover:border-violet/30",
    rose: "hover:border-rose/30",
    gold: "hover:border-gold/30",
  }[color];

  return (
    <motion.button
      onClick={onClick}
      variants={fadeUpSmall}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={`group relative overflow-hidden rounded-2xl p-6 text-left bg-[var(--color-surface)] border border-[var(--color-surface-deep)] hover:shadow-xl transition-shadow duration-300 ${c}`}
    >
      {children}
      <ArrowUpRight
        size={16}
        className="absolute top-6 right-6 text-[var(--color-muted)] opacity-0 group-hover:opacity-100 group-hover:text-[var(--color-violet)] -translate-x-1 group-hover:translate-x-0 transition-all duration-300"
      />
    </motion.button>
  );
}

function AboutGlance({ onClick }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % facts.length), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <GlanceCard onClick={onClick} color="violet">
      <span className="inline-grid place-items-center w-11 h-11 rounded-xl bg-violet/10 text-violet mb-4">
        <GraduationCap size={20} />
      </span>
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)] mb-3">
        About
      </p>
      <div className="h-12">
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          className="font-display font-semibold text-[var(--color-ink)] text-base leading-snug"
        >
          {facts[i]}
        </motion.p>
      </div>
    </GlanceCard>
  );
}

function ExperienceGlance({ onClick }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % commits.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <GlanceCard onClick={onClick} color="rose">
      <span className="inline-grid place-items-center w-11 h-11 rounded-xl bg-rose/10 text-rose mb-4">
        <GitCommitHorizontal size={20} />
      </span>
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)] mb-3">
        Experience
      </p>
      <div className="h-12 overflow-hidden">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
        >
          <span className="font-mono text-xs text-rose/70">
            {commits[i].hash}
          </span>
          <p className="font-display font-semibold text-[var(--color-ink)] text-base leading-snug mt-0.5">
            {commits[i].message}
          </p>
        </motion.div>
      </div>
    </GlanceCard>
  );
}

function SkillsGlance({ onClick }) {
  return (
    <GlanceCard onClick={onClick} color="gold">
      <span className="inline-grid place-items-center w-11 h-11 rounded-xl bg-gold/10 text-gold mb-4">
        <Sparkles size={20} />
      </span>
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)] mb-3">
        Skills
      </p>
      <div className="flex flex-wrap gap-1.5">
        {skillClusters.map((s, idx) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ delay: idx * 0.05, duration: 0.3 }}
            className="font-mono text-xs rounded-full px-2.5 py-1 bg-gold/10 text-gold border border-gold/20"
          >
            {s}
          </motion.span>
        ))}
      </div>
    </GlanceCard>
  );
}

function ProjectsGlance({ onClick }) {
  return (
    <GlanceCard onClick={onClick} color="violet">
      <span className="inline-grid place-items-center w-11 h-11 rounded-xl bg-violet/10 text-violet mb-4">
        🖥️
      </span>
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)] mb-3">
        Projects
      </p>
      <p className="font-display font-semibold text-[var(--color-ink)] text-base leading-snug">
        {featuredProject.title}
      </p>
      <p className="text-sm text-[var(--color-muted)] mt-1 leading-relaxed">
        {featuredProject.blurb}
      </p>
    </GlanceCard>
  );
}

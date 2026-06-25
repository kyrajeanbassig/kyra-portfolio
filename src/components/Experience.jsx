import { motion } from "framer-motion";
import { fadeUp, fadeUpSmall, staggerContainer, viewportOnce } from "../motion";

const commits = [
  {
    hash: "a3f9c2e",
    message: "Built React.js + Tailwind CSS frontend pages",
    detail: "Improved UI consistency across modules.",
    tag: "Frontend",
  },
  {
    hash: "d71b8aa",
    message: "Integrated Laravel APIs with MySQL",
    detail: "Enabled dynamic data rendering across the dashboard.",
    tag: "Backend",
  },
  {
    hash: "f02e4c1",
    message: "Tested APIs via Postman",
    detail: "Identified 10+ endpoint issues during QA.",
    tag: "QA",
  },
  {
    hash: "9c4a7de",
    message: "Developed dashboard features & CRUD operations",
    detail: "Built out core data management tools.",
    tag: "Full-stack",
  },
  {
    hash: "1e88f3b",
    message: "Implemented CSV import/export",
    detail: "Handled bulk data uploads and downloads.",
    tag: "Feature",
  },
  {
    hash: "6b2d0aa",
    message: "Fixed bugs, managed version control",
    detail: "Kept the codebase clean with Git/GitHub.",
    tag: "DevOps",
  },
];

const tagColors = {
  Frontend: "tag-violet",
  Backend: "tag-rose",
  QA: "tag-violet",
  "Full-stack": "tag-rose",
  Feature: "tag-violet",
  DevOps: "tag-rose",
};

export default function Experience() {
  return (
    <section id="experience" className="section-experience relative px-6 py-28">
      <div className="max-w-3xl mx-auto">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate="show"
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--color-rose)] mb-4"
          >
            Experience
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl font-bold text-[var(--color-ink)] mb-3 leading-tight"
          >
            <span className="gradient-text">4 months</span> of real work.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-[var(--color-muted)] text-xl mb-1"
          >
            Web Development Intern — ViewQwest Philippines, Inc.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="font-mono text-sm text-[var(--color-violet)] mb-14"
          >
            Jan 2026 – Apr 2026 · Malolos, Bulacan
          </motion.p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="rounded-2xl overflow-hidden border border-violet/20 shadow-2xl shadow-violet/10"
        >
          <div className="bg-[#1a1030] px-6 py-4 flex items-center gap-2 border-b border-white/5">
            <span className="w-3.5 h-3.5 rounded-full bg-rose/70" />
            <span className="w-3.5 h-3.5 rounded-full bg-gold/70" />
            <span className="w-3.5 h-3.5 rounded-full bg-green-500/70" />
            <span className="ml-4 font-mono text-sm text-white/30">
              git log --oneline · viewqwest-internship
            </span>
          </div>

          <motion.div
            className="bg-[#120d24] px-7 py-7 space-y-6"
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            {commits.map((commit, i) => (
              <motion.div
                key={commit.hash}
                variants={fadeUpSmall}
                whileHover={{ x: 4 }}
                className="group flex gap-5 items-start hover:bg-white/5 rounded-xl p-2 -mx-2 transition-colors duration-200"
              >
                <div className="flex flex-col items-center pt-1.5 shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-violet to-rose group-hover:scale-150 transition-transform" />
                  {i < commits.length - 1 && (
                    <div className="w-px flex-1 mt-1.5 bg-gradient-to-b from-violet/30 to-transparent min-h-[2.5rem]" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="font-mono text-xs text-violet/70">
                      {commit.hash}
                    </span>
                    <span
                      className={`font-mono text-xs px-2.5 py-0.5 rounded-full ${tagColors[commit.tag]}`}
                    >
                      {commit.tag}
                    </span>
                  </div>
                  <p className="font-display font-semibold text-white/90 text-base">
                    {commit.message}
                  </p>
                  <p className="text-white/40 text-sm mt-1">{commit.detail}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-10 rounded-2xl p-7 bg-[var(--color-surface)] border border-[var(--color-surface-deep)] shadow-sm"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)] mb-5">
            Education
          </p>
          <div className="space-y-5">
            <div className="flex justify-between items-start gap-4">
              <div>
                <p className="font-display font-bold text-[var(--color-ink)] text-lg">
                  La Consolacion University Philippines
                </p>
                <p className="text-[var(--color-muted)] text-sm mt-0.5">
                  BS Information Technology ·{" "}
                  <span className="text-violet font-medium">Cum Laude</span>
                </p>
              </div>
              <span className="font-mono text-xs text-[var(--color-muted)] shrink-0">
                2022–2026
              </span>
            </div>
            <div className="h-px bg-[var(--color-surface-deep)]" />
            <div className="flex justify-between items-start gap-4">
              <div>
                <p className="font-display font-bold text-[var(--color-ink)] text-lg">
                  St. Mary's Academy of Hagonoy
                </p>
                <p className="text-[var(--color-muted)] text-sm mt-0.5">
                  STEM Strand ·{" "}
                  <span className="text-rose font-medium">With Honors</span>
                </p>
              </div>
              <span className="font-mono text-xs text-[var(--color-muted)] shrink-0">
                2020–2022
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

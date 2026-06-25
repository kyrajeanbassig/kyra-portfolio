import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { fadeUp, fadeUpSmall, staggerContainer, viewportOnce } from "../motion";

export default function About() {
  return (
    <section id="about" className="px-6 py-28 max-w-4xl mx-auto">
      <motion.p
        className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--color-rose)] mb-4"
        variants={fadeUp}
        initial="hidden"
        animate="show"
      >
        About me
      </motion.p>
      <motion.h2
        className="font-display text-4xl md:text-5xl font-bold text-[var(--color-ink)] mb-10 leading-tight"
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.06 }}
      >
        Developer by degree,{" "}
        <span className="gradient-text">builder by choice.</span>
      </motion.h2>

      <motion.div
        className="grid md:grid-cols-[1fr_auto] gap-10 items-start"
        variants={staggerContainer(0.12, 0.15)}
        initial="hidden"
        animate="show"
      >
        <div className="space-y-6 text-[var(--color-muted)] text-xl leading-relaxed">
          <motion.p variants={fadeUp}>
            I'm an IT graduate from La Consolacion University Philippines,
            graduating{" "}
            <strong className="text-[var(--color-ink)] font-semibold">
              Cum Laude
            </strong>
            . I love building things for the web — from clean, responsive
            frontends to the backend logic that makes them actually work.
          </motion.p>
          <motion.p variants={fadeUp}>
            During my internship at{" "}
            <strong className="text-[var(--color-ink)] font-semibold">
              ViewQwest Philippines
            </strong>
            , I got hands-on with React.js, Laravel, MySQL, and REST APIs — UI
            development, CRUD operations, CSV data tools, and API testing in
            Postman.
          </motion.p>
          <motion.p variants={fadeUp}>
            My backend roots are in Laravel, but my JavaScript foundation is
            strong and I pick up new stacks quickly — Node.js included. I also
            have experience with{" "}
            <strong className="text-[var(--color-ink)] font-semibold">
              Zuora
            </strong>{" "}
            and Figma from my internship work. I show up, get things done, and
            genuinely enjoy the work.
          </motion.p>
        </div>

        <motion.div
          variants={fadeUp}
          className="hidden md:flex md:flex-col gap-4 w-56 rounded-2xl p-6 bg-[var(--color-surface)] border border-[var(--color-surface-deep)] shadow-sm"
        >
          <span className="inline-grid place-items-center w-10 h-10 rounded-xl bg-violet/10 text-violet">
            <GraduationCap size={20} />
          </span>
          <div>
            <p className="font-display font-bold text-[var(--color-ink)] text-lg leading-tight">
              Cum Laude
            </p>
            <p className="text-sm text-[var(--color-muted)] mt-1">
              BS Information Technology
              <br />
              La Consolacion University Philippines, 2026
            </p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="mt-12 rounded-2xl p-6 bg-gradient-to-r from-violet/5 to-rose/5 border border-[var(--color-surface-deep)] flex flex-wrap gap-4 items-center"
        variants={fadeUpSmall}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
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
      </motion.div>
    </section>
  );
}

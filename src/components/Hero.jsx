import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../motion";

export default function Hero({ onNavigate }) {
  const goToContact = () => {
    if (onNavigate) {
      onNavigate("contact");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      className="section-hero relative overflow-hidden pt-20 pb-32 px-6"
    >
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-violet/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-rose/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate="show"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 mb-8 text-sm font-mono font-medium tag-violet"
          >
            Cum Laude · BS Information Technology
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-[var(--color-ink)]"
          >
            Hi, I'm <span className="gradient-text">Kyra</span>
            <br />
            <span>— a junior dev</span>
            <br />
            <span>who </span>
            <span className="gradient-text">ships.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-8 text-[var(--color-muted)] text-xl max-w-lg leading-relaxed"
          >
            I build clean React frontends and connect them to solid Laravel APIs
            and MySQL databases. Internship-tested, fast learner, ready for my
            first full-time role.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
            <button
              onClick={goToContact}
              className="btn-shimmer text-white font-semibold px-8 py-4 rounded-full text-base shadow-xl shadow-violet/30"
            >
              Get in touch
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="border border-[var(--color-surface-deep)] text-[var(--color-ink)] font-medium px-8 py-4 rounded-full text-base hover:bg-[var(--color-surface)] hover:-translate-y-0.5 transition-all"
            >
              View resume ↓
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 flex flex-wrap gap-8">
            {[
              { value: "Cum Laude", label: "Graduate" },
              { value: "4 months", label: "Internship" },
              { value: "10+ bugs", label: "Fixed in QA" },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="font-display font-bold text-xl gradient-text">
                  {value}
                </p>
                <p className="text-sm text-[var(--color-muted)] font-mono mt-0.5">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="relative flex justify-center"
        >
          <div className="relative w-[26rem] h-[26rem] md:w-[30rem] md:h-[30rem]">
            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-violet via-rose to-gold p-[4px] glow-violet hover:scale-[1.02] transition-transform duration-500">
              <div className="w-full h-full rounded-[2.8rem] bg-[var(--color-bg)] overflow-hidden">
                <img
                  src="/profile.jpg"
                  alt="Kyra Jean Bassig"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-12 top-10 bg-white dark:bg-[var(--color-surface)] shadow-2xl rounded-2xl px-5 py-3.5 flex items-center gap-3 border border-[var(--color-surface-deep)]"
            >
              <span className="text-2xl">🎓</span>
              <div>
                <p className="font-display font-bold text-[var(--color-ink)] text-sm">
                  Cum Laude
                </p>
                <p className="text-xs text-[var(--color-muted)]">LCUP 2026</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.6,
              }}
              className="absolute -right-10 bottom-14 bg-white dark:bg-[var(--color-surface)] shadow-2xl rounded-2xl px-5 py-3.5 flex items-center gap-3 border border-[var(--color-surface-deep)]"
            >
              <span className="text-2xl">🛠️</span>
              <div>
                <p className="font-display font-bold text-[var(--color-ink)] text-sm">
                  Full-stack
                </p>
                <p className="text-xs text-[var(--color-muted)]">
                  React + Laravel
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs font-mono text-[var(--color-muted)]">
          scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-[var(--color-muted)] to-transparent" />
      </div>
    </section>
  );
}

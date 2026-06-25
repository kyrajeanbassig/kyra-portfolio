import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Send, Mail, ExternalLink, CheckCircle2, XCircle } from "lucide-react";
import { fadeUp, staggerContainer } from "../motion";

export default function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("idle");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      )
      .then(() => {
        setStatus("sent");
        form.current.reset();
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        setStatus("error");
      });
  };

  return (
    <section id="contact" className="relative px-6 py-24 overflow-hidden">
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-violet/15 rounded-full blur-[120px] -z-10" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-rose/15 rounded-full blur-[120px] -z-10" />

      <div className="max-w-2xl mx-auto">
        <motion.div
          className="text-center mb-12"
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate="show"
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-rose)] mb-3"
          >
            Let's connect
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl font-bold text-[var(--color-ink)] leading-tight"
          >
            Let's build something{" "}
            <span className="gradient-text">together.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-[var(--color-muted)] mt-4 text-lg"
          >
            I'm looking for a junior developer or IT role — send me a message
            and I'll get back to you within 24 hours.
          </motion.p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.15 }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet via-rose to-gold p-px rounded-3xl">
            <div className="w-full h-full rounded-3xl bg-[var(--color-bg)]" />
          </div>

          <div className="relative p-8">
            <form ref={form} onSubmit={sendEmail} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono text-[var(--color-muted)] mb-2 uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl bg-[var(--color-surface)] border border-[var(--color-surface-deep)] text-[var(--color-ink)] px-4 py-3 outline-none focus:border-violet/50 focus:ring-2 focus:ring-violet/20 transition-all placeholder:text-[var(--color-muted)]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[var(--color-muted)] mb-2 uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                    className="w-full rounded-xl bg-[var(--color-surface)] border border-[var(--color-surface-deep)] text-[var(--color-ink)] px-4 py-3 outline-none focus:border-violet/50 focus:ring-2 focus:ring-violet/20 transition-all placeholder:text-[var(--color-muted)]/50 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[var(--color-muted)] mb-2 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me a bit about the role or what you're building..."
                  className="w-full rounded-xl bg-[var(--color-surface)] border border-[var(--color-surface-deep)] text-[var(--color-ink)] px-4 py-3 outline-none focus:border-violet/50 focus:ring-2 focus:ring-violet/20 transition-all resize-none placeholder:text-[var(--color-muted)]/50 text-sm"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98, y: 0 }}
                className="w-full btn-shimmer text-white font-semibold px-6 py-4 rounded-xl flex items-center justify-center gap-2 disabled:opacity-60 shadow-lg shadow-violet/25 text-sm"
              >
                <Send size={16} />
                {status === "sending" ? "Sending..." : "Send message"}
              </motion.button>

              <AnimatePresence mode="wait">
                {status === "sent" && (
                  <motion.p
                    key="sent"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400 text-sm font-mono"
                  >
                    <CheckCircle2 size={16} />
                    Message sent — thanks for reaching out!
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p
                    key="error"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="flex items-center justify-center gap-2 text-rose text-sm font-mono"
                  >
                    <XCircle size={16} />
                    Something went wrong — email me directly instead.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>

            <div className="mt-8 pt-6 border-t border-[var(--color-surface-deep)] flex flex-wrap justify-center gap-6">
              <a
                href="mailto:kyrajean64@gmail.com"
                className="inline-flex items-center gap-2 text-[var(--color-muted)] text-sm hover:text-[var(--color-violet)] hover:-translate-y-0.5 transition-all font-medium"
              >
                <Mail size={15} />
                kyrajean64@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/kyrajeanbassig04"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[var(--color-muted)] text-sm hover:text-[var(--color-rose)] hover:-translate-y-0.5 transition-all font-medium"
              >
                <ExternalLink size={15} />
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

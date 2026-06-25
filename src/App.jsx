import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStrip from "./components/TechStrip";
import Overview from "./components/Overview";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { pageTransition } from "./motion";

// "home" is a CONCISE landing page: Hero, a compact highlights strip, and
// a quick-glance Overview that shows something NEW about each section
// (a live fact, not a repeat of the full page) — tapping a card jumps to
// that full tab. Every other nav tab (About / Skills / Experience /
// Projects / Contact) shows ONLY that one section, in full.
function App() {
  const [activeTab, setActiveTab] = useState("home");

  const renderSection = () => {
    switch (activeTab) {
      case "about":
        return <About />;
      case "skills":
        return <Skills />;
      case "experience":
        return <Experience />;
      case "projects":
        return <Projects />;
      case "contact":
        return <Contact />;
      case "home":
      default:
        return (
          <>
            <Hero onNavigate={setActiveTab} />
            <TechStrip onNavigate={setActiveTab} />
            <Overview onNavigate={setActiveTab} />
          </>
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-bg min-h-screen font-body text-ink">
        <Navbar activeTab={activeTab} onNavigate={setActiveTab} />

        <AnimatePresence mode="wait">
          <motion.main
            key={activeTab}
            initial={pageTransition.initial}
            animate={pageTransition.animate}
            exit={pageTransition.exit}
            transition={pageTransition.transition}
          >
            {renderSection()}
          </motion.main>
        </AnimatePresence>

        <Footer onNavigate={setActiveTab} />
      </div>
    </MotionConfig>
  );
}

export default App;

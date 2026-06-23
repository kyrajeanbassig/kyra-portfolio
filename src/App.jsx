import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStrip from "./components/TechStrip";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// "home" shows the FULL scrollable page (Hero, TechStrip, About, Skills,
// Experience, Projects, Contact — everything stacked, just like before).
// Every other nav tab (About / Skills / Experience / Projects / Contact)
// shows ONLY that one section by itself, no scrolling past the rest.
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
            <TechStrip />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Contact />
          </>
        );
    }
  };

  return (
    <div className="bg-bg min-h-screen font-body text-ink">
      <Navbar activeTab={activeTab} onNavigate={setActiveTab} />

      {/* key={activeTab} forces remount so the page-in animation replays every switch */}
      <main key={activeTab} className="page-in">
        {renderSection()}
      </main>

      <Footer onNavigate={setActiveTab} />
    </div>
  );
}

export default App;

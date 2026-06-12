import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { fetchProjects } from "./services/projectService";
import Hero from "./sections/Hero";
import Technologies from "./sections/Technologies";
import Stats from "./sections/Stats";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import BeachBackground from "./components/BeachBackground";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Dynamic calculations from API
  const projectsCount = projects.length;
  const techCount = new Set(projects.flatMap((p) => p.techStack || [])).size;

  // Scroll Progress calculations for the "Needle" indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    fetchProjects()
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to load projects. Please try again later.");
        setLoading(false);
      });
  };

  useEffect(() => {
    let active = true;
    fetchProjects()
      .then((data) => {
        if (active) {
          setProjects(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || "Failed to load projects. Please try again later.");
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Manage header opacity style on scroll
      if (scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Show/Hide sticky Back to Top button
      if (scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      // Track active section for indicator
      const sections = ["home", "technologies", "projects", "contact"];
      const scrollPosition = scrollY + 250; // offset for navbar height

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "technologies", label: "Technologies" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <BeachBackground />
      
      {/* Premium Sticky Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-4 bg-white/70 backdrop-blur-md border-b border-emerald-100/30 shadow-sm"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-5xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo signature */}
          <button
            onClick={() => scrollTo("home")}
            className="font-extrabold tracking-widest text-slate-800 text-lg font-sans uppercase focus:outline-none cursor-pointer"
          >
            Raj Ranjan<span className="text-[#00FA9A]">.</span>
          </button>

          {/* Navigation Links */}
          <nav className="hidden sm:flex items-center gap-1 bg-slate-50 border border-slate-100 p-1 rounded-full relative">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase font-sans cursor-pointer focus:outline-none transition-colors ${
                  activeSection === item.id ? "text-slate-900" : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {/* Active Slider Indicator */}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-white border border-slate-100 rounded-full z-0 shadow-sm"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Scroll Progress Needle Indicator - styled bottom line */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#00FA9A] origin-left z-50"
          style={{ scaleX }}
        />
      </header>

      {/* Main Single Page Sections */}
      <main className="flex-grow">
        <Hero />
        <Technologies />
        
        {/* Counter Stats section sits between Technologies and Projects */}
        <Stats projectsCount={projectsCount} techCount={techCount} />
        
        <Projects 
          projects={projects} 
          loading={loading} 
          error={error} 
          onRetry={handleRetry} 
        />
        
        <Contact />
      </main>

      <Footer />

      {/* Floating Action Needle Back-to-Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-40 p-3.5 bg-slate-900 text-white rounded-full shadow-lg border border-slate-800 hover:bg-slate-800 hover:border-[#00FA9A]/40 transition-colors cursor-pointer group flex items-center justify-center focus:outline-none"
            title="Scroll to Top (Follow the Needle)"
          >
            {/* Upward Pointing compass needle */}
            <motion.div
              animate={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-5 h-5 flex flex-col justify-between items-center relative"
            >
              {/* North Arrow Pointer (Green Accent) */}
              <div className="w-0 h-0 border-l-[3px] border-r-[3px] border-b-[9px] border-l-transparent border-r-transparent border-b-[#00FA9A]" />
              {/* Center Pivot */}
              <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10" />
              {/* South Arrow Pointer (Slate Accent) */}
              <div className="w-0 h-0 border-l-[3px] border-r-[3px] border-t-[9px] border-l-transparent border-r-transparent border-t-slate-400" />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
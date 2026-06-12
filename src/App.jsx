import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Hero from "./sections/Hero";
import Technologies from "./sections/Technologies";
import Projects from "./sections/Projects";
import Stats from "./sections/Stats";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Manage header style
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Track active section for indicator
      const sections = ["home", "technologies", "projects", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section === "home" ? "root" : section);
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
    const el = id === "home" ? document.getElementById("root") : document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFDFD]">
      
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
      </header>

      {/* Main Single Page Sections */}
      <main className="flex-grow">
        <Hero />
        <Technologies />
        <Projects />
        <Stats />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
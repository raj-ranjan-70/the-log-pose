import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

// Minimalist animated Log Pose Compass
const LogPoseCompass = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
    className="relative w-32 h-32 md:w-36 md:h-36 flex items-center justify-center mt-10 mb-4 group cursor-pointer"
    onClick={() => {
      document.getElementById("technologies")?.scrollIntoView({ behavior: "smooth" });
    }}
  >
    {/* Glass sphere outline */}
    <div className="absolute inset-0 rounded-full border border-emerald-100/40 bg-[#E8FFF5]/10 backdrop-blur-[2px] shadow-inner group-hover:border-[#00FA9A]/40 transition-colors duration-500" />
    
    {/* Compass outer dial ring */}
    <div className="absolute w-[85%] h-[85%] rounded-full border border-dashed border-slate-200/80 group-hover:border-[#00FA9A]/20 transition-colors" />

    {/* Center dial axis pin */}
    <div className="absolute w-3 h-3 rounded-full bg-slate-800 z-20 shadow-sm" />
    <div className="absolute w-1 h-1 rounded-full bg-[#00FA9A] z-30" />

    {/* Floating Rotating Compass Needle */}
    <motion.div
      animate={{ 
        rotate: [175, 185, 175], // Points downwards (approx 180 degrees) with minor floating oscillation
      }}
      transition={{ 
        duration: 3, 
        repeat: Infinity, 
        ease: "easeInOut" 
      }}
      className="absolute w-2 h-[75%] flex flex-col justify-between items-center z-10 origin-center"
    >
      {/* North Arrow Pointer (Green Accent) */}
      <div className="w-0 h-0 border-l-[4px] border-r-[4px] border-b-[36px] border-l-transparent border-r-transparent border-b-[#00FA9A] filter drop-shadow-[0_2px_4px_rgba(0,250,154,0.3)]" />
      {/* South Arrow Pointer (Dark slate) */}
      <div className="w-0 h-0 border-l-[4px] border-r-[4px] border-t-[36px] border-l-transparent border-r-transparent border-t-slate-700" />
    </motion.div>

    {/* Subtle pulsing glow behind needle */}
    <div className="absolute w-8 h-8 rounded-full bg-[#00FA9A]/15 filter blur-md z-0 group-hover:bg-[#00FA9A]/25 transition-colors" />
  </motion.div>
);

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const blobVariants = {
    animate1: {
      x: [0, 30, -20, 0],
      y: [0, -40, 20, 0],
      scale: [1, 1.1, 0.95, 1],
      transition: {
        duration: 12,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
    animate2: {
      x: [0, -40, 30, 0],
      y: [0, 30, -50, 0],
      scale: [1, 0.95, 1.15, 1],
      transition: {
        duration: 15,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section id="home" className="relative w-full min-h-[92vh] flex items-center justify-center overflow-hidden bg-transparent px-6 md:px-12 py-20">
      
      {/* Decorative Grid Lines - Raycast style */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#00FA9A_1px,transparent_1px),linear-gradient(to_bottom,#00FA9A_1px,transparent_1px)] bg-[size:40px_40px] z-0" />
      
      {/* Radial Gradient overlay to fade grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,transparent_85%)] z-0" />

      {/* Floating Animated Ambient Blobs */}
      <motion.div
        variants={blobVariants}
        animate="animate1"
        className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-[#00FA9A]/10 to-[#A5FFD8]/10 filter blur-3xl top-1/4 left-1/10 z-0 pointer-events-none"
      />
      
      <motion.div
        variants={blobVariants}
        animate="animate2"
        className="absolute w-80 h-80 md:w-[450px] md:h-[450px] rounded-full bg-gradient-to-tr from-[#4DFFB8]/8 to-[#E8FFF5]/20 filter blur-3xl bottom-1/4 right-1/10 z-0 pointer-events-none"
      />

      {/* Main Content Area */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl text-center z-10 relative flex flex-col items-center"
      >
        {/* Subtle Accent Intro Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8FFF5] text-emerald-800 border border-emerald-100/50 mb-8 shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FA9A] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FA9A]"></span>
          </span>
          <span className="text-xs font-semibold tracking-wider uppercase font-sans">Active Directory</span>
        </motion.div>

        {/* Large Typography Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl md:text-8xl font-black text-slate-900 tracking-tight mb-6 font-sans uppercase leading-none"
        >
          Welcome to The <span className="text-primary">Log</span> Pose
        </motion.h1>

        {/* Headline Description Subtext */}
        <motion.p
          variants={itemVariants}
          className="text-slate-500 text-base md:text-lg leading-relaxed max-w-3xl mx-auto font-sans font-normal mb-8 px-4"
        >
          Every project is an island, and this is your map. I'm <span className="text-primary font-bold">RAJ</span>, and here you'll find a complete, easily navigable directory of my full-stack web applications. No getting lost—just direct deployed links, source code, and project summaries right at your fingertips.
        </motion.p>

        {/* Action Button Links */}
        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 mb-8">
          <a
            href="#projects"
            className="px-8 py-4 bg-slate-950 text-white rounded-2xl font-bold font-sans text-sm hover:bg-slate-800 transition-colors shadow-lg hover:shadow-emerald-100/50 cursor-pointer"
          >
            Follow the Needle
          </a>
          <a
            href="#projects"
            className="px-8 py-4 bg-white text-slate-800 rounded-2xl font-bold font-sans text-sm border border-slate-200 hover:border-slate-300 transition-colors shadow-sm cursor-pointer"
          >
            Explore the Projects
          </a>
        </motion.div>

        {/* Minimalist Animated Log Pose Compass */}
        <LogPoseCompass />
      </motion.div>

      {/* Elegant Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10 animate-bounce"
        onClick={() => {
          document.getElementById("technologies")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase font-sans">Scroll</span>
        <motion.div
          className="p-1 bg-white border border-slate-200 rounded-full shadow-sm text-slate-500 hover:text-[#00FA9A] transition-colors cursor-pointer"
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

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
    <section className="relative w-full min-h-[92vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#F0FFF9]/60 via-white to-white px-6 md:px-12 py-20">
      
      {/* Decorative Grid Lines - Raycast style */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#00FA9A_1px,transparent_1px),linear-gradient(to_bottom,#00FA9A_1px,transparent_1px)] bg-[size:40px_40px] z-0" />
      
      {/* Radial Gradient overlay to fade grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,white_85%)] z-0" />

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
          <span className="text-xs font-semibold tracking-wider uppercase font-sans">Available for Projects</span>
        </motion.div>

        {/* Large Typography Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-8xl font-black text-slate-900 tracking-tight mb-4 font-sans uppercase leading-none"
        >
          Raj Ranjan
        </motion.h1>

        {/* Premium glowing Title */}
        <motion.h2
          variants={itemVariants}
          className="text-2xl md:text-4xl font-extrabold mb-8 tracking-tight font-sans bg-gradient-to-r from-emerald-600 via-emerald-500 to-[#00FA9A] bg-clip-text text-transparent"
        >
          Computer Science Engineer
        </motion.h2>

        {/* Description Text */}
        <motion.p
          variants={itemVariants}
          className="text-slate-500 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-sans font-light mb-12"
        >
          A passionate Computer Science Engineering student focused on building scalable web applications, exploring cloud technologies, and continuously learning modern software development practices.
        </motion.p>

        {/* Action Button Links */}
        <motion.div variants={itemVariants} className="flex gap-4">
          <a
            href="#projects"
            className="px-8 py-4 bg-slate-950 text-white rounded-2xl font-bold font-sans text-base hover:bg-slate-800 transition-colors shadow-lg hover:shadow-emerald-100/50"
          >
            Explore Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-white text-slate-800 rounded-2xl font-bold font-sans text-base border border-slate-200 hover:border-slate-300 transition-colors shadow-sm"
          >
            Get in Touch
          </a>
        </motion.div>
      </motion.div>

      {/* Elegant Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10"
        onClick={() => {
          document.getElementById("technologies")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase font-sans">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="p-1 bg-white border border-slate-200 rounded-full shadow-sm text-slate-500 hover:text-[#00FA9A] transition-colors"
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}

import { memo } from "react";
import { motion } from "framer-motion";

const technologies = [
  { name: "Java", category: "Language" },
  { name: "C++", category: "Language" },
  { name: "Python", category: "Language" },
  { name: "Laravel", category: "Framework" },
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "MySQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Cloudflare", category: "DevOps" },
  { name: "Git", category: "Tooling" },
  { name: "Docker", category: "DevOps" },
];

const Technologies = memo(function Technologies() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const badgeVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="technologies" className="w-full py-12 px-6 md:px-12 bg-transparent relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-xs font-bold tracking-widest text-slate-400 uppercase font-sans">
            Stack & Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 font-sans tracking-tight">
            Technologies I Work With
          </h2>
          <div className="h-1 w-12 bg-[#00FA9A] mt-4 rounded-full mx-auto md:mx-0" />
        </div>

        {/* Technologies Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {technologies.map((tech) => (
            <motion.div
              key={tech.name}
              variants={badgeVariants}
              whileHover={{ 
                scale: 1.03, 
                borderColor: "rgba(0, 250, 154, 0.4)",
                boxShadow: "0 8px 30px rgba(0, 250, 154, 0.05)"
              }}
              className="flex flex-col p-5 border border-slate-100 rounded-2xl bg-slate-50/50 hover:bg-white transition-colors duration-300 cursor-pointer relative group"
            >
              {/* Top Accent Dot */}
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-slate-200 group-hover:bg-[#00FA9A] transition-colors" />

              <span className="text-sm font-semibold text-slate-400 uppercase font-sans tracking-wide mb-1 text-[10px]">
                {tech.category}
              </span>
              <span className="text-lg font-bold text-slate-800 font-sans tracking-tight">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
});

export default Technologies;

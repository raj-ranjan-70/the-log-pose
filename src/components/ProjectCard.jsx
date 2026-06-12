import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import portfolioMockup from "../assets/portfolio_mockup.png";

// Custom Github Icon because Lucide v1+ has deprecated brand icons
const GithubIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const imageMap = {
  1: portfolioMockup,
};

export default function ProjectCard({ project, index }) {
  const { id, title, description, techStack, github, live } = project;
  const projectImg = imageMap[id];
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-5xl mx-auto border border-emerald-100/30 rounded-3xl bg-white shadow-sm hover:shadow-md hover:border-emerald-200/50 transition-all duration-300 overflow-hidden mb-16 lg:mb-24 group"
    >
      <div className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-stretch min-h-[400px]`}>
        
        {/* Project Thumbnail */}
        <div className="w-full lg:w-1/2 overflow-hidden bg-slate-50 relative flex items-center justify-center border-b lg:border-b-0 lg:border-r border-emerald-100/20">
          {projectImg ? (
            <div className="w-full h-full min-h-[260px] lg:min-h-[400px] relative overflow-hidden flex items-center justify-center p-6 md:p-8">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#E8FFF5]/50 to-white/10 z-0" />
              
              {/* Image Frame */}
              <motion.img
                whileHover={{ scale: 1.03, y: -4 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                src={projectImg}
                alt={`${title} Preview`}
                className="w-full h-auto object-cover rounded-2xl shadow-lg border border-slate-100 z-10 max-h-[320px] aspect-video"
              />
            </div>
          ) : (
            <div className="w-full h-full min-h-[260px] lg:min-h-[400px] bg-gradient-to-tr from-[#E8FFF5] via-white to-[#A5FFD8]/20 flex items-center justify-center relative overflow-hidden group-hover:scale-102 transition-transform duration-700">
              {/* Grid Overlay */}
              <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#00FA9A_1px,transparent_1px),linear-gradient(to_bottom,#00FA9A_1px,transparent_1px)] bg-[size:32px_32px]" />
              
              {/* Floating blur blob */}
              <div className="absolute w-48 h-48 bg-[#00FA9A]/15 rounded-full filter blur-2xl -bottom-10 -right-10 animate-pulse" />
              <div className="absolute w-32 h-32 bg-[#4DFFB8]/10 rounded-full filter blur-xl -top-10 -left-10" />

              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent px-8 text-center font-sans tracking-wide z-10">
                {title}
              </span>
            </div>
          )}
        </div>

        {/* Project Details */}
        <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E8FFF5] text-emerald-800 border border-emerald-100/30 font-sans tracking-wider"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight group-hover:text-emerald-950 transition-colors">
            {title}
          </h3>

          {/* Description */}
          <p className="text-slate-500 text-base leading-relaxed mb-8 font-sans">
            {description}
          </p>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-4 mt-auto">
            {github && github !== "https://github.com/..." && (
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-50 hover:border-slate-300 transition-all font-sans text-sm font-semibold shadow-sm"
              >
                <GithubIcon size={18} />
                <span>Source Code</span>
              </motion.a>
            )}
            
            {live && (
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00FA9A] text-slate-900 hover:bg-[#4DFFB8] transition-colors font-sans text-sm font-bold shadow-sm"
              >
                <ExternalLink size={18} />
                <span>Live Demo</span>
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

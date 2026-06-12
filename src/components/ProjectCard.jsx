import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

// Custom Github Icon because Lucide v1+ has deprecated brand icons
const GithubIcon = ({ size = 16, ...props }) => (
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

export default function ProjectCard({ project }) {
  const { title, description, techStack, github, live } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="w-full border border-emerald-100/30 rounded-2xl bg-white p-5 shadow-sm hover:shadow-md hover:border-[#00FA9A]/40 transition-all duration-300 group flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
    >
      {/* Left Side: Title & Description */}
      <div className="flex-grow max-w-xl">
        <h4 className="text-lg font-bold text-slate-800 group-hover:text-emerald-950 transition-colors mb-1.5 font-sans tracking-tight">
          {title}
        </h4>
        <p className="text-slate-500 text-sm leading-relaxed font-sans">
          {description}
        </p>
      </div>

      {/* Right Side: Tech Tags & Direct Action Buttons */}
      <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-start sm:items-center md:items-start lg:items-center gap-4 shrink-0 w-full md:w-auto">
        
        {/* Tech Badges Stack */}
        <div className="flex flex-wrap gap-1.5 max-w-[260px]">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#E8FFF5] text-emerald-800 border border-emerald-100/20 font-sans tracking-wide"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Link Icons */}
        <div className="flex items-center gap-2 border-l border-slate-100 pl-4 md:border-l-0 md:pl-0 lg:border-l lg:pl-4">
          {github && github !== "https://github.com/..." && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="p-2 border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-xl transition-all cursor-pointer focus:outline-none"
              title="View Source Code"
            >
              <GithubIcon size={16} />
            </a>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 bg-[#00FA9A] text-slate-900 hover:bg-[#4DFFB8] font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer focus:outline-none"
              title="Visit Live Site"
            >
              <ExternalLink size={14} />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

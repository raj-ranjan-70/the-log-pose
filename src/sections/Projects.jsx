import { useState, memo } from "react";
import { Search } from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import SkeletonLoader from "../components/SkeletonLoader";
import ErrorComponent from "../components/ErrorComponent";

const Projects = memo(function Projects({ projects = [], loading = true, error = null, onRetry }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState(null);
  const [sortBy, setSortBy] = useState("newest");

  // Dynamically extract all unique technologies from projects
  const uniqueTechs = Array.from(
    new Set(projects.flatMap((p) => p.techStack || []))
  );

  // Dynamic categorizer function ("Islands")
  const getCategory = (p) => {
    const stack = (p.techStack || []).map((t) => t.toLowerCase());
    if (
      stack.includes("next.js") ||
      stack.includes("laravel") ||
      stack.includes("node.js") ||
      stack.includes("mongodb") ||
      stack.includes("express") ||
      stack.includes("firebase")
    ) {
      return "Full-Stack Islands";
    }
    if (
      stack.includes("react") ||
      stack.includes("tailwind css") ||
      stack.includes("css") ||
      stack.includes("javascript") ||
      stack.includes("html")
    ) {
      return "Frontend Islands";
    }
    return "APIs & Utility Islands";
  };

  // Live filter and sort sequence
  const filteredProjects = projects
    .filter((p) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query);

      const matchesTech = selectedTech
        ? p.techStack.includes(selectedTech)
        : true;

      return matchesSearch && matchesTech;
    })
    .sort((a, b) => {
      if (sortBy === "alphabetical") {
        return a.title.localeCompare(b.title);
      }
      return b.id - a.id; // Newest First sorts by id desc
    });

  // Group items by categorizations
  const groups = {
    "Full-Stack Islands": [],
    "Frontend Islands": [],
    "APIs & Utility Islands": [],
  };

  filteredProjects.forEach((p) => {
    const cat = getCategory(p);
    if (groups[cat]) {
      groups[cat].push(p);
    } else {
      groups["APIs & Utility Islands"].push(p);
    }
  });

  return (
    <section id="projects" className="w-full py-12 px-6 md:px-12 bg-transparent relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-14 text-center">
          <span className="text-xs font-bold tracking-widest text-slate-400 uppercase font-sans">
            Project Directory
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-2 font-sans tracking-tight">
            Navigation Logbook
          </h2>
          <div className="h-1 w-16 bg-[#00FA9A] mt-4 rounded-full mx-auto" />
          <p className="text-slate-500 mt-4 text-sm font-sans max-w-md mx-auto">
            Browse through full-stack web applications, frontend layouts, and back-end integration modules.
          </p>
        </div>

        {/* Dynamic Project States */}
        {loading ? (
          <div className="space-y-12">
            <SkeletonLoader />
            <SkeletonLoader />
          </div>
        ) : error ? (
          <div className="py-12">
            <ErrorComponent message={error} onRetry={onRetry} />
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            
            {/* Control Panel (Search, Tech Badges, Sort) */}
            <div className="p-6 border border-emerald-100/10 rounded-3xl bg-white shadow-sm flex flex-col gap-6">
              
              {/* Search Bar & Sort Dropdown */}
              <div className="flex flex-col md:flex-row gap-4 items-stretch">
                
                {/* Search field */}
                <div className="relative flex-grow">
                  <Search
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none"
                    size={18}
                  />
                  <input
                    type="text"
                    placeholder="Search projects by title or keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200/80 rounded-2xl text-sm font-sans focus:outline-none focus:border-[#00FA9A]/60 focus:bg-white transition-all shadow-inner cursor-text"
                  />
                </div>

                {/* Sort selector */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-sans">
                    Sort:
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-3 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs font-bold text-slate-700 tracking-wide font-sans cursor-pointer focus:outline-none focus:border-[#00FA9A]/60 shadow-sm"
                  >
                    <option value="newest">Newest First</option>
                    <option value="alphabetical">Alphabetical</option>
                  </select>
                </div>
              </div>

              {/* Tech Stack Toggles */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans">
                  Quick Filter by Tech:
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedTech(null)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold font-sans tracking-wide cursor-pointer transition-all border ${
                      !selectedTech
                        ? "bg-[#00FA9A] text-slate-900 border-[#00FA9A] shadow-sm"
                        : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    All Tech
                  </button>
                  {uniqueTechs.map((tech) => (
                    <button
                      key={tech}
                      onClick={() => setSelectedTech(selectedTech === tech ? null : tech)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold font-sans tracking-wide cursor-pointer transition-all border ${
                        selectedTech === tech
                          ? "bg-[#00FA9A] text-slate-900 border-[#00FA9A] shadow-sm"
                          : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Split layout (Index Sidebar + Dynamic Listings) */}
            <div className="flex flex-col lg:flex-row gap-10 items-start mt-6">
              
              {/* Category Sticky index (Left Column) */}
              <aside className="w-full lg:w-1/4 sticky top-28 z-10 bg-transparent hidden lg:block select-none">
                <div className="p-5 border border-emerald-100/20 rounded-2xl bg-white/95 shadow-sm flex flex-col gap-2">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-2 border-b border-slate-100 pb-1.5">
                    Islands Index
                  </span>
                  {Object.entries(groups).map(([cat, items]) => {
                    if (items.length === 0) return null;
                    const targetId = cat.toLowerCase().replace(/[^a-z0-9]/g, "-");
                    return (
                      <button
                        key={cat}
                        onClick={() => {
                          const el = document.getElementById(targetId);
                          if (el) {
                            el.scrollIntoView({ behavior: "smooth", block: "center" });
                          }
                        }}
                        className="text-left py-1.5 text-xs font-bold text-slate-500 hover:text-[#00FA9A] transition-colors cursor-pointer block border-l-2 border-slate-200/60 hover:border-[#00FA9A] pl-4 -ml-[2px]"
                      >
                        {cat.replace(" Islands", "")}{" "}
                        <span className="text-[10px] text-slate-400 font-normal">
                          ({items.length})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Mobile Category Horizontal index */}
              <div className="w-full overflow-x-auto pb-2 flex gap-2.5 lg:hidden select-none scrollbar-none">
                {Object.entries(groups).map(([cat, items]) => {
                  if (items.length === 0) return null;
                  const targetId = cat.toLowerCase().replace(/[^a-z0-9]/g, "-");
                  return (
                    <button
                      key={cat}
                      onClick={() => {
                        const el = document.getElementById(targetId);
                        if (el) {
                          el.scrollIntoView({ behavior: "smooth", block: "center" });
                        }
                      }}
                      className="px-3.5 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer shrink-0 shadow-sm"
                    >
                      {cat.replace(" Islands", "")} ({items.length})
                    </button>
                  );
                })}
              </div>

              {/* Directory rows (Right Column) */}
              <div className="w-full lg:w-3/4 flex flex-col gap-10">
                {filteredProjects.length === 0 ? (
                  <div className="text-center py-16 border border-dashed border-slate-200 rounded-3xl bg-white p-8">
                    <p className="text-slate-400 font-sans text-sm">
                      No islands found matching those coordinates.
                    </p>
                  </div>
                ) : (
                  Object.entries(groups).map(([cat, items]) => {
                    if (items.length === 0) return null;
                    const targetId = cat.toLowerCase().replace(/[^a-z0-9]/g, "-");
                    return (
                      <div key={cat} id={targetId} className="flex flex-col gap-4 scroll-mt-28">
                        {/* Group Header */}
                        <div className="border-b border-slate-100 pb-2.5 flex items-center justify-between">
                          <h3 className="text-sm font-bold text-slate-800 font-sans tracking-tight uppercase">
                            {cat}
                          </h3>
                          <span className="text-[10px] font-bold text-emerald-800 bg-[#E8FFF5] px-2.5 py-0.5 rounded-full border border-emerald-100/20">
                            {items.length} {items.length === 1 ? "project" : "projects"}
                          </span>
                        </div>

                        {/* List cards */}
                        <div className="flex flex-col gap-4">
                          {items.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                          ))}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
              
            </div>
            
          </div>
        )}
      </div>
    </section>
  );
});

export default Projects;

import { useState, useEffect } from "react";
import { fetchProjects } from "../services/projectService";
import ProjectCard from "../components/ProjectCard";
import SkeletonLoader from "../components/SkeletonLoader";
import ErrorComponent from "../components/ErrorComponent";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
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

  return (
    <section id="projects" className="w-full py-24 px-6 md:px-12 bg-slate-50/30 relative">
      {/* Decorative vertical line in background */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-slate-100/50 hidden lg:block -translate-x-1/2 z-0" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 text-center">
          <span className="text-xs font-bold tracking-widest text-slate-400 uppercase font-sans">
            Case Studies
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-2 font-sans tracking-tight">
            Featured Projects
          </h2>
          <div className="h-1 w-16 bg-[#00FA9A] mt-4 rounded-full mx-auto" />
          <p className="text-slate-500 mt-4 text-sm font-sans max-w-md mx-auto">
            A selection of web applications and software engineering works.
          </p>
        </div>

        {/* Dynamic Showcase List */}
        {loading ? (
          <div className="space-y-12">
            <SkeletonLoader />
            <SkeletonLoader />
          </div>
        ) : error ? (
          <div className="py-12">
            <ErrorComponent message={error} onRetry={handleRetry} />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-slate-200 rounded-3xl bg-white p-8">
            <p className="text-slate-400 font-sans">No projects found. Check back later!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id || index}
                project={project}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

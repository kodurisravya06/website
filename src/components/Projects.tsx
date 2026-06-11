import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { ExternalLink, Github, X, Sparkles, Code, CheckCircle, Target, ArrowRight } from "lucide-react";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative py-32 bg-[#05010f] overflow-hidden px-6 md:px-12"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/4 w-[40vw] h-[40vw] bg-purple-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vw] bg-blue-500/[0.03] rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="relative max-w-7xl mx-auto z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-cyan-400">
            AUTONOMOUS_PRODUCTS // PRODUCTION_REGISTRY
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-spotlight">
            RESEARCH PROJECTS
          </h2>
          <div className="w-20 h-[1px] bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto" />
          <p className="text-xs text-gray-500 tracking-wider">
            Deep-learning diagnostics engines, retail automated checkouts, and hypertensive remote caretakers.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group cursor-pointer rounded-3xl bg-white/[0.01] border border-white/5 hover:border-purple-500/20 hover:bg-white/[0.03] overflow-hidden shadow-2xl transition-all duration-300"
              onClick={() => setSelectedProject(project)}
            >
              {/* Product preview card image holder with visual zoom */}
              <div className="relative h-48 w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#05010f] via-[#05010f]/40 to-transparent z-10" />
                <img
                  src={project.previewUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 grayscale-[20%] group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                
                {/* Micro tech label */}
                <div className="absolute top-4 left-4 bg-[#03000a]/80 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[9px] font-mono tracking-widest text-cyan-400 z-20">
                  {project.category}
                </div>
              </div>

              {/* Product Info Block */}
              <div className="p-6 md:p-8 space-y-4">
                <span className="text-[10px] font-mono text-[#a855f7] tracking-widest">
                  ROLE // {project.role.toUpperCase()}
                </span>
                
                <h3 className="text-lg font-display text-white font-bold group-hover:text-purple-300 transition-colors duration-200">
                  {project.title}
                </h3>
                
                <p className="text-xs text-gray-400 font-light line-clamp-3">
                  {project.description}
                </p>

                {/* Technical tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.slice(0, 3).map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="text-[9px] font-mono tracking-wider text-gray-500 bg-white/5 px-2 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="text-[9px] font-mono text-cyan-400 px-2 py-0.5">
                      +{project.technologies.length - 3} MORE
                    </span>
                  )}
                </div>

                {/* More Details chevron row */}
                <div className="pt-2 flex items-center justify-between text-xs font-mono text-cyan-400 group-hover:text-purple-300 transition-colors">
                  <span>DISSOLVE DATA_REG</span>
                  <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Modern Pop-up Details Modal (Marvel/Tesla luxury overlays) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#020006]/95 backdrop-blur-lg z-50 flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          >
            {/* Modal Glass panel wrapper */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative w-full max-w-4xl rounded-3xl bg-[#090516] border border-white/10 shadow-2xl shadow-purple-500/10 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Header image banner */}
              <div className="relative h-48 md:h-64 w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-[#090516] via-[#090516]/50 to-transparent z-10" />
                <img
                  src={selectedProject.previewUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover filter brightness-90"
                  referrerPolicy="no-referrer"
                />

                {/* Close Button overlay */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 hover:border-white/30 text-white z-20 hover:scale-105 transition-all duration-200"
                >
                  <X className="w-5 h-5 text-gray-300" />
                </button>

                {/* Modal Title and Categories */}
                <div className="absolute bottom-6 left-6 md:left-10 z-20 space-y-1.5 text-left">
                  <span className="text-[10px] font-mono tracking-widest text-[#a855f7] bg-purple-500/20 px-3 py-1 rounded-full border border-purple-500/30">
                    {selectedProject.category.toUpperCase()}
                  </span>
                  <h3 className="text-xl md:text-3.5xl font-display font-medium text-white tracking-wide">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Informational detailed split panel */}
              <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 max-h-[50vh] overflow-y-auto md:max-h-none">
                
                {/* Desc and highlights column */}
                <div className="md:col-span-7 space-y-6 text-left">
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono tracking-widest text-cyan-400 uppercase flex items-center space-x-1.5">
                      <Target className="w-3.5 h-3.5" />
                      <span>Conceptual Description</span>
                    </h4>
                    <p className="text-sm text-gray-300 font-light leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-mono tracking-widest text-purple-400 uppercase flex items-center space-x-1.5">
                      <Code className="w-3.5 h-3.5" />
                      <span>Engineering Milestones</span>
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProject.highlights.map((highlight, highIdx) => (
                        <li key={highIdx} className="flex items-start space-x-2 text-xs text-gray-400">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Specifications and links column */}
                <div className="md:col-span-5 space-y-6 text-left p-5 md:p-6 rounded-2xl bg-white/[0.01] border border-white/5 h-fit">
                  
                  {/* Meta items */}
                  <div className="space-y-4 text-xs font-mono">
                    <div>
                      <span className="text-gray-500 block text-[9px] tracking-widest">ASSIGNED_ROLE //</span>
                      <span className="text-gray-200 block text-xs tracking-wider">{selectedProject.role}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-[9px] tracking-widest">TECH_STACK //</span>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {selectedProject.technologies.map((tech, techIdx) => (
                          <span key={techIdx} className="text-[10px] text-[#9381ff] bg-purple-500/10 px-2 py-0.5 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-[1px] bg-white/10" />

                  {/* Operational Links */}
                  <div className="flex flex-col gap-2.5">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center space-x-2 w-full p-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-xs font-mono tracking-widest text-white transition-all duration-300 shadow-md hover:-translate-y-0.5"
                    >
                      <Github className="w-4 h-4" />
                      <span>GITHUB REPO</span>
                    </a>
                    
                    <button
                      onClick={() => alert(`This codebase runs in a secure sandbox. Feel free to contact Sravya at kodurisravya06@gmail.com to request access to live builds or prototype hardware demonstrations.`)}
                      className="flex items-center justify-center space-x-2 w-full p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono tracking-widest text-gray-300 hover:text-white transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <ExternalLink className="w-4 h-4 text-cyan-400" />
                      <span>VIRTUAL SCREEN DEMO</span>
                    </button>
                  </div>

                </div>

              </div>
              
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

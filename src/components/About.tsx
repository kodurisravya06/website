import { motion } from "motion/react";
import { TIMELINE } from "../data";
import { BookOpen, GraduationCap, Trophy, Sparkles, Code, Brain } from "lucide-react";

export default function About() {
  // Map timeline models to appropriate Lucide icons
  const getIcon = (type: string) => {
    switch (type) {
      case "academic":
        return <GraduationCap className="w-5 h-5 text-blue-400" />;
      case "hackathon":
        return <Brain className="w-5 h-5 text-pink-400" />;
      case "achievement":
        return <Trophy className="w-5 h-5 text-yellow-400" />;
      default:
        return <Code className="w-5 h-5 text-purple-400" />;
    }
  };

  const statGroup = [
    { title: "HACKERRANK DSA", val: "5-STARS", icon: <Trophy className="text-yellow-400 w-5 h-5" />, label: "DSA Specialist" },
    { title: "PROJECT HONOR", val: "2ND PRIZE", icon: <Sparkles className="text-pink-400 w-5 h-5" />, label: "Smart Cart system" },
    { title: "COMPETITIONS", val: "SIH-TEAM", icon: <Brain className="text-purple-400 w-5 h-5" />, label: "SIH National Selection" },
    { title: "GRAD TARGET", val: "CLASS 2028", icon: <BookOpen className="text-cyan-400 w-5 h-5" />, label: "MREC CSE undergraduate" }
  ];

  return (
    <section
      id="story"
      className="relative py-32 bg-[#05010f] overflow-hidden px-6 md:px-12"
    >
      {/* Background visual graphics */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-blue-500/20 rounded-full blur-[80px] pointer-events-none" />
      </div>

      <div className="relative max-w-7xl mx-auto z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            className="text-xs font-mono tracking-[0.25em] text-cyan-400"
          >
            SYS_PROFILE_CHRONICLES
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-display font-medium text-spotlight"
          >
            THE STORYLINE
          </motion.h2>
          <div className="w-20 h-[1px] bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto" />
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Personal Narrative & Live Counters */}
          <div className="lg:col-span-5 flex flex-col space-y-12">
            
            <div className="space-y-6">
              <h3 className="text-lg font-display text-white tracking-widest font-bold">
                ENGINEERING SECURE SOLUTIONS
              </h3>
              <p className="text-gray-400 font-light leading-relaxed">
                I am <strong className="text-white">Koduri Sravya Sri</strong>, an undergraduate in Artificial Intelligence and Machine Learning at MREC. For me, AI is not just a tool—it represents a gateway to architect functional, autonomous pipelines.
              </p>
              <p className="text-gray-400 font-light leading-relaxed">
                By mastering core computer science structures and solving hundreds of algorithms, I train my mind to handle complexity. My active selection for the national <strong className="text-white">Smart India Hackathon (SIH)</strong> college round and team achievements solidify my path in full-scale deployment systems.
              </p>
            </div>

            {/* Counters Grid with Glassmorphic design (Tesla/Awwwards look) */}
            <div className="grid grid-cols-2 gap-4">
              {statGroup.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md hover:border-purple-500/20 hover:bg-white/[0.04] transition-all duration-300 shadow-xl group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[9px] font-mono tracking-widest text-[#9381ff]">
                      {stat.title}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-300">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xl font-display font-bold text-white tracking-tight">
                      {stat.val}
                    </div>
                    <div className="text-[10px] font-sans text-gray-400 font-light truncate">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

          {/* Right Column: Interactive Movie-Style Chronological Timeline */}
          <div className="lg:col-span-7 flex flex-col">
            <h3 className="text-sm font-mono text-cyan-400 tracking-[0.2em] mb-12 flex items-center space-x-2">
              <span>EXPLORING SYSTEM MILESTONES // TIMELINE</span>
            </h3>

            <div className="relative pl-6 md:pl-10 border-l border-white/5 space-y-12">
              {TIMELINE.map((evt, idx) => (
                <motion.div
                  key={evt.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  {/* Timeline active node dot icon */}
                  <div className="absolute -left-[45px] md:-left-[61px] top-1.5 w-10 h-10 rounded-xl bg-[#09031a] border border-white/10 group-hover:border-purple-400/50 flex items-center justify-center shadow-lg transition-colors duration-300 z-10">
                    {getIcon(evt.type)}
                  </div>

                  {/* Glassmorphic milestone card */}
                  <div className="p-6 md:p-8 rounded-3xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-white/10 shadow-xl transition-all duration-300 flex flex-col space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[#a855f7] tracking-widest font-semibold bg-purple-500/10 px-2.5 py-1 rounded-full">
                        {evt.year}
                      </span>
                      <span className="text-[9px] font-mono tracking-widest text-cyan-400">
                        {evt.type.toUpperCase()}_STAGE
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-lg font-display text-white font-bold tracking-wide">
                        {evt.title}
                      </h4>
                      <p className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                        {evt.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-gray-300 font-light leading-relaxed">
                      {evt.description}
                    </p>

                    {evt.details && evt.details.length > 0 && (
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2 border-t border-white/[0.04]">
                        {evt.details.map((detail, detailsIdx) => (
                          <li
                            key={detailsIdx}
                            className="flex items-center space-x-2 text-[11px] text-gray-400 font-light"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/60 shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

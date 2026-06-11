import { useState } from "react";
import { motion } from "motion/react";
import { SKILL_CATEGORIES } from "../data";
import { Code2, BrainCircuit, Cpu, Terminal, Sparkles, CheckCircle2 } from "lucide-react";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  // Map icon strings to actual lucide elements
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "Code2":
        return <Code2 className="w-5 h-5 text-purple-400" />;
      case "BrainCircuit":
        return <BrainCircuit className="w-5 h-5 text-pink-400" />;
      case "Cpu":
        return <Cpu className="w-5 h-5 text-yellow-400" />;
      default:
        return <Terminal className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section
      id="skills"
      className="relative py-32 bg-[#020008] overflow-hidden px-6 md:px-12"
    >
      {/* Absolute background accent lights */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[30%] right-[10%] w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="relative max-w-7xl mx-auto z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-cyan-400">
            KNOWLEDGE_RESERVES // CORE_DIAGRAM
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-spotlight">
            SKILLS MATRIX
          </h2>
          <div className="w-20 h-[1px] bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto" />
          <p className="text-xs text-gray-500 tracking-wider">
            Interactive metrics analyzing algorithmic proficiency and engine architectures.
          </p>
        </div>

        {/* Categories Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-16">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(idx)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-xl border text-xs font-mono tracking-widest transition-all duration-300 ${
                activeCategory === idx
                  ? "bg-purple-600/20 border-purple-500/50 text-white shadow-lg shadow-purple-500/10"
                  : "bg-white/[0.01] border-white/5 text-gray-400 hover:text-white hover:border-white/10"
              }`}
            >
              {renderIcon(cat.icon)}
              <span>{cat.title.toUpperCase()}</span>
            </button>
          ))}
        </div>

        {/* Selected Skill Category details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Info overview text & micro highlights */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              layout
              key={activeCategory}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                  {renderIcon(SKILL_CATEGORIES[activeCategory].icon)}
                </div>
                <h3 className="text-xl font-display font-bold text-white tracking-wide uppercase">
                  {SKILL_CATEGORIES[activeCategory].title}
                </h3>
              </div>

              <div className="w-full h-[1px] bg-white/10" />

              <p className="text-sm text-gray-400 font-light leading-relaxed">
                Reflecting highly trained system principles. These categories are evaluated and updated during academic testing phases (MREC CSE Syllabus tracking 2024-2028).
              </p>

              {/* Bullet notes */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start space-x-2 text-xs text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Demonstrated through real testing structures & projects</span>
                </div>
                <div className="flex items-start space-x-2 text-xs text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Validated by college competition rankings and SIH criteria</span>
                </div>
                <div className="flex items-start space-x-2 text-xs text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Tested recursively in competitive environments against time gates</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Column 2: Interactive meter lists */}
          <div className="lg:col-span-7">
            <motion.div
              layout
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="p-8 md:p-10 rounded-3xl bg-white/[0.01] border border-white/5 backdrop-blur-md shadow-2xl relative overflow-hidden"
            >
              {/* Decorative top dot */}
              <div className="absolute top-4 right-4 flex items-center space-x-1 opacity-20">
                <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
                <span className="text-[8px] font-mono tracking-widest text-cyan-400">ANALYSIS_MODE_ACTIVE</span>
              </div>

              <div className="space-y-8">
                {SKILL_CATEGORIES[activeCategory].skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-3">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-gray-300 tracking-wider">
                        {skill.name}
                      </span>
                      <span className="text-[#a855f7] tracking-widest bg-purple-500/10 px-2 py-0.5 rounded">
                        {skill.level}% CAPABILITY
                      </span>
                    </div>

                    {/* Progress slider base */}
                    <div className="h-[3px] w-full bg-white/5 rounded-full overflow-hidden relative">
                      <div className="absolute top-0 left-0 h-full bg-transparent border-b border-purple-500 pointer-events-none" />
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}

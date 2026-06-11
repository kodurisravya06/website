import { motion } from "motion/react";
import { ACHIEVEMENTS } from "../data";
import { Trophy, Star, Award, Terminal, ShieldAlert } from "lucide-react";

export default function Achievements() {
  // Map badge strings to actual lucide icons
  const renderBadgeIcon = (icon: string) => {
    switch (icon) {
      case "trophy":
        return <Trophy className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform duration-300" />;
      case "star":
        return <Star className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform duration-300 fill-cyan-400/20" />;
      case "award":
        return <Award className="w-6 h-6 text-pink-400 group-hover:scale-110 transition-transform duration-300" />;
      default:
        return <Terminal className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform duration-300" />;
    }
  };

  return (
    <section
      id="awards"
      className="relative py-32 bg-[#020008] overflow-hidden px-6 md:px-12"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-[20%] right-[30%] w-96 h-96 bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-[10%] left-[20%] w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="relative max-w-7xl mx-auto z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-cyan-400">
            SYSTEM_CREDENTIALS // COMPETITIVE_HONOURS
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-spotlight">
            ACCOMPLISHMENTS
          </h2>
          <div className="w-20 h-[1px] bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto" />
          <p className="text-xs text-gray-500 tracking-wider">
            Elite ratings on global developer competitive indices and institutional awards.
          </p>
        </div>

        {/* Trophy Cards Grid (Apple/Awwwards luxury theme) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group p-6 md:p-8 rounded-3xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-purple-500/20 shadow-xl shadow-black/80 flex flex-col justify-between h-auto hover:scale-102 transition-all duration-300 relative overflow-hidden"
            >
              {/* Highlight vector spotlight background */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-purple-500/5 to-transparent blur-xl pointer-events-none" />

              <div className="space-y-6">
                
                {/* Badge layout with glowing container */}
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner group-hover:scale-105 group-hover:border-purple-500/30 transition-all duration-300">
                  {renderBadgeIcon(ach.badge)}
                </div>

                <div className="space-y-2 text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono tracking-widest text-[#a855f7]">
                      {ach.issuer.toUpperCase()}
                    </span>
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                      {ach.date}
                    </span>
                  </div>
                  
                  <h3 className="text-base font-display font-bold text-white tracking-wide group-hover:text-purple-300 transition-colors">
                    {ach.title}
                  </h3>
                </div>

                <p className="text-xs text-gray-400 font-light leading-relaxed text-left">
                  {ach.description}
                </p>

              </div>

              {/* Decorative base lines */}
              <div className="w-full h-[1px] bg-white/5 mt-8" />
              <div className="pt-3 flex justify-between items-center text-[9px] font-mono text-gray-500">
                <span>INDEX_REG // MATCHED</span>
                <span className="text-emerald-400">STATUS.CONFIRMED</span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

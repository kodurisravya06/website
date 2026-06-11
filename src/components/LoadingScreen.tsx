import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";

export default function LoadingScreen({ onFinish }: { onFinish: () => void, key?: string }) {
  const [percent, setPercent] = useState(0);
  const [statusText, setStatusText] = useState("INITIALIZING COGNITIVE INTERFACE...");

  useEffect(() => {
    const statuses = [
      "ESTABLISHING SECURE PROTOCOLS...",
      "LOADING NEURAL CLASSIFIERS...",
      "CALIBRATING HARDWARE GATES...",
      "SYNCHRONIZING AI AGENT BRAIN...",
      "SYSTEMS ONLINE. ACCESS GRANTED."
    ];

    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onFinish(), 800);
          return 100;
        }
        
        // Dynamic status text transitions
        const idx = Math.min(Math.floor((prev / 100) * statuses.length), statuses.length - 1);
        setStatusText(statuses[idx]);
        
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.8, ease: "easeInOut" } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#03000b] text-white overflow-hidden"
    >
      {/* Cinematic Abstract Background Lines */}
      <div className="absolute inset-0 opacity-15 overflow-hidden">
        <div className="absolute w-[200%] h-[200%] -top-[50%] -left-[50%] bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.12)_0%,rgba(0,0,0,0)_60%)] animate-pulse" />
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-purple-500/20 to-transparent" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-blue-500/20 to-transparent" />
      </div>

      <div className="relative flex flex-col items-center max-w-md px-6 text-center space-y-8 z-10">
        {/* Animated Brand Emblem */}
        <motion.div
          animate={{
            scale: [0.9, 1.05, 0.95, 1],
            rotate: [0, 5, -5, 0],
            borderColor: ["rgba(168,85,247,0.3)", "rgba(59,130,246,0.6)", "rgba(168,85,247,0.3)"]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center justify-center w-20 h-20 rounded-2xl border bg-black/60 shadow-2xl shadow-purple-500/10"
        >
          <Sparkles className="w-10 h-10 text-purple-400 animate-pulse" />
        </motion.div>

        {/* Narrative titles */}
        <div className="space-y-2">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl font-display font-medium tracking-widest text-spotlight"
          >
            KODURI SRAVYA SRI
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.4 }}
            className="text-xs font-mono tracking-[0.25em] text-cyan-400"
          >
            PORTFOLIO ENGINE V3.0
          </motion.p>
        </div>

        {/* Progress System */}
        <div className="w-64 space-y-3">
          <div className="flex justify-between text-[10px] font-mono tracking-wider text-purple-300">
            <span className="truncate max-w-[200px] text-left">{statusText}</span>
            <span>{Math.min(percent, 100)}%</span>
          </div>
          
          <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden relative">
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full"
              style={{ width: `${Math.min(percent, 100)}%` }}
            />
          </div>
        </div>

        {/* Dynamic technical subtitle overlay */}
        <div className="pt-8 opacity-25">
          <p className="text-[9px] font-mono tracking-widest">
            SECURE LINK // INTEL_CORE_ONLINE // COGNITIVE_STACK
          </p>
        </div>
      </div>
    </motion.div>
  );
}

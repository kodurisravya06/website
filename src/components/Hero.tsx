import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Terminal, ArrowRight, Download, Eye, Mail } from "lucide-react";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Custom typewriter effect sequences
  useEffect(() => {
    const roles = [
      "COMPUTER SCIENCE UNDERGRADUATE",
      "ARTIFICIAL INTELLIGENCE RESEARCHER",
      "MACHINE LEARNING ENGINEER",
      "DSA PROBLEM SOLVER"
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timer: NodeJS.Timeout;

    const type = () => {
      const currentRole = roles[roleIdx];
      if (!isDeleting) {
        setTypedText(currentRole.substring(0, charIdx + 1));
        charIdx++;
        if (charIdx === currentRole.length) {
          isDeleting = true;
          timer = setTimeout(type, 2000); // Wait on full role
          return;
        }
      } else {
        setTypedText(currentRole.substring(0, charIdx - 1));
        charIdx--;
        if (charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
        }
      }
      timer = setTimeout(type, isDeleting ? 40 : 100);
    };

    timer = setTimeout(type, 500);
    return () => clearTimeout(timer);
  }, []);

  // Soft mouse parallax effect for lights and frames
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 30, // Max 30px offset
        y: (e.clientY / window.innerHeight - 0.5) * 30
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Floating ambient particle generator arrays
  const particles = Array.from({ length: 18 });

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center bg-[#020008] overflow-hidden pt-24 px-6 md:px-12"
    >
      {/* Background Cinematic Gradients and Spotlights */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute -top-[10%] left-[20%] w-[50vw] h-[50vw] rounded-full bg-purple-600/10 blur-[120px] transition-transform duration-300 pointer-events-none"
          style={{ transform: `translate(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px)` }}
        />
        <div 
          className="absolute bottom-[20%] right-[10%] w-[45vw] h-[45vw] rounded-full bg-blue-600/10 blur-[140px] transition-transform duration-500 pointer-events-none"
          style={{ transform: `translate(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px)` }}
        />
        <div className="absolute inset-0 stars-overlay opacity-30" />
      </div>

      {/* Floating vector particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[2px] h-[2px] bg-purple-400 rounded-full opacity-60"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -120, 0],
              opacity: [0.1, 0.9, 0.1],
              scale: [0.8, 1.8, 0.8]
            }}
            transition={{
              duration: 8 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      {/* Hero Content Container */}
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center z-10 w-full py-12">
        
        {/* Left column: Text details (Apple/Tesla showcase style) */}
        <div className="lg:col-span-7 flex flex-col space-y-8 text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 w-fit"
          >
            <Terminal className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-[10px] font-mono tracking-widest text-purple-300">
              COGNITIVE LAB INGRESS PROTOCOL
            </span>
          </motion.div>

          <div className="space-y-4">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.2 }}
              className="text-xs md:text-sm font-mono tracking-[0.35em] text-cyan-400"
            >
              FUTURE ENVISIONED IN CODE
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl md:text-6.5xl font-display font-bold tracking-tight text-spotlight leading-[1.1]"
            >
              KODURI <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
                SRAVYA SRI
              </span>
            </motion.h1>

            {/* Typewriter text holder */}
            <div className="h-8 md:h-10 flex items-center">
              <span className="text-xs md:text-sm font-mono tracking-[0.2em] text-purple-300">
                {typedText}
              </span>
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.6, repeat: Infinity }}
                className="w-[2px] h-4 bg-cyan-400 ml-1 inline-block"
              />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-sm md:text-base text-gray-400 font-sans max-w-xl leading-relaxed font-light"
          >
            Specializing in Artificial Intelligence and Machine Learning. 
            Blending robust foundations of Algorithms, OOP architectures, and Data Structures to create responsive, predictive applications that solve real-world problems.
          </motion.p>

          {/* Animated Call-to-Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            {/* View Projects CTA */}
            <a
              href="#projects"
              className="relative px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-xs font-mono tracking-widest text-white flex items-center space-x-2 bg-size-200 shadow-lg shadow-purple-500/25 border border-purple-400/20 hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <span>EXPLORE SYSTEMS</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>

            {/* Download Resume Link with local file wrapper */}
            <a
              href="mailto:kodurisravya06@gmail.com?subject=Profile Enquiry&body=Hi Sravya,"
              className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-xs font-mono tracking-widest text-gray-300 hover:text-white flex items-center space-x-2 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4 text-pink-400" />
              <span>HIRE SRAVYA</span>
            </a>

            {/* Resume manual viewing details */}
            <a
              href="#story"
              className="px-6 py-3.5 rounded-xl text-xs font-mono tracking-widest text-gray-400 hover:text-cyan-400 flex items-center space-x-2 transition-colors duration-300"
            >
              <Eye className="w-4 h-4" />
              <span>VIEW DOSSIER</span>
            </a>
          </motion.div>
        </div>

        {/* Right column: Stellar Spotlight Avatar (Tesla/Apple style placeholder render) */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative group cursor-pointer"
            style={{
              transform: `translate(${mousePos.x * -0.2}px, ${mousePos.y * -0.2}px)`,
              perspective: "1000px"
            }}
          >
            {/* Dynamic Spotlight Ambient Rings behind */}
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-3xl blur-[40px] opacity-40 group-hover:opacity-75 transition-opacity duration-700 animate-pulse pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 via-transparent to-cyan-500/20 rounded-2xl border border-white/10 pointer-events-none z-10" />

            {/* Outer high-tech glass frame holding image */}
            <div className="relative w-72 h-80 md:w-80 md:h-[400px] rounded-2xl overflow-hidden bg-[#0d091a]/80 backdrop-blur-md border border-white/10 group-hover:border-purple-500/40 shadow-2xl transition-all duration-500 flex items-center justify-center">
              
              {/* Static Background Grid */}
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_95%,rgba(168,85,247,0.4)_95%),linear-gradient(90deg,rgba(18,16,16,0)_95%,rgba(168,85,247,0.4)_95%)] bg-[size:16px_16px] pointer-events-none" />

              {/* Real SRAVYA Image element with custom cinematic overlays */}
              <img
                src="/sravya_profile.png"
                alt="Koduri Sravya Sri Profile"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none filter brightness-95"
                referrerPolicy="no-referrer"
              />

              {/* Glowing vector border scanline overlay */}
              <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-transparent via-cyan-400 to-transparent group-hover:animate-[float_2s_infinite]" />
              <div className="absolute left-0 right-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400 to-transparent group-hover:animate-[float_2s_infinite_delay]" />

              {/* High precision coordinate text layers */}
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded border border-white/5 font-mono text-[9px] text-cyan-400/90 z-20">
                <span>0x5f // SIH_TEAM_SELECTED</span>
              </div>
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded border border-white/5 font-mono text-[9px] text-pink-400/90 z-20">
                <span>H_RANK: 5_STAR_DSA</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Elegant scroll pointer */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50 hover:opacity-100 transition-opacity z-10">
        <span className="text-[9px] font-mono tracking-[0.25em] text-gray-500">
          SCROLL_DOWN
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border-2 border-gray-500 flex justify-center pt-1"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
        </motion.div>
      </div>
    </section>
  );
}

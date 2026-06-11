import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import ChatAssistant from "./components/ChatAssistant";
import { ChevronUp, Eye, Sparkles } from "lucide-react";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [visitorCount, setVisitorCount] = useState(1450);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorHovered, setCursorHovered] = useState(false);

  // 1. Fetch & increment visitor telemetry data on client load
  useEffect(() => {
    const triggerVisitorIncrement = async () => {
      try {
        const res = await fetch("/api/visitor-count/increment", { method: "POST" });
        const data = await res.json();
        if (typeof data.count === "number") {
          setVisitorCount(data.count);
        }
      } catch (err) {
        console.error("Failed to update visitor counter:", err);
      }
    };
    triggerVisitorIncrement();
  }, []);

  // 2. Add scroll trackers for back-to-top button toggling
  useEffect(() => {
    const checkScrollDepth = () => {
      setScrolled(window.scrollY > 400);
    };
    window.addEventListener("scroll", checkScrollDepth);
    return () => window.removeEventListener("scroll", checkScrollDepth);
  }, []);

  // 3. Optional ambient mouse follower coordinates (Apple/Tesla interactive presentation)
  useEffect(() => {
    const handleMouseTracker = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleHoverState = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest("a, button, [onclick], input, textarea");
      setCursorHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", handleMouseTracker);
    window.addEventListener("mouseover", handleHoverState);
    return () => {
      window.removeEventListener("mousemove", handleMouseTracker);
      window.removeEventListener("mouseover", handleHoverState);
    };
  }, []);

  const triggerScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-[#03000b] text-gray-100 overflow-x-hidden selection:bg-purple-600/30 selection:text-white">
      
      {/* 1. Cinematic Initial Load Sequence */}
      <AnimatePresence>
        {loading && (
          <LoadingScreen key="loader" onFinish={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main page details rendered only once loader releases */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="relative z-10"
        >
          {/* Custom Ambient Mouse Follower Orb (Can be hidden on touch / handheld viewports) */}
          <div 
            style={{ 
              left: `${mousePosition.x}px`, 
              top: `${mousePosition.y}px`,
              transform: "translate(-50%, -50%)" 
            }}
            className={`hidden md:block fixed pointer-events-none z-50 rounded-full transition-all duration-150 ease-out ${
              cursorHovered 
                ? "w-10 h-10 bg-cyan-400/10 border border-cyan-400/30 shadow-lg shadow-cyan-400/10 scale-125" 
                : "w-5 h-5 bg-purple-500/10 border border-purple-500/20 scale-100"
            }`}
          />

          {/* Interactive Particle streaks drifting downwards */}
          <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
            <div className="absolute top-10 left-[15%] w-[1px] h-32 bg-gradient-to-b from-purple-500 to-transparent animate-[floatStreak_12s_infinite_ease-in-out]" />
            <div className="absolute top-48 right-[10%] w-[1px] h-40 bg-gradient-to-b from-blue-500 to-transparent animate-[floatStreak_15s_infinite_ease-in-out_delay-2s]" />
            <div className="absolute top-1/2 left-[40%] w-[1px] h-28 bg-gradient-to-b from-cyan-500 to-transparent animate-[floatStreak_10s_infinite_ease-in-out_delay-4s]" />
          </div>

          {/* 2. Floating Navbar */}
          <Navbar visitorCount={visitorCount} />

          {/* 3. Main sections */}
          <main className="relative">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Achievements />
            <Contact />
          </main>

          {/* 4. AI Chat Assistant Widget Bubble Overlay */}
          <ChatAssistant />

          {/* 5. Back To Top Button */}
          <AnimatePresence>
            {scrolled && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 15 }}
                onClick={triggerScrollTop}
                className="fixed bottom-6 left-6 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/30 text-gray-300 hover:text-white transition-all duration-300 shadow-2xl z-40 cursor-pointer group"
                title="Return to summit"
              >
                <ChevronUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Premium Footer layout */}
          <footer className="py-12 bg-[#020006] border-t border-white/5 relative overflow-hidden text-center text-xs font-mono text-gray-500">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center space-x-1.5 justify-center">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span className="text-gray-400 tracking-wider">KODURI SRAVYA SRI // PORTFOLIO 2026</span>
              </div>
              
              <div className="tracking-widest opacity-60">
                <span>COMPILED VIA CUSTOM COGNITIVE NETWORKS</span>
              </div>

              <div>
                <span className="text-gray-500">MREC CSE UNDERGRADUATE // HYDERABAD, INDIA</span>
              </div>
            </div>
          </footer>

        </motion.div>
      )}
    </div>
  );
}

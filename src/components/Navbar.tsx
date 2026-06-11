import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Menu, X, Sparkles, Activity } from "lucide-react";

interface NavbarProps {
  visitorCount: number;
}

export default function Navbar({ visitorCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 55);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "HOME", href: "#home" },
    { label: "STORY", href: "#story" },
    { label: "SKILLS", href: "#skills" },
    { label: "PROJECTS", href: "#projects" },
    { label: "AWARDS", href: "#awards" },
    { label: "CONTACT", href: "#contact" }
  ];

  return (
    <>
      {/* Absolute top fine progress tracker */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 z-50 origin-left"
        style={{ scaleX }}
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-[#03000a]/80 backdrop-blur-xl border-b border-purple-500/10 shadow-2xl shadow-purple-950/20"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo with interactive sparkles */}
          <a href="#home" className="flex items-center space-x-2 group">
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-all duration-300">
              <Sparkles className="w-4 h-4 text-white" />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-purple-600 to-blue-600 blur opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-display font-bold tracking-widest text-spotlight">
                K. SRAVYA SRI
              </span>
              <span className="text-[9px] font-mono tracking-wider text-purple-400 group-hover:text-cyan-400 transition-colors duration-300">
                AI / ML SPECIALIST
              </span>
            </div>
          </a>

          {/* Desktop navigation items */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex space-x-8 text-xs font-mono tracking-widest text-gray-400">
              {menuItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="relative py-2 hover:text-white transition-all duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-purple-400 hover:after:w-full after:transition-all after:duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Live digital counter tracker */}
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 shadow-inner">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </div>
              <span className="text-[10px] font-mono tracking-widest text-emerald-400/90 flex items-center space-x-1">
                <Activity className="w-2.5 h-2.5 animate-pulse" />
                <span>INDEX_VIST: {visitorCount}</span>
              </span>
            </div>
          </div>

          {/* Handheld menu toggles */}
          <div className="flex md:hidden items-center space-x-4">
            <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/5">
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              <span className="text-[9px] font-mono tracking-wider text-emerald-400">
                VIST: {visitorCount}
              </span>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-300 hover:text-white focus:outline-none transition-colors duration-200"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Handheld navigation drawer */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? "auto" : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="md:hidden overflow-hidden bg-[#03000a]/95 backdrop-blur-xl border-b border-purple-500/10 px-6 py-4"
        >
          <ul className="flex flex-col space-y-4 text-xs font-mono tracking-widest text-gray-400 pb-4">
            {menuItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-2 hover:text-white transition-colors duration-200"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </nav>
    </>
  );
}

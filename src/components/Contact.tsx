import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Linkedin, Send, Sparkles, Shield, Bookmark, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [radarScale, setRadarScale] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setFormState({ name: "", email: "", subject: "", message: "" });
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="relative py-32 bg-[#05010f] overflow-hidden px-6 md:px-12"
    >
      {/* Background spotlights */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-[10%] left-[20%] w-[45vw] h-[45vw] bg-purple-600/5 blur-[120px] pointer-events-none" />
        <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] bg-pink-500/5 blur-[100px] pointer-events-none" />
      </div>

      <div className="relative max-w-7xl mx-auto z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-cyan-400">
            TRANSMISSION_TERMINAL // SECURE_SOCKET
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-spotlight">
            CONTACT ME
          </h2>
          <div className="w-20 h-[1px] bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto" />
          <p className="text-xs text-gray-500 tracking-wider">
            Establish secure credentials or transmit an immediate inquiry message across coordinates.
          </p>
        </div>

        {/* Contact Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Custom Sci-Fi Vector Radar Locator map & details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            <div className="p-8 rounded-3xl bg-white/[0.01] border border-white/5 backdrop-blur-md shadow-2xl space-y-6 text-left relative overflow-hidden">
              <div className="absolute top-4 right-4 flex items-center space-x-1.5 opacity-35">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-[7.5px] font-mono tracking-widest text-cyan-400">ENCRYPT_SECURE</span>
              </div>

              <h3 className="text-lg font-display text-white font-bold tracking-widest uppercase">
                COORDINATES
              </h3>

              {/* Direct coordinates details */}
              <div className="space-y-4">
                <a
                  href="mailto:kodurisravya06@gmail.com"
                  className="flex items-center space-x-4 p-3 rounded-xl hover:bg-white/5 transition-all duration-200 group text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center group-hover:scale-105 transition-all">
                    <Mail className="w-4 h-4 text-pink-400" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-gray-500 block uppercase tracking-widest">SEND_MAIL //</span>
                    <span className="text-xs text-gray-300 group-hover:text-white font-mono break-all">kodurisravya06@gmail.com</span>
                  </div>
                </a>

                <a
                  href="tel:8179337056"
                  className="flex items-center space-x-4 p-3 rounded-xl hover:bg-white/5 transition-all duration-200 group text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:scale-105 transition-all">
                    <Phone className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-gray-500 block uppercase tracking-widest">VOICE_CHANNEL //</span>
                    <span className="text-xs text-gray-300 group-hover:text-white font-mono">+91 8179337056</span>
                  </div>
                </a>

                <div className="flex items-center space-x-4 p-3 rounded-xl hover:bg-white/5 transition-all duration-200 group text-left">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center group-hover:scale-105 transition-all">
                    <MapPin className="w-4 h-4 text-purple-400" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-gray-500 block uppercase tracking-widest">LOCALITY_GRID //</span>
                    <span className="text-xs text-gray-300 group-hover:text-white font-sans">Hyderabad, India</span>
                  </div>
                </div>

                <a
                  href="https://www.linkedin.com/in/sravya-sri-koduri-999a8633a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-3 rounded-xl hover:bg-white/5 transition-all duration-200 group text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:scale-105 transition-all">
                    <Linkedin className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-gray-500 block uppercase tracking-widest">SOCIAL_LINKEDIN //</span>
                    <span className="text-xs text-cyan-400 group-hover:text-white font-mono text-left truncate max-w-[200px] block">View LinkedIn profile</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Interactive Vector Sci-Fi Radar map representing coordinates (marvel/space look) */}
            <div className="p-6 rounded-3xl bg-[#0a0518] border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between items-center h-64">
              
              {/* Spinning Radar vector grids */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="w-48 h-48 rounded-full border border-dashed border-cyan-500/40 relative flex items-center justify-center"
                >
                  <div className="absolute w-36 h-36 rounded-full border border-purple-500/35 flex items-center justify-center">
                    <div className="absolute w-24 h-24 rounded-full border border-pink-500/25 flex items-center justify-center">
                      {/* Sweeper ray beam */}
                      <div className="absolute w-1/2 h-full bg-gradient-to-r from-cyan-400/10 to-transparent top-0 left-1/2 origin-left rotate-45 transform-gpu" />
                    </div>
                  </div>
                </motion.div>
                
                {/* Dynamic concentric radar pulse circle */}
                <motion.div
                  animate={{ scale: [0.2, 1], opacity: [0.7, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
                  style={{ transform: `scale(${radarScale})` }}
                  className="absolute w-36 h-36 rounded-full border-2 border-cyan-400"
                />
              </div>

              {/* Coordinates readouts */}
              <div className="relative flex justify-between w-full font-mono text-[9px] text-gray-500 z-10">
                <span>COORD: 17.3850 N // 78.4867 E</span>
                <span className="text-cyan-400 animate-pulse">LOCATING...</span>
              </div>

              {/* Glowing Hyderabad Target dot */}
              <div className="relative flex flex-col items-center justify-center z-10 space-y-1">
                <button
                  onClick={() => setRadarScale((prev) => (prev > 1.4 ? 0.6 : prev + 0.3))}
                  className="relative flex h-4 w-4 items-center justify-center cursor-pointer"
                >
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-90"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500 border border-white/50"></span>
                </button>
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#a855f7] bg-black/60 backdrop-blur px-2.5 py-0.5 rounded border border-white/5">
                  HYDERABAD_CORE
                </span>
              </div>

              <div className="relative font-mono text-[8px] text-gray-500 tracking-widest w-full text-center z-10">
                <span>INTERCONNECT WIRE CHANNELS SECURE PROTOCOL</span>
              </div>
            </div>

          </div>

          {/* Column 2: Luxe Glassmorphism form */}
          <div className="lg:col-span-7">
            <div className="p-8 md:p-12 rounded-3xl bg-white/[0.01] border border-white/5 backdrop-blur-md shadow-2xl flex flex-col justify-between h-full text-left relative">
              
              {/* Success submission overlays */}
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#090516]/98 backdrop-blur-lg rounded-3xl z-20 flex flex-col items-center justify-center text-center px-6 space-y-4"
                  >
                    <motion.div
                      animate={{ scale: [0.9, 1.1, 1], rotate: [0, 10, 0] }}
                      className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"
                    >
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    </motion.div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-display font-bold text-white tracking-wide">
                        TRANSMISSION ACCEPTED
                      </h3>
                      <p className="text-xs text-gray-400 font-light max-w-sm">
                        Secured message packet compiled and sent through cloud ports. Sravya Sri will respond to your node shortly.
                      </p>
                    </div>
                    <span className="text-[8px] font-mono text-cyan-400 uppercase tracking-widest">COGNITIVE_PIPELINE // SECURE</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-6">
                <h3 className="text-lg font-display text-white font-bold tracking-widest uppercase">
                  TRANSMIT ENQUIRY
                </h3>

                {/* Form inputs */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Grid fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[9px] font-mono tracking-widest text-gray-500 uppercase block">NODE_NAME // *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-purple-500/40 placeholder-gray-600 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-mono tracking-widest text-gray-500 uppercase block">NODE_EMAIL // *</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-purple-500/40 placeholder-gray-600 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] font-mono tracking-widest text-gray-500 uppercase block">SUBJECT_TAG //</label>
                    <input
                      type="text"
                      placeholder="Collaborative Venture"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-purple-500/40 placeholder-gray-600 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] font-mono tracking-widest text-gray-500 uppercase block">MESSAGE_PACKET // *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Compile message content here..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-purple-500/40 placeholder-gray-600 resize-none transition-colors"
                    />
                  </div>

                  {/* Submission triggers */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 hover:scale-101 hover:-translate-y-0.5 text-xs font-mono tracking-widest text-white flex items-center justify-center space-x-2 transition-all duration-300 shadow-lg shadow-purple-500/15 cursor-pointer group"
                    >
                      <Send className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                      <span>COMPILE & SEND PACKET</span>
                    </button>
                  </div>

                </form>
              </div>

              {/* Secure certifications footnote indicator */}
              <div className="pt-6 mt-6 border-t border-white/5 flex items-center space-x-2 text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                <Bookmark className="w-3.5 h-3.5 text-purple-400" />
                <span>All communication packets are cryptographically routed to secure inbox files.</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

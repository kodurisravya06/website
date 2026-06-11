import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, MessageSquare, X, Send, Command, RefreshCw, Trash2, ArrowDown } from "lucide-react";

interface Message {
  sender: "user" | "bot";
  text: string;
}

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Greetings! I am Sravya's Cognitive Assistant, powered by Gemini 3.5. Ask me anything about her algorithms, SIH national hackathon selection, or core academic stack!"
    }
  ]);
  const [inputMsg, setInputMsg] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const suggestedPrompts = [
    "What are Sravya's core skills?",
    "Tell me about her Smart India Hackathon project.",
    "Does she have competitive coding awards?",
    "What programming languages is she fluent in?"
  ];

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(scrollToBottom, 100);
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (customText?: string) => {
    const query = customText || inputMsg.trim();
    if (!query) return;

    if (!customText) {
      setInputMsg("");
    }

    // Add user message to state
    setMessages((prev) => [...prev, { sender: "user", text: query }]);
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query })
      });
      const data = await response.json();
      setMessages((prev) => [...prev, { sender: "bot", text: data.reply || "I am processing your pipeline context." }]);
    } catch (err) {
      console.error("Failed to query Gemini chatbot API:", err);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "I experienced a telemetry desynchronization. Sravya specializes in Python/C++ and has a HackerRank 5-Star DSA Rating. Direct enquiries are welcomed at kodurisravya06@gmail.com!"
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        sender: "bot",
        text: "Neural telemetry reset. How can I assist your engineering evaluation of Sravya's profile today?"
      }
    ]);
  };

  return (
    <>
      {/* Absolute Bottom Right Float Toggle Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          whileHover={{ scale: 1.08, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-purple-600 via-pink-600 to-blue-500 hover:shadow-2xl hover:shadow-purple-500/40 flex items-center justify-center text-white cursor-pointer group"
        >
          {/* Neon outer breathing ring */}
          <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600 via-pink-600 to-blue-500 blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
          <AnimatePresence mode="wait">
            {isOpen ? (
              <X key="close" className="w-5 h-5 relative z-10" />
            ) : (
              <div key="open" className="relative z-10 flex">
                <MessageSquare className="w-5 h-5" />
                <Sparkles className="w-3.5 h-3.5 text-yellow-300 absolute -top-2 -right-2 animate-bounce" />
              </div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Floating Chat Drawer overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed bottom-24 right-6 w-80 sm:w-96 h-[500px] rounded-3xl bg-[#090416]/95 border border-white/10 backdrop-blur-xl shadow-2xl shadow-purple-950/40 flex flex-col overflow-hidden z-40"
          >
            
            {/* Header info bar */}
            <div className="p-4 bg-white/[0.02] border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center border border-white/10">
                  <Sparkles className="w-4 h-4 text-white animate-pulse" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-display font-bold text-white tracking-widest">
                    SRAVYA_AI_AGENT
                  </h4>
                  <p className="text-[8px] font-mono tracking-wider text-emerald-400">
                    GEMINI-3.5-FLASH // COG_ONLINE
                  </p>
                </div>
              </div>

              {/* Reset/Clear Button */}
              <button
                onClick={clearChat}
                className="p-1.5 rounded-lg hover:bg-white/5 text-gray-500 hover:text-red-400 transition-colors"
                title="Clear logs"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Message Feed list */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3.5 rounded-2xl text-left font-light leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-purple-600 text-white rounded-br-none"
                        : "bg-white/5 border border-white/10 text-gray-200 rounded-bl-none shadow-md"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Bot process state typing feedback */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-gray-400 rounded-bl-none flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              
              <div ref={chatEndRef} />
            </div>

            {/* Quick suggested chips */}
            {messages.length === 1 && (
              <div className="px-4 pb-2 text-left">
                <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest block mb-2">SUGGESTED LOOKUPS //</span>
                <div className="flex flex-col gap-1.5 max-h-24 overflow-y-auto">
                  {suggestedPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(prompt)}
                      className="px-2.5 py-1.5 text-[10px] text-left hover:text-white text-gray-400 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg transition-all duration-200 truncate cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input action toolbar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-white/[0.01] border-t border-white/5 flex items-center space-x-2"
            >
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Ask Sravya's agent..."
                className="flex-1 bg-white/5 border border-white/10 focus:border-purple-500/30 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none placeholder-gray-500"
              />
              <button
                type="submit"
                className="p-3.5 bg-gradient-to-tr from-purple-600 to-pink-600 hover:shadow-lg rounded-xl text-white hover:scale-105 transition-all duration-200 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

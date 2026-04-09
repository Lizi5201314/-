import { useEffect, useState } from "react";
import { Phone, MapPin, Terminal, ArrowRight, Sparkles, Code, Video, Presentation } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { resumeData } from "../data/resume";

interface HeroSectionProps {
  onNavigate: (tab: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const [visible, setVisible] = useState(false);
  const [activeSkill, setActiveSkill] = useState(0);

  const highlights = [
    { icon: <Video className="w-5 h-5" />, text: "视频剪辑达人", color: "from-purple-500 to-pink-500" },
    { icon: <Presentation className="w-5 h-5" />, text: "配音重度爱好者", color: "from-orange-500 to-yellow-500" },
    { icon: <Sparkles className="w-5 h-5" />, text: "AI 重度爱好者", color: "from-blue-500 to-cyan-500" },
    { icon: <Code className="w-5 h-5" />, text: "经济学背景", color: "from-green-500 to-emerald-500" },
  ];

  useEffect(() => {
    setVisible(true);
    const timer = setInterval(() => {
      setActiveSkill((prev) => (prev + 1) % highlights.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [highlights.length]);

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden bg-[#030303]"
    >
      {/* Background Ambient Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content: Text & Info */}
          <div className="lg:col-span-7 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="text-zinc-400 text-sm font-medium tracking-wider uppercase">Available for New Challenges</span>
            </motion.div>

            <div className="space-y-6">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-6xl md:text-8xl font-bold tracking-tight text-white"
              >
                你好，我是
                <span className="block mt-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {resumeData.name}
                </span>
              </motion.h1>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex items-center gap-4 text-2xl md:text-3xl text-zinc-400 font-light"
              >
                <span className="text-white font-medium">{resumeData.education[0].major}</span>
                <span className="w-12 h-[1px] bg-zinc-800" />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeSkill}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`bg-gradient-to-r ${highlights[activeSkill].color} bg-clip-text text-transparent font-medium`}
                  >
                    {highlights[activeSkill].text}
                  </motion.span>
                </AnimatePresence>
              </motion.div>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="max-w-xl text-lg text-zinc-500 leading-relaxed"
              >
                {resumeData.tagline}。利用 AI 工具提升工作效率，致力于创造有温度的视觉内容。
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-6 pt-4"
            >
              <button 
                onClick={() => onNavigate("about")} 
                className="group relative px-8 py-4 bg-white text-black font-semibold rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <span className="relative z-10 flex items-center gap-2">
                  开始探索 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button 
                onClick={() => onNavigate("experience")} 
                className="px-8 py-4 bg-zinc-900/50 text-white font-semibold rounded-2xl border border-white/10 backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/20 active:scale-95"
              >
                查看经历
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex items-center gap-8 pt-8 border-t border-white/5"
            >
              <div className="flex items-center gap-3 text-zinc-500 hover:text-white transition-colors cursor-default">
                <Phone size={18} className="text-blue-500" />
                <span className="text-sm font-medium">{resumeData.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-500 hover:text-white transition-colors cursor-default">
                <MapPin size={18} className="text-purple-500" />
                <span className="text-sm font-medium">{resumeData.location}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Content: Aesthetic Visual Card with Pixel Art */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-[450px] mx-auto">
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full animate-pulse" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
              
              {/* Main Card Container */}
              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-2xl overflow-hidden shadow-2xl group">
                {/* Pixel Art Image Integration */}
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <div className="relative w-full h-full rounded-[32px] overflow-hidden border border-white/10">
                    <img 
                      src="/assets/avatar.png" 
                      alt="Breaking Boundaries Pixel Art"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop";
                      }}
                    />
                    {/* Overlay Gradient for better text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-10 space-y-4">
                  <div className="flex gap-2">
                    {highlights.map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-1 rounded-full transition-all duration-500 ${i === activeSkill ? 'w-8 bg-white' : 'w-2 bg-white/20'}`} 
                      />
                    ))}
                  </div>
                  <div className="space-y-1">
                    <p className="text-blue-400 font-medium tracking-widest text-xs uppercase">2025 Graduate</p>
                    <h3 className="text-3xl font-bold text-white">BREAKING BOUNDARIES</h3>
                  </div>
                  <div className="flex items-center gap-4 pt-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-md">
                      <Terminal className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-sm">
                      <p className="text-white font-medium">System Status</p>
                      <p className="text-zinc-400">My Pixel Life</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 px-6 py-3 bg-white/10 border border-white/20 backdrop-blur-xl rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-white text-sm font-semibold">新锐人才</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

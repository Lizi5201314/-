import { GraduationCap, User, Award, Heart, Shield, Zap } from "lucide-react";
import { resumeData } from "../data/resume";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-12 min-h-[calc(100vh-160px)] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Section Header */}
      <div className="text-center mb-12 relative z-10">
        <span className="text-xs font-bold tracking-widest uppercase font-pixel-cn text-pixel-primary">
          角色属性_CHARACTER_STATS
        </span>
        <h2 className="mt-2 text-4xl font-black font-pixel-cn text-white">
          关于我
        </h2>
        <div className="mt-3 mx-auto w-24 h-2 bg-pixel-primary shadow-pixel" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Character Profile Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="pixel-card bg-zinc-900 border-4 border-zinc-800 p-6 relative overflow-hidden group hover:border-pixel-primary transition-colors">
              <div className="absolute top-0 right-0 p-2 bg-pixel-primary text-black font-pixel text-[8px]">
                LVL. 22
              </div>
              
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-32 h-32 bg-zinc-800 border-4 border-zinc-700 p-2 shadow-pixel relative overflow-hidden">
                  <img 
                    src="/assets/avatar.png" 
                    alt={resumeData.name}
                    className="w-full h-full object-cover object-top scale-150 translate-y-4"
                  />
                </div>
                
                <div>
                  <h3 className="text-2xl font-black text-white font-pixel-cn">{resumeData.name}</h3>
                  <p className="text-pixel-primary font-pixel text-[10px] mt-1">CLASS: ECONOMIST / SALES</p>
                </div>

                <div className="w-full space-y-3 pt-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-pixel text-zinc-500">
                      <span>HP (活力)</span>
                      <span>100/100</span>
                    </div>
                    <div className="h-3 bg-zinc-800 border-2 border-zinc-700 p-0.5">
                      <div className="h-full bg-red-500 w-full shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-pixel text-zinc-500">
                      <span>MP (创意)</span>
                      <span>100/100</span>
                    </div>
                    <div className="h-3 bg-zinc-800 border-2 border-zinc-700 p-0.5">
                      <div className="h-full bg-blue-500 w-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "年龄", value: `${resumeData.age}`, icon: <Heart size={14} /> },
                { label: "籍贯", value: resumeData.location, icon: <Shield size={14} /> },
                { label: "政治", value: resumeData.political, icon: <Zap size={14} /> },
                { label: "民族", value: resumeData.ethnicity, icon: <Award size={14} /> },
              ].map((item) => (
                <div key={item.label} className="pixel-card p-3 bg-zinc-900/50 border-2 border-zinc-800 flex items-center gap-3">
                  <div className="text-pixel-primary">{item.icon}</div>
                  <div>
                    <p className="text-[8px] text-zinc-500 font-pixel-cn">{item.label}</p>
                    <p className="text-xs font-bold text-white font-pixel-cn">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Detailed Info Windows */}
          <div className="lg:col-span-8 space-y-6">
            {/* Summary Window */}
            <div className="pixel-card bg-zinc-900 border-4 border-zinc-800 p-6 relative">
              <div className="absolute -top-4 left-6 px-4 py-1 bg-zinc-800 border-2 border-zinc-700 text-pixel-primary font-pixel-cn text-xs">
                个人简介_BIO
              </div>
              <p className="text-base leading-relaxed font-pixel-cn text-zinc-300 pt-2">
                {resumeData.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Education Window */}
              <div className="pixel-card bg-zinc-900 border-4 border-zinc-800 p-6 relative">
                <div className="absolute -top-4 left-6 px-4 py-1 bg-zinc-800 border-2 border-zinc-700 text-pixel-secondary font-pixel-cn text-xs">
                  教育背景_EDU
                </div>
                <div className="space-y-4 pt-2">
                  {resumeData.education.map((edu) => (
                    <div key={edu.school} className="space-y-2">
                      <div className="flex items-center gap-2 text-pixel-secondary">
                        <GraduationCap size={18} />
                        <span className="font-bold font-pixel-cn text-white">{edu.school}</span>
                      </div>
                      <div className="pl-7">
                        <p className="text-sm font-pixel-cn text-pixel-secondary">{edu.major} · {edu.degree}</p>
                        <p className="text-[10px] font-pixel text-zinc-500 mt-1">{edu.period}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {edu.courses.map((c) => (
                            <span key={c} className="text-[10px] px-2 py-0.5 bg-zinc-800 text-zinc-400 border border-zinc-700 font-pixel-cn">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certificates Window */}
              <div className="pixel-card bg-zinc-900 border-4 border-zinc-800 p-6 relative">
                <div className="absolute -top-4 left-6 px-4 py-1 bg-zinc-800 border-2 border-zinc-700 text-pixel-accent font-pixel-cn text-xs">
                  荣誉证书_ACHIEVEMENTS
                </div>
                <div className="space-y-3 pt-2">
                  {resumeData.certificates.map((cert, i) => (
                    <div key={i} className="flex items-start gap-3 group">
                      <Award size={16} className="text-pixel-accent mt-1 flex-shrink-0 group-hover:animate-bounce" />
                      <div>
                        <p className="text-sm font-pixel-cn text-zinc-300 leading-tight">{cert.name}</p>
                        {cert.year && <p className="text-[10px] font-pixel text-zinc-600 mt-0.5">{cert.year}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

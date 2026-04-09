import { useEffect, useRef, useState } from "react";
import { Briefcase, ChevronRight } from "lucide-react";
import { resumeData } from "../data/resume";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const dotColors = [
  "linear-gradient(135deg, #c77dff, #4d96ff)",
  "linear-gradient(135deg, #ffd93d, #ff6b6b)",
  "linear-gradient(135deg, #6bcb77, #4d96ff)",
];

export default function ExperienceSection() {
  const { ref, inView } = useInView();
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="experience"
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{ background: "rgba(77,150,255,0.05)" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div
          className="text-center mb-16"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s ease",
          }}
        >
          <span className="text-xs font-bold tracking-widest uppercase font-pixel-cn" style={{ color: "#4d96ff" }}>
            工作经历_Experience
          </span>
          <h2 className="mt-2 text-4xl font-black font-pixel-cn text-white">
            工作经历
          </h2>
          <div className="mt-3 mx-auto w-16 h-2 bg-pixel-secondary shadow-pixel" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-3"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(-30px)",
              transition: "all 0.7s ease 0.1s",
            }}
          >
            {resumeData.experience.map((exp, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                className="w-full text-left rounded-2xl p-5 transition-all duration-300"
                style={{
                  background: activeIdx === i ? "rgba(77,150,255,0.15)" : "rgba(255,255,255,0.04)",
                  border: activeIdx === i ? "1px solid rgba(77,150,255,0.4)" : "1px solid rgba(255,255,255,0.06)",
                  transform: activeIdx === i ? "translateX(4px)" : "translateX(0)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: dotColors[i] }}
                  >
                    <Briefcase size={16} className="text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-white text-sm truncate">{exp.company}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#4d96ff" }}>{exp.role}</p>
                  </div>
                  <ChevronRight
                    size={16}
                    className="ml-auto flex-shrink-0 transition-transform duration-300"
                    style={{
                      color: activeIdx === i ? "#4d96ff" : "rgba(255,255,255,0.3)",
                      transform: activeIdx === i ? "rotate(90deg)" : "rotate(0deg)",
                    }}
                  />
                </div>
                <p className="mt-2 text-xs pl-12" style={{ color: "rgba(255,255,255,0.4)" }}>{exp.period}</p>
              </button>
            ))}
          </div>

          <div
            className="lg:col-span-3"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(30px)",
              transition: "all 0.7s ease 0.2s",
            }}
          >
            {resumeData.experience.map((exp, i) => (
              <div
                key={i}
                className="rounded-3xl p-8 space-y-6"
                style={{
                  display: activeIdx === i ? "block" : "none",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="text-2xl font-black text-white">{exp.company}</h3>
                    <p className="mt-1 text-base font-semibold" style={{ color: "#4d96ff" }}>{exp.role}</p>
                  </div>
                  <span
                    className="px-4 py-1.5 rounded-full text-xs font-bold"
                    style={{ background: "rgba(77,150,255,0.15)", color: "#4d96ff", border: "1px solid rgba(77,150,255,0.3)" }}
                  >
                    {exp.period}
                  </span>
                </div>

                <div className="space-y-4">
                  {exp.highlights.map((h, j) => {
                    const [label, ...rest] = h.split("：");
                    return (
                      <div
                        key={j}
                        className="flex gap-4 p-4 rounded-2xl"
                        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
                      >
                        <div
                          className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-black"
                          style={{ background: dotColors[i], color: "#fff" }}
                        >
                          {j + 1}
                        </div>
                        <div>
                          <span className="font-bold text-sm font-pixel-cn" style={{ color: "#ffd93d" }}>{label}：</span>
                          <span className="text-sm leading-relaxed font-pixel-cn" style={{ color: "rgba(255,255,255,0.7)" }}>
                            {rest.join("：")}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-16 relative"
          style={{
            opacity: inView ? 1 : 0,
            transition: "all 0.7s ease 0.4s",
          }}
        >
          <div className="absolute left-0 right-0 top-1/2 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
          <div className="relative flex justify-between items-center">
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="flex flex-col items-center gap-2 flex-1">
                <div
                  className="w-4 h-4 rounded-full border-2 border-white z-10"
                  style={{ background: dotColors[i].includes("c77dff") ? "#c77dff" : dotColors[i].includes("ffd93d") ? "#ffd93d" : "#6bcb77" }}
                />
                <p className="text-xs font-bold text-center" style={{ color: "rgba(255,255,255,0.5)" }}>
                  {exp.period.split(" - ")[0]}
                </p>
                <p className="text-xs text-center max-w-[100px]" style={{ color: "rgba(255,255,255,0.35)" }}>
                  {exp.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

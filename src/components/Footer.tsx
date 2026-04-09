import { Phone, MessageCircle, MapPin, Heart } from "lucide-react";
import { resumeData } from "../data/resume";

export default function Footer() {
  return (
    <footer
      className="relative py-16 overflow-hidden"
      style={{ background: "#0a0818" }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(199,125,255,0.4), transparent)" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div className="space-y-4">
            <h3
              className="text-2xl font-black font-pixel-cn"
              style={{
                background: "linear-gradient(135deg, #c77dff, #4d96ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {resumeData.name}
            </h3>
            <p className="text-sm leading-relaxed font-pixel-cn" style={{ color: "rgba(255,255,255,0.5)" }}>
              {resumeData.tagline}
            </p>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-pixel-cn"
              style={{ background: "rgba(107,203,119,0.15)", color: "#6bcb77", border: "1px solid rgba(107,203,119,0.3)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              开放机会 · 欢迎联系
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-white text-sm font-pixel-cn">快速导航</h4>
            <div className="space-y-2">
              {[
                { id: "hero", label: "首页" },
                { id: "about", label: "关于我" },
                { id: "experience", label: "工作经历" },
                { id: "skills", label: "AI创意坊" },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    const navEvent = new CustomEvent('navigate', { detail: link.id });
                    window.dispatchEvent(navEvent);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="block text-sm transition-colors duration-200 hover:text-purple-400 font-pixel-cn text-left w-full"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-white text-sm font-pixel-cn">联系方式</h4>
            <div className="space-y-3">
              <a
                href={`tel:${resumeData.phone}`}
                className="flex items-center gap-3 text-sm transition-colors duration-200 hover:text-purple-400 font-pixel-en"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(199,125,255,0.15)" }}>
                  <Phone size={14} style={{ color: "#c77dff" }} />
                </div>
                {resumeData.phone}
              </a>
              <div className="flex items-center gap-3 text-sm font-pixel-cn" style={{ color: "rgba(255,255,255,0.55)" }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(107,203,119,0.15)" }}>
                  <MessageCircle size={14} style={{ color: "#6bcb77" }} />
                </div>
                微信：{resumeData.wechat}
              </div>
              <div className="flex items-center gap-3 text-sm font-pixel-cn" style={{ color: "rgba(255,255,255,0.55)" }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(77,150,255,0.15)" }}>
                  <MapPin size={14} style={{ color: "#4d96ff" }} />
                </div>
                {resumeData.location}
              </div>
            </div>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-xs font-pixel-cn" style={{ color: "rgba(255,255,255,0.3)" }}>
            &copy; 2025 {resumeData.name} · 个人网站
          </p>
          <p className="text-xs flex items-center gap-1 font-pixel-en" style={{ color: "rgba(255,255,255,0.3)" }}>
            Made with <Heart size={12} className="text-red-400" /> by SOLO Builder
          </p>
        </div>
      </div>
    </footer>
  );
}

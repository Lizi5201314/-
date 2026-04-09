import { useState } from "react";
import { Menu, X, Terminal } from "lucide-react";
import { resumeData } from "../data/resume";

const navLinks = [
  { id: "hero", label: "首页" },
  { id: "about", label: "关于我" },
  { id: "experience", label: "工作经历" },
  { id: "skills", label: "AI 创意坊" },
];

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 left-0 right-0 z-[60] bg-black border-b-4 border-pixel-primary py-4">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button
          onClick={() => onTabChange("hero")}
          className="flex items-center gap-2 font-pixel text-sm text-pixel-primary group"
        >
          <Terminal size={18} className="group-hover:animate-pulse" />
          <span className="hidden sm:inline font-pixel-cn">{resumeData.name}</span>
          <span className="sm:hidden">LYH</span>
        </button>

        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onTabChange(link.id)}
              className={`px-4 py-2 font-pixel-cn text-sm transition-all ${
                activeTab === link.id 
                  ? "text-pixel-primary bg-zinc-900 border-b-2 border-pixel-primary" 
                  : "text-zinc-400 hover:text-pixel-primary hover:bg-zinc-900"
              }`}
            >
              {link.label}
            </button>
          ))}
          <a
            href={`tel:${resumeData.phone}`}
            className="ml-4 pixel-button font-pixel-cn"
          >
            联系我
          </a>
        </div>

        <button
          className="md:hidden p-2 text-pixel-primary"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black border-b-4 border-pixel-primary p-6 space-y-4 animate-in slide-in-from-top">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onTabChange(link.id);
                setOpen(false);
              }}
              className={`block w-full text-left px-4 py-3 font-pixel-cn text-sm ${
                activeTab === link.id ? "text-pixel-primary bg-zinc-900" : "text-zinc-400"
              }`}
            >
              {link.label}
            </button>
          ))}
          <a
            href={`tel:${resumeData.phone}`}
            className="block text-center pixel-button font-pixel-cn"
          >
            联系我
          </a>
        </div>
      )}
    </nav>
  );
}

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import ExperienceSection from "../components/ExperienceSection";
import AICreativeLab from "../components/AICreativeLab";
import Footer from "../components/Footer";

export default function Home() {
  const [activeTab, setActiveTab] = useState("hero");

  useEffect(() => {
    const handleNavigate = (e: any) => {
      setActiveTab(e.detail);
    };
    window.addEventListener('navigate', handleNavigate);
    return () => window.removeEventListener('navigate', handleNavigate);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case "hero":
        return <HeroSection onNavigate={(tab: string) => setActiveTab(tab)} />;
      case "about":
        return <AboutSection />;
      case "experience":
        return <ExperienceSection />;
      case "skills":
        return <AICreativeLab />;
      default:
        return <HeroSection onNavigate={(tab: string) => setActiveTab(tab)} />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden" style={{ background: "#000" }}>
      {/* CRT Effects */}
      <div className="crt-overlay" />
      <div className="scanline" />
      
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-grow relative">
        <div className="absolute inset-0 overflow-y-auto custom-scrollbar">
          {renderContent()}
          <Footer />
        </div>
      </main>
    </div>
  );
}

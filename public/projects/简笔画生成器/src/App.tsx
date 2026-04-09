import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, RefreshCw, Image as ImageIcon, Sliders, Camera, Sparkles, Loader2 } from 'lucide-react';
import { processToSketch, SketchOptions } from './utils/sketchProcessor';

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [options, setOptions] = useState<SketchOptions>({
    threshold: 128,
    edgeStrength: 1.5,
    invert: false,
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 处理图片上传
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
        setAiResult(null); // 上传新图时重置 AI 结果
      };
      reader.readAsDataURL(file);
    }
  };

  // 实时更新简笔画效果 (添加防抖)
  useEffect(() => {
    if (!selectedImage || !canvasRef.current || aiResult) return;

    const timer = setTimeout(() => {
      setIsProcessing(true);
      const img = new Image();
      img.src = selectedImage;
      img.onload = () => {
        processToSketch(canvasRef.current!, img, options);
        setIsProcessing(false);
      };
    }, 150);

    return () => clearTimeout(timer);
  }, [selectedImage, options, aiResult]);

  // AI 艺术重绘逻辑 (使用 OpenRouter Seedream-4.5)
  const handleAiGenerate = async () => {
    if (!selectedImage) return;
    
    setIsAiGenerating(true);
    setAiResult(null);
    
    try {
      const response = await fetch('http://localhost:3001/api/sketch/generate-sketch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: selectedImage,
        }),
      });

      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);

      if (data.success && data.imageUrl) {
        setAiResult(data.imageUrl);
      } else if (data.success && data.content) {
        // 如果模型返回的是文本描述中的 URL
        const urlMatch = data.content.match(/https?:\/\/[^\s)]+/);
        if (urlMatch) {
          setAiResult(urlMatch[0]);
        } else {
          console.error("No image URL found in AI response:", data.content);
        }
      } else {
        console.error("AI Generation failed:", data.error || "Unknown error");
      }
    } catch (error) {
      console.error("AI Generation Error:", error);
    } finally {
      setIsAiGenerating(false);
    }
  };

  // 下载生成的头像
  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (aiResult) {
      const link = document.createElement('a');
      link.download = 'ai-sketch-avatar.png';
      link.href = aiResult;
      link.click();
    } else if (canvas) {
      const link = document.createElement('a');
      link.download = 'sketch-avatar.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-black selection:text-white">
      {/* 导航栏 */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Camera className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">SKETCH.ME</span>
          </div>
          <div className="text-sm text-gray-500 font-medium">AI 艺术头像生成器</div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* 左侧：上传与控制区 */}
          <div className="lg:col-span-5 space-y-8">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">1. 上传照片</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                上传照片作为参考，AI 将为您生成极简艺术风格的简笔画。
              </p>
              
              <label className="group relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-300 rounded-2xl bg-white hover:border-black hover:bg-gray-50 transition-all cursor-pointer overflow-hidden">
                {selectedImage ? (
                  <img 
                    src={selectedImage} 
                    alt="Original" 
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-20 transition-opacity"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-10 h-10 text-gray-400 mb-3 group-hover:text-black transition-colors" />
                    <p className="text-sm text-gray-500 group-hover:text-black transition-colors">点击或拖拽上传</p>
                  </div>
                )}
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                {selectedImage && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <RefreshCw className="w-8 h-8 text-black animate-spin-slow" />
                  </div>
                )}
              </label>
            </section>

            <section className="space-y-6">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5" />
                <h2 className="text-xl font-bold tracking-tight">2. 调整与增强</h2>
              </div>
              
              <div className="space-y-6 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                {!aiResult && (
                  <>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm font-medium">
                        <span>线条阈值 (Threshold)</span>
                        <span className="text-gray-400">{options.threshold}</span>
                      </div>
                      <input 
                        type="range" min="0" max="255" 
                        value={options.threshold}
                        onChange={(e) => setOptions({...options, threshold: parseInt(e.target.value)})}
                        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm font-medium">
                        <span>线条强度 (Strength)</span>
                        <span className="text-gray-400">{options.edgeStrength.toFixed(1)}</span>
                      </div>
                      <input 
                        type="range" min="0.1" max="5" step="0.1"
                        value={options.edgeStrength}
                        onChange={(e) => setOptions({...options, edgeStrength: parseFloat(e.target.value)})}
                        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                      />
                    </div>
                  </>
                )}

                <button 
                  onClick={handleAiGenerate}
                  disabled={!selectedImage || isAiGenerating}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {isAiGenerating ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Sparkles className="w-5 h-5 group-hover:animate-pulse" />
                  )}
                  {aiResult ? "重新生成 AI 艺术" : "AI 艺术重绘 (Seedream-4.5)"}
                </button>

                {aiResult && (
                  <button 
                    onClick={() => setAiResult(null)}
                    className="w-full text-sm text-gray-500 hover:text-black transition-colors"
                  >
                    返回基础预览
                  </button>
                )}
              </div>
            </section>
          </div>

          {/* 右侧：预览与下载区 */}
          <div className="lg:col-span-7">
            <div className="sticky top-24 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight">3. 预览生成</h2>
                <button 
                  onClick={handleDownload}
                  disabled={!selectedImage && !aiResult}
                  className="flex items-center gap-2 bg-black text-white px-6 py-2.5 rounded-xl font-bold hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all shadow-lg shadow-black/10 active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  下载头像
                </button>
              </div>

              <div className="relative aspect-square bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden flex items-center justify-center group">
                {!selectedImage && !aiResult ? (
                  <div className="flex flex-col items-center text-gray-300">
                    <ImageIcon className="w-20 h-20 mb-4" />
                    <p className="font-medium">等待上传图片...</p>
                  </div>
                ) : (
                  <>
                    {aiResult ? (
                      <img 
                        src={aiResult} 
                        alt="AI Result" 
                        className="w-full h-full object-contain animate-in fade-in duration-700"
                      />
                    ) : (
                      <canvas 
                        ref={canvasRef} 
                        className="max-w-full max-h-full object-contain"
                      />
                    )}
                    {(isProcessing || isAiGenerating) && (
                      <div className="absolute inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center">
                        <div className="flex flex-col items-center gap-4">
                          <RefreshCw className="w-10 h-10 text-black animate-spin" />
                          <p className="text-sm font-bold text-black">AI 正在创作中...</p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
              
              <p className="text-center text-xs text-gray-400">
                {aiResult ? "当前为 AI 艺术重绘效果" : "当前为基础线条提取效果，点击“AI 艺术重绘”提升艺术感。"}
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* 页脚 */}
      <footer className="mt-20 border-t border-gray-200 py-12 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-500">© 2026 SKETCH.ME - 极简艺术头像生成工具</p>
        </div>
      </footer>
    </div>
  );
};

export default App;

import { motion } from "framer-motion";
import { Sparkles, ExternalLink, FolderOpen, Rocket } from "lucide-react";
import { useState, useEffect } from "react";

interface Project {
  title: string;
  path: string;
  description: string;
  color: string;
}

export default function AICreativeLab() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    // 使用 Vite 的 import.meta.glob 自动扫描 public/projects 下的所有 index.html 文件
    // 这样用户只需要拖入文件夹，代码就会自动识别文件夹名称并展示
    const scanProjects = () => {
      const projectFiles = import.meta.glob('/public/projects/*/index.html');
      
      const colors = [
        "from-blue-500 to-cyan-500",
        "from-purple-500 to-pink-500",
        "from-orange-500 to-yellow-500",
        "from-green-500 to-emerald-500"
      ];

      const detectedProjects: Project[] = Object.keys(projectFiles).map((filePath, index) => {
        // 从路径中提取文件夹名称
        // 路径格式通常为: /public/projects/文件夹名/index.html
        const pathParts = filePath.split('/');
        const folderName = pathParts[pathParts.length - 2];
        
        return {
          title: folderName, // 直接用文件夹名作为标题
          path: folderName,
          description: "点击下方按钮即可开启此 AI 实验项目。",
          color: colors[index % colors.length]
        };
      });

      setProjects(detectedProjects);
    };

    scanProjects();
  }, []);

  return (
    <section
      id="skills"
      className="relative py-24 overflow-hidden bg-[#030303]"
    >
      {/* Background Ambient Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6"
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-zinc-400 text-xs font-bold tracking-widest uppercase">AI Creative Lab</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            AI 创意坊
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-zinc-500 text-lg"
          >
            全自动识别：只需将项目文件夹拖入 <code className="text-blue-400 bg-white/5 px-2 py-1 rounded">public/projects/</code> 即可。
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.path}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-all duration-500"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.color} p-0.5 mb-8 group-hover:scale-110 transition-transform duration-500`}>
                <div className="w-full h-full rounded-[14px] bg-[#030303] flex items-center justify-center text-white">
                  <FolderOpen className="w-6 h-6" />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-zinc-500 mb-8 leading-relaxed">
                {project.description}
              </p>

              <a 
                href={`/projects/${project.path}/index.html`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-bold text-white group/btn"
              >
                立即开启 <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              </a>
            </motion.div>
          ))}

          {/* Add New Project Placeholder / Instructions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="group relative p-8 rounded-[32px] border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-center hover:border-white/20 transition-all"
          >
            <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Rocket className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-zinc-500 group-hover:text-white transition-colors">
              等待你的创意...
            </h3>
            <p className="text-zinc-600 text-sm mt-2 px-4">
              将项目文件夹拖入 <br/> <span className="text-zinc-400 font-mono">/public/projects/</span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
